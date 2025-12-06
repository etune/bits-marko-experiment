
export interface SwitchRootProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  class?: string;
  id?: string;
  renderBody?: Marko.Body;
  [key: string]: unknown;
}

export interface SwitchThumbProps {
  checked?: boolean; // Passed explicitly for now
  class?: string;
  id?: string;
  renderBody?: Marko.Body;
  [key: string]: unknown;
}
