import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import type { Tenant } from "@/Types/Tenant";
interface Props {
  tenant: Tenant;
  onCheck: (id: string, checked: boolean) => void;
}
function ItemCheck({ tenant, onCheck }: Props) {
  return (
    <FieldGroup className="mx-auto w-56">
      <Field orientation="horizontal" data-null className="">
        <Checkbox
          id={tenant._id}
          name="terms-checkbox-invalid"
          aria-main
          onCheckedChange={(checked) => onCheck(tenant._id, Boolean(checked))}
        />
        <FieldLabel htmlFor={tenant._id}>{tenant.name}</FieldLabel>
      </Field>
    </FieldGroup>
  );
}
export default ItemCheck;
