<script setup lang="ts">
import { computed, ref } from 'vue';
import { useExchangeStore } from '../stores/exchangeStore';
import {buildNumberMask} from "../utils/mask.ts";
import {parseEventNumber} from "../utils/format.ts";
import type { Coin } from "../domain/currency.ts";

const store = useExchangeStore();

const coinList: Coin[] = ['BTC','ETH','USDT','SOL'];

const editingFrom = ref(false);
const editingTo = ref(false);

function scaleFor(coin: Coin) {
	return coin === 'USDT' ? 2 : 8;
}

const fromMask = computed(() => buildNumberMask(scaleFor(store.fromCurrency)));
const toMask = computed(() => buildNumberMask(scaleFor(store.toCurrency)));

function onFromAccept(e: any) {
  store.setFromAmount(parseEventNumber(e));
}

function onToAccept(e: any) {
	store.setToAmount(parseEventNumber(e));
}

async function onSubmit() {
	await store.convert();
}
</script>

<template>
	<div class="w-full space-y-3">
		<h2 class="text-xl font-semibold">Exchange</h2>
		<div class="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
			<div>
				<label class="block text-sm mb-1">From</label>
				<select v-model="store.fromCurrency" class="w-full border border-black p-2">
					<option v-for="t in coinList" :key="t" :value="t">{{ t }}</option>
				</select>
			</div>
			<div class="flex justify-center items-end pb-1">
				<button type="button" @click="store.swap()" class="bg-black text-white px-3 py-2">Swap</button>
			</div>
			<div>
				<label class="block text-sm mb-1">To</label>
				<select v-model="store.toCurrency" class="w-full border border-black p-2">
					<option v-for="t in coinList" :key="t" :value="t">{{ t }}</option>
				</select>
			</div>
		</div>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-3" :key="store.fromCurrency + store.toCurrency">
			<div>
				<label class="block text-sm mb-1">From amount</label>
				<input
					type="text"
					v-imask="fromMask"
					:value="store.fromAmount"
					@focus="editingFrom = true"
					@accept="onFromAccept"
					@blur="editingFrom = false"
					class="w-full border border-black p-2"
					placeholder="0"
				/>
			</div>
			<div>
				<label class="block text-sm mb-1">To amount</label>
				<input
					type="text"
					v-imask="toMask"
					:value="store.toAmount"
					@focus="editingTo = true"
					@accept="onToAccept"
					@blur="editingTo = false"
					class="w-full border border-black p-2"
					placeholder="0"
				/>
			</div>
		</div>

		<div class="flex">
			<button @click="onSubmit" class="bg-black text-white px-4 py-2">Convert</button>
		</div>
	</div>
</template>

<style scoped>
</style> 