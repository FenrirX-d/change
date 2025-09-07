import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import type { Coin, ConversionRecord } from '../domain/currency';
import { convertViaUsd } from '../utils/convert';
import { useRatesStore } from './ratesStore';
import { useHistoryStore } from './historyStore';

export const useExchangeStore = defineStore('exchangeStore', () => {
	const fromCurrency = ref<Coin>('BTC');
	const toCurrency = ref<Coin>('ETH');
	const fromAmount = ref<number>(0);
	const toAmount = ref<number>(0);

	function getUsdRatesFromStore(ratesStore: ReturnType<typeof useRatesStore>) {
		if (!ratesStore.rates) return null as Record<Coin, number> | null;
		return {
			BTC: ratesStore.rates.bitcoin.usd,
			ETH: ratesStore.rates.ethereum.usd,
			USDT: ratesStore.rates.tether.usd,
			SOL: ratesStore.rates.solana.usd,
		};
	}

	function recalculate(direction: 'from' | 'to') {
		const ratesStore = useRatesStore();
		const usdRates = getUsdRatesFromStore(ratesStore);
		if (!usdRates) return;
		if (direction === 'from') {
			toAmount.value = convertViaUsd(fromAmount.value, fromCurrency.value, toCurrency.value, usdRates);
		} else {
			fromAmount.value = convertViaUsd(toAmount.value, toCurrency.value, fromCurrency.value, usdRates);
		}
	}

	function setFromAmount(amount: number) {
		fromAmount.value = amount;
		recalculate('from');
	}

	function setToAmount(amount: number) {
		toAmount.value = amount;
		recalculate('to');
	}

	function swap() {
		const currencyTmp = fromCurrency.value;
		fromCurrency.value = toCurrency.value;
		toCurrency.value = currencyTmp;

		const amountTmp = fromAmount.value;
		fromAmount.value = toAmount.value;
		toAmount.value = amountTmp;
	}

	async function convert() {
		const ratesStore = useRatesStore();
		await ratesStore.loadRates();
		const usdRates = getUsdRatesFromStore(ratesStore);
		if (!usdRates) return;

		recalculate('from');

		const record: ConversionRecord = {
			date: new Date().toISOString(),
			from: fromCurrency.value,
			to: toCurrency.value,
			fromAmount: fromAmount.value,
			toAmount: toAmount.value,
			rateUsdMap: usdRates,
		};
		useHistoryStore().add(record);
	}

	watch([fromCurrency, toCurrency], () => {
		recalculate('from');
	});

	return {
		fromCurrency,
		toCurrency,
		fromAmount,
		toAmount,
		setFromAmount,
		setToAmount,
		swap,
		convert,
	};
}, { persist: true }); 