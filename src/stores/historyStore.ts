import { defineStore } from 'pinia';
import type { ConversionRecord } from '../domain/currency';

export interface HistoryState {
	items: ConversionRecord[];
	loading: boolean;
}

export interface HistoryActions {
	load(): void;
	add(record: ConversionRecord): void;
	clear(): void;
}

const MAX_SIZE = 50;

function sortDescByDate(records: ConversionRecord[]): ConversionRecord[] {
	return [...records].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export const useHistoryStore = defineStore<'historyStore', HistoryState, {}, HistoryActions>('historyStore', {
	state: (): HistoryState => ({
		items: [],
		loading: false,
	}),
	persist: true,
	actions: {
		load() {
			this.items = sortDescByDate(this.items);
		},
		add(record: ConversionRecord) {
			const updated = [record, ...this.items];
			this.items = sortDescByDate(updated).slice(0, MAX_SIZE);
		},
		clear() {
			this.items = [];
		},
	},
}); 