export function parseEventNumber(e: any): number {
	const raw = e?.detail?.unmaskedValue ?? (e?.target?.value ?? '');
	const value = typeof raw === 'string' ? raw.replace(/,/g, '') : String(raw ?? '');
	const n = Number(value);
	return Number.isFinite(n) ? n : 0;
}