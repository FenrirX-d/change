<script setup lang="ts">
import { onMounted, onUnmounted, computed } from 'vue';
import { useRatesStore } from '../stores/ratesStore';

const ratesStore = useRatesStore();

onMounted(() => {
	ratesStore.startAutoRefresh();
});

onUnmounted(() => {
	ratesStore.stopAutoRefresh();
});

const rows = computed(() => {
	const r = ratesStore.rates;
	if (!r) return [];
	return [
		{ coin: 'BTC', usd: r.bitcoin.usd },
		{ coin: 'ETH', usd: r.ethereum.usd },
		{ coin: 'USDT', usd: r.tether.usd },
		{ coin: 'SOL', usd: r.solana.usd },
	];
});
</script>

<template>
	<div class="w-full">
		<div class="flex items-center justify-between mb-2">
			<h2 class="text-xl font-semibold">Live Rates</h2>
			<div v-if="ratesStore.lastUpdated" class="text-sm text-gray-500">Updated: {{ new Date(ratesStore.lastUpdated).toLocaleTimeString() }}</div>
		</div>
		<div v-if="ratesStore.loading && !ratesStore.rates" class="p-4 text-center text-gray-500">Loading...</div>
		<div v-else-if="ratesStore.error" class="p-4 text-center text-red-600">{{ ratesStore.error.message }}</div>
		<table v-else class="w-full border border-black">
			<thead class="bg-black text-white">
				<tr>
					<th class="p-2 text-left">Coin</th>
					<th class="p-2 text-right">USD</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="row in rows" :key="row.coin" class="border-t border-black">
					<td class="p-2">{{ row.coin }}</td>
					<td class="p-2 text-right">{{ row.usd.toLocaleString() }}</td>
				</tr>
			</tbody>
		</table>
	</div>
</template>