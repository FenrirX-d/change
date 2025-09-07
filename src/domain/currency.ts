export type Coin = 'BTC' | 'ETH' | 'USDT' | 'SOL';

export interface ConversionRecord {
	date: string;
	from: Coin;
	to: Coin;
	fromAmount: number;
	toAmount: number;
	rateUsdMap: Record<Coin, number>;
} 