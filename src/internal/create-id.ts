// Ported from bits-ui - pure TypeScript, no changes needed

let counter = 0;

export function createId(prefix = "bits"): string {
	return `${prefix}-${++counter}`;
}
