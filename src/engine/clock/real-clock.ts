import type Clock from './clock';

export default class RealClock implements Clock {
    setTimeout(callback: Function, ms: number): number {
        return globalThis.setTimeout(callback, ms);
    }

    now(): number {
        return Date.now();
    }
}