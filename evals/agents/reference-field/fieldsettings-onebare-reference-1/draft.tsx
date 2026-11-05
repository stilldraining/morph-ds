import { TextField } from "@/components/ui/text-field";

export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex max-w-form flex-col gap-group">
      <TextField label="Website" name="website" prefix="https://" inputMode="url" autoComplete="url" />
      <TextField label="Parcel weight" name="weight" type="number" min={0} step="0.1" suffix="kg" />
      <TextField label="Store ID" readOnly value={props.storeId} />
      <TextField label="Plan" disabled value="Starter" />
    </div>
  );
}
