<script setup lang="ts">
import { onMounted } from 'vue';
import { useHistoryStore } from '../stores/historyStore';

const historyStore = useHistoryStore();

onMounted(() => {
	historyStore.load();
});
</script>

<template>
	<div class="w-full">
		<h2 class="text-xl font-semibold mb-2">History</h2>
		<div v-if="!historyStore.items.length" class="p-4 text-center text-gray-500">No history yet</div>
		<table v-else class="w-full border border-black">
			<thead class="bg-black text-white">
				<tr>
					<th class="p-2 text-left">Date</th>
					<th class="p-2 text-left">Pair</th>
					<th class="p-2 text-right">From</th>
					<th class="p-2 text-right">To</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="it in historyStore.items" :key="it.date + it.from + it.to" class="border-t border-black">
					<td class="p-2">{{ new Date(it.date).toLocaleString() }}</td>
					<td class="p-2">{{ it.from }} -> {{ it.to }}</td>
					<td class="p-2 text-right">{{ it.fromAmount.toLocaleString() }}</td>
					<td class="p-2 text-right">{{ it.toAmount.toLocaleString() }}</td>
				</tr>
			</tbody>
		</table>
	</div>
</template>