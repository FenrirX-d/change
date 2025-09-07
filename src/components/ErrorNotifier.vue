<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { onApiError, type ApiErrorPayload } from '../api/http';

const visible = ref(false);
const message = ref('');
let hideTimer: number | null = null;

function show(err: ApiErrorPayload) {
	message.value = err.message || 'Unexpected error';
	visible.value = true;
	if (hideTimer) window.clearTimeout(hideTimer);
	hideTimer = window.setTimeout(() => (visible.value = false), 4000);
}

onMounted(() => {
	const off = onApiError(show);
	onUnmounted(() => {
		if (hideTimer) window.clearTimeout(hideTimer);
		off();
	});
});
</script>

<template>
	<div v-if="visible" class="fixed bottom-4 right-4 bg-black text-white px-4 py-3 rounded shadow">
		{{ message }}
	</div>
</template>