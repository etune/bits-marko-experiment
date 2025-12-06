
export interface LabelRootProps {
    /**
      * The id of the element.
      */
    id?: string;

    /**
     * The id of the element the label is associated with.
     */
    for?: string;

    /**
     * The underlying element reference.
     */
    ref?: HTMLElement | null;

    class?: string;
    renderBody?: Marko.Body;
    [key: string]: unknown;
}
