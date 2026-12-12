// Runs supabase/schema.sql in an embedded Postgres with minimal stand-ins for Supabase auth.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { pgcrypto } from "@electric-sql/pglite/contrib/pgcrypto";

const A = "11111111-1111-1111-1111-111111111111", B = "22222222-2222-2222-2222-222222222222", C = "33333333-3333-3333-3333-333333333333";

test("schema, isolation, credits and invites", async () => {
  const db = new PGlite({ extensions: { pgcrypto } });
  await db.exec(`
    create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
    create schema auth;
    create table auth.users(id uuid primary key, email text, email_confirmed_at timestamptz);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
    grant usage on schema auth, public to anon, authenticated, service_role;
    grant execute on function auth.uid() to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
  `);
  const schema = readFileSync(new URL("../supabase/schema.sql", import.meta.url), "utf8");
  await db.exec(schema);
  await db.exec(schema); // re-runnable
  await db.exec(`insert into auth.users values ('${A}','a@x.test',now()),('${B}','b@y.test',now()),('${C}','c@x.test',now())`);

  const as = async (uid) => db.exec(`reset role; set test.uid = '${uid}'; set role authenticated`);
  const one = async (sql) => Object.values((await db.query(sql)).rows[0] ?? {})[0];

  await as(A);
  const wa = await one("select bootstrap_workspace()");
  assert.equal(await one("select bootstrap_workspace()"), wa);
  await db.exec(`insert into companies(workspace_id,name,domain) values ('${wa}','Acme','acme.test')`);
  const co = await one("select id from companies");
  await db.exec(`insert into contacts(workspace_id,company_id,first_name,email) values ('${wa}','${co}','Ann','ann@acme.test')`);
  await assert.rejects(db.exec(`insert into contacts(workspace_id,first_name,email) values ('${wa}','Ann2','ann@acme.test')`), /duplicate/);
  await assert.rejects(db.exec(`update workspaces set plan='business' where id='${wa}'`), /permission denied/);
  await assert.rejects(db.exec(`insert into usage_events(workspace_id,action,credits) values ('${wa}','x',-500)`), /row-level security/);

  await as(B);
  const wb = await one("select bootstrap_workspace()");
  assert.notEqual(wb, wa);
  assert.equal(await one("select count(*)::int from contacts"), 0);
  assert.equal(await one("select count(*)::int from workspaces"), 1);
  await assert.rejects(db.exec(`insert into contacts(workspace_id,first_name) values ('${wa}','Intruder')`), /row-level security/);
  await assert.rejects(db.exec(`insert into contacts(workspace_id,company_id,first_name) values ('${wb}','${co}','Cross')`), /foreign key/);
  await assert.rejects(db.query(`select consume_credits('${wa}',1,'x')`), /forbidden/);
  await assert.rejects(db.query(`select start_trial('${wa}')`), /forbidden/);

  await as(A);
  assert.equal(await one(`select plan_credits('${wa}')`), 100);
  assert.ok(await one(`select consume_credits('${wa}',100,'agent')`));
  assert.equal(await one(`select consume_credits('${wa}',1,'agent')`), null);
  assert.equal(await one(`select used_credits('${wa}')`), 100);
  assert.equal(await one(`select start_trial('${wa}')`), true);
  assert.equal(await one(`select start_trial('${wa}')`), false);
  assert.equal(await one(`select effective_plan('${wa}')`), "pro");

  // Deleting a company keeps its contacts.
  await db.exec(`delete from companies where id='${co}'`);
  assert.equal(await one("select count(*)::int from contacts where company_id is null"), 1);

  await db.exec(`insert into invites(workspace_id,email) values ('${wa}','c@x.test')`);
  await as(C);
  assert.equal(await one("select bootstrap_workspace()"), wa);
  assert.equal(await one("select count(*)::int from contacts"), 1);

  await db.exec("reset role; set test.uid = ''; set role anon");
  await db.exec("insert into leads(kind,name,email) values ('demo','n','e@x.test')");
  assert.equal(await one("select count(*)::int from leads"), 0);
  assert.equal(await one("select count(*)::int from contacts"), 0);
  await assert.rejects(db.query(`select consume_credits('${wa}',1,'x')`), /permission denied/);
});
