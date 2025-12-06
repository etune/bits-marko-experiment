
export interface SelectRootProps {
    value?: string;
    onValueChange?: (value: string) => void;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    name?: string;
    required?: boolean;
    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface SelectTriggerProps {
    class?: string;
    
    // Explicit Context
    open?: boolean;
    toggle?: () => void;
    setTriggerRef?: (el: HTMLElement | null) => void;

    disabled?: boolean;
    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface SelectContentProps {
    class?: string;
    
    // Explicit Context
    triggerRef?: HTMLElement | null;
    open?: boolean;
    close?: () => void;

    sideOffset?: number;
    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface SelectItemProps {
    value: string;
    disabled?: boolean;
    class?: string;
    
    // Explicit Context
    selectedValue?: string;
    onSelect?: (value: string) => void;
    close?: () => void;

    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface SelectValueProps {
    placeholder?: string;
    class?: string;
    
    // Explicit Context
    selectedValue?: string;
    // We might need to pass the label map or similar if we want to show the label instead of value
    // For now, simplicity: just showing selected value or placeholder
    
    renderBody?: Marko.Body;
    [key: string]: unknown;
}
