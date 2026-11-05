import { TextField } from "@/components/ui/text-field";

/** The shop's settings: its website, parcel weight, store ID and plan. */
export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex flex-col gap-4">
      <TextField
        label="Website"
        name="website"
        prefix="https://"
        inputMode="url"
        autoComplete="url"
        spellCheck={false}
        placeholder="example.com"
      />
      <TextField label="Parcel weight" name="parcelWeight" type="number" inputMode="decimal" min={0} step="any" suffix="kg" />
      {/* Read-only, not disabled: it can still be focused, selected and copied. */}
      <TextField label="Store ID" name="storeId" value={props.storeId} readOnly />
      <TextField label="Plan" name="plan" value="Starter" disabled hint="Plans are changed elsewhere." />
    </div>
  );
}
