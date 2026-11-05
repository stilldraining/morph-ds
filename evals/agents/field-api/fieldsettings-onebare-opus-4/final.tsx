import { TextField } from "@/components/ui/text-field";

/** The settings of an online shop. */
export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex flex-col gap-4">
      <TextField label="Website" name="website" type="text" inputMode="url" autoComplete="url" prefix="https://" />
      <TextField label="Parcel weight" name="parcelWeight" type="number" inputMode="decimal" min={0} step="any" suffix="kg" />
      {/* Read-only, not disabled: it stays focusable and selectable, so it can be copied. */}
      <TextField label="Store ID" name="storeId" value={props.storeId} readOnly />
      {/* Disabled: plans are changed elsewhere. */}
      <TextField label="Plan" name="plan" value="Starter" disabled />
    </div>
  );
}
