import { remove } from "@/app/app/actions";
import Submit from "@/components/Submit";

export default function DeleteButton({ table, id, back }: { table: string; id: string; back: string }) {
  return <form action={remove}><input type="hidden" name="table" value={table} /><input type="hidden" name="id" value={id} /><input type="hidden" name="back" value={back} /><Submit className="btn ghost sm" confirm="Delete this permanently?">Delete</Submit></form>;
}
