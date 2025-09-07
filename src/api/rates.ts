import { http, type ApiErrorPayload } from './http';

export type CurrencyId = 'bitcoin' | 'ethereum' | 'tether' | 'solana';

export interface PriceEntry {
	usd: number;
}

export type RatesResponse = Record<CurrencyId, PriceEntry>;

export async function fetchRates(ids: CurrencyId[]): Promise<RatesResponse> {
	const params = new URLSearchParams({
		ids: ids.join(','),
		vs_currencies: 'usd',
	});

	try {
		const { data } = await http.get(`/api/v3/simple/price?${params.toString()}`, {
			baseURL: 'https://api.coingecko.com',
		});
		return data;
	} catch (err) {
		throw err as ApiErrorPayload;
	}
} 