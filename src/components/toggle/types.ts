
export type ToggleRootSnippetProps = {
    pressed: boolean;
};

export interface ToggleRootProps {
    /**
     * Whether the toggle is pressed or not.
     * @defaultValue false
     */
    pressed?: boolean;

    /**
     * A callback function called when the toggle is pressed.
     */
    onPressedChange?: (pressed: boolean) => void;

    /**
     * Whether the toggle is disabled or not.
     * @defaultValue false
     */
    disabled?: boolean;

    /**
   * The unique ID of the toggle.
   */
    id?: string;

    /**
     * The underlying button element.
     */
    ref?: HTMLElement | null;

    /**
     * The content to render.
     */
    renderBody?: Marko.Body<[ToggleRootSnippetProps]>;

    /**
     * HTML attributes to pass to the button.
     */
    class?: string;
    [key: string]: unknown;
}
