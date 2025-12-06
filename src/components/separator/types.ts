
export type Orientation = "horizontal" | "vertical";

export interface SeparatorRootProps {
    /**
     * The orientation of the separator.
     * @defaultValue "horizontal"
     */
    orientation?: Orientation;

    /**
     * Whether the separator is decorative and should be hidden from assistive technologies.
     * @defaultValue false
     */
    decorative?: boolean;

    class?: string;
    renderBody?: Marko.Body;
    [key: string]: unknown;
}
