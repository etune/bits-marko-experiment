
export interface CheckboxRootProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  indeterminate?: boolean;
  onIndeterminateChange?: (indeterminate: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  class?: string;
  id?: string;
  renderBody?: Marko.Body;
  [key: string]: unknown;
}
