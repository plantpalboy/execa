import assert from 'node:assert/strict';
import {PassThrough} from 'node:stream';
import {setImmediate} from 'node:timers/promises';
import test from 'node:test';
import {incrementMaxListeners} from '../../lib/utils/max-listeners.js';

test('incrementMaxListeners() restores the original value on abort', async () => {
	const emitter = new PassThrough();
	const controller = new AbortController();
	incrementMaxListeners(emitter, 5, controller.signal);
	assert.equal(emitter.getMaxListeners(), 15);
	controller.abort();
	await setImmediate();
	assert.equal(emitter.getMaxListeners(), 10);
});

test('incrementMaxListeners() keeps maxListeners 0 on abort', async () => {
	const emitter = new PassThrough();
	const controller = new AbortController();
	incrementMaxListeners(emitter, 5, controller.signal);
	emitter.setMaxListeners(0);
	controller.abort();
	await setImmediate();
	assert.equal(emitter.getMaxListeners(), 0);
});

test('incrementMaxListeners() keeps maxListeners Infinity on abort', async () => {
	const emitter = new PassThrough();
	const controller = new AbortController();
	incrementMaxListeners(emitter, 5, controller.signal);
	emitter.setMaxListeners(Infinity);
	controller.abort();
	await setImmediate();
	assert.equal(emitter.getMaxListeners(), Infinity);
});

test('incrementMaxListeners() does not throw when maxListeners is lowered on abort', async () => {
	const emitter = new PassThrough();
	const controller = new AbortController();
	incrementMaxListeners(emitter, 5, controller.signal);
	emitter.setMaxListeners(3);
	controller.abort();
	await setImmediate();
	assert.equal(emitter.getMaxListeners(), 1);
});
