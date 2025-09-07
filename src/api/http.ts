import axios, { AxiosError } from 'axios';

export interface ApiErrorPayload {
	message: string;
	status?: number;
	cause?: unknown;
}

export const http = axios.create({
	timeout: 10000,
});

export type ErrorListener = (error: ApiErrorPayload) => void;
const errorListeners = new Set<ErrorListener>();

export function onApiError(listener: ErrorListener) {
	errorListeners.add(listener);
	return () => errorListeners.delete(listener);
}

function emitApiError(error: ApiErrorPayload) {
	errorListeners.forEach((l) => l(error));
}

http.interceptors.response.use(
	(response) => response,
	(error: AxiosError) => {
		const payload: ApiErrorPayload = {
			message:
				(error.response?.data as any)?.message ||
				error.message ||
				'Unknown API error',
			status: error.response?.status,
			cause: error,
		};
		emitApiError(payload);
		return Promise.reject(payload);
	}
); 