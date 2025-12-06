
export interface ButtonRootProps {
    /**
     * The href to link to. If provided, the button will render as an <a> element.
     */
    href?: string;

    /**
     * The type of the button.
     */
    type?: "button" | "submit" | "reset";

    /**
     * Whether the button is disabled.
     */
    disabled?: boolean;

    /**
     * The content to render.
     */
    renderBody?: Marko.Body;

    /**
     * The underlying element reference.
     */
    ref?: HTMLElement | null;

    class?: string;
    [key: string]: unknown;
}
