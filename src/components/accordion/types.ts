
export interface AccordionRootProps {
    value?: string | string[];
    onValueChange?: (value: string | string[]) => void;
    type?: "single" | "multiple";
    disabled?: boolean;
    class?: string;
    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface AccordionItemProps {
    value: string;
    disabled?: boolean;
    class?: string;
    
    // Explicit Context Props (passed from Root)
    rootValue?: string | string[];
    onRootValueChange?: (value: string | string[]) => void;
    rootType?: "single" | "multiple";
    rootDisabled?: boolean;

    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface AccordionTriggerProps {
    disabled?: boolean;
    class?: string;
    
    // Explicit Context Props (passed from Item)
    isOpen?: boolean;
    toggle?: () => void;
    itemDisabled?: boolean;

    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface AccordionContentProps {
    class?: string;

    // Explicit Context Props (passed from Item)
    isOpen?: boolean;

    renderBody?: Marko.Body;
    [key: string]: unknown;
}
