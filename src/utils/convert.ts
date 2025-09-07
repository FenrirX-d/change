import type { Coin } from '../domain/currency';

export function convertViaUsd(
	amount: number,
	from: Coin,
	to: Coin,
	usdRates: Record<Coin, number>
): number {
	if (!Number.isFinite(amount)) return 0;
	const fromUsd = usdRates[from];
	const toUsd = usdRates[to];
	if (!fromUsd || !toUsd) return 0;

	const amountInUsd = amount * fromUsd;
	return amountInUsd / toUsd;
}