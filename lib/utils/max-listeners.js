import {addAbortListener} from 'node:events';

// Temporarily increase the maximum number of listeners on an eventEmitter
export const incrementMaxListeners = (eventEmitter, maxListenersIncrement, signal) => {
	const maxListeners = eventEmitter.getMaxListeners();
	if (maxListeners === 0 || maxListeners === Infinity) {
		return;
	}

	eventEmitter.setMaxListeners(maxListeners + maxListenersIncrement);
	addAbortListener(signal, () => {
		const currentMaxListeners = eventEmitter.getMaxListeners();
		if (currentMaxListeners === 0 || currentMaxListeners === Infinity) {
			return;
		}

		eventEmitter.setMaxListeners(Math.max(1, currentMaxListeners - maxListenersIncrement));
	});
};
