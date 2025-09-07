<script setup lang="ts"></script>

<template>
	<div class="min-h-screen bg-white text-black">
		<header class="bg-black text-white p-4">
			<h1 class="text-2xl font-bold">Crypto Exchange</h1>
		</header>
		<main class="max-w-3xl mx-auto p-4 space-y-8">
			<RatesTable />
			<ExchangeForm />
			<HistoryList />
		</main>
		<ErrorNotifier />
	</div>
</template>