
export interface TabsRootProps {
    value?: string;
    onValueChange?: (value: string) => void;
    orientation?: "horizontal" | "vertical";
    activationMode?: "manual" | "automatic";
    disabled?: boolean;
    class?: string;
    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface TabsListProps {
    class?: string;
    rootOrientation?: "horizontal" | "vertical"; // Context
    rootDisabled?: boolean; // Context
    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface TabsTriggerProps {
    value: string;
    disabled?: boolean;
    class?: string;
    
    // Explicit Context
    rootValue?: string;
    onRootValueChange?: (value: string) => void;
    rootOrientation?: "horizontal" | "vertical";
    rootDisabled?: boolean;

    renderBody?: Marko.Body;
    [key: string]: unknown;
}

export interface TabsContentProps {
    value: string;
    class?: string;
    
    // Explicit Context
    rootValue?: string;

    renderBody?: Marko.Body;
    [key: string]: unknown;
}
