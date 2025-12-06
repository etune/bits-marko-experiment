
export interface DialogRootProps {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface DialogTriggerProps {
    class?: string;
    
    // Explicit Context
    toggle?: () => void;
    
    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface DialogPortalProps {
    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface DialogOverlayProps {
    class?: string;
    
    // Explicit Context
    close?: () => void;
    open?: boolean;

    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface DialogContentProps {
    class?: string;
    
    // Explicit Context
    close?: () => void;
    open?: boolean;

    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface DialogTitleProps {
    class?: string;
    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface DialogDescriptionProps {
    class?: string;
    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface DialogCloseProps {
    class?: string;
    
    // Explicit Context
    close?: () => void;

    disabled?: boolean;
    renderBody?: Marko.Body;
    [key: string]: unknown;
}
