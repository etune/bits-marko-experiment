
export interface PopoverRootProps {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface PopoverTriggerProps {
    class?: string;
    
    // Explicit Context
    open?: boolean;
    toggle?: () => void;
    setTriggerRef?: (el: HTMLElement | null) => void;

    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface PopoverContentProps {
    class?: string;
    sideOffset?: number;
    align?: "start" | "center" | "end";
    side?: "top" | "right" | "bottom" | "left";
    
    // Explicit Context
    open?: boolean;
    onClose?: () => void;
    triggerRef?: HTMLElement | null;

    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface PopoverCloseProps {
    class?: string;
    
    // Explicit Context
    onClose?: () => void;

    renderBody?: Marko.Body;
    [key: string]: unknown;
}
