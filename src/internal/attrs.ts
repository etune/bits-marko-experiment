// Ported from bits-ui - pure TypeScript, no changes needed

export function boolToStr(condition: boolean): "true" | "false" {
	return condition ? "true" : "false";
}

export function boolToEmptyStrOrUndef(condition: boolean): "" | undefined {
	return condition ? "" : undefined;
}

export function boolToTrueOrUndef(condition: boolean): true | undefined {
	return condition ? true : undefined;
}

export function boolToStrTrueOrUndef(condition: boolean): "true" | undefined {
	return condition ? "true" : undefined;
}

export function getDataOpenClosed(condition: boolean): "open" | "closed" {
	return condition ? "open" : "closed";
}

export function getToggleDataState(condition: boolean): "on" | "off" {
	return condition ? "on" : "off";
}

export function getAriaChecked(checked: boolean, indeterminate: boolean): "true" | "false" | "mixed" {
    if (indeterminate) return "mixed";
    return checked ? "true" : "false";
}

export function getDataChecked(checked: boolean): "checked" | "unchecked" {
    return checked ? "checked" : "unchecked";
}

export function getCheckboxDataState(checked: boolean, indeterminate: boolean): "checked" | "unchecked" | "indeterminate" {
    if (indeterminate) return "indeterminate";
    return checked ? "checked" : "unchecked";
}

export function getTabDataState(condition: boolean): "active" | "inactive" {
	return condition ? "active" : "inactive";
}
