import { defineStore } from 'pinia';
import { fetchRates, type RatesResponse, type CurrencyId } from '../api/rates';
import type { ApiErrorPayload } from '../api/http';

const SUPPORTED: CurrencyId[] = ['bitcoin', 'ethereum', 'tether', 'solana'];

export const useRatesStore = defineStore('ratesStore', {
	state: () => ({
		rates: null as RatesResponse | null,
		lastUpdated: null as number | null,
		loading: false,
		error: null as ApiErrorPayload | null,
		_timer: null as ReturnType<typeof setInterval> | null,
	}),
	actions: {
		async loadRates() {
			this.loading = true;
			this.error = null;
			try {
				this.rates = await fetchRates(SUPPORTED);
				this.lastUpdated = Date.now();
			} catch (e) {
				this.error = e as ApiErrorPayload;
			} finally {
				this.loading = false;
			}
		},
		startAutoRefresh() {
			if (this._timer) return;
			this.loadRates();
			this._timer = setInterval(() => this.loadRates(), 15000);
		},
		stopAutoRefresh() {
			if (this._timer) {
				clearInterval(this._timer);
				this._timer = null;
			}
		},
	},
}); 