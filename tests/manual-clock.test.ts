import { describe, test, expect, mock } from 'bun:test';
import ManualClock from '../src/engine/clock/manual-clock';

describe('Manual Clock', () => {
    test('generates monotonic ID', () => {
        const clock = new ManualClock();

        const id1 = clock.setTimeout(mock(), 0);
        const id2 = clock.setTimeout(mock(), 0);
        const id3 = clock.setTimeout(mock(), 0);

        expect(id1).toBeLessThan(id2);
        expect(id2).toBeLessThan(id3);
    });

    test('able to time travel', () => {
        const clock = new ManualClock();

        const callback = mock();

        clock.setTimeout(callback, 1000);

        clock.timeTravel(500);
        expect(callback).toBeCalledTimes(0);

        clock.timeTravel(600);
        expect(callback).toBeCalledTimes(1);
    });

    test('can schedule multiple items', () => {
        const clock = new ManualClock();

        const callback1 = mock();
        const callback2 = mock();
        const callback3 = mock();
        const callback4 = mock();

        clock.setTimeout(callback1, 100);
        clock.setTimeout(callback2, 50);
        clock.setTimeout(callback3, 300);
        clock.setTimeout(callback4, 20);

        clock.timeTravel(60);

        expect(callback1).toBeCalledTimes(0);
        expect(callback2).toBeCalledTimes(1);
        expect(callback3).toBeCalledTimes(0);
        expect(callback4).toBeCalledTimes(1);

        clock.timeTravel(1000);

        expect(callback1).toBeCalledTimes(1);
        expect(callback2).toBeCalledTimes(1);
        expect(callback3).toBeCalledTimes(1);
        expect(callback4).toBeCalledTimes(1);
    });


    test('can maintain ordering of execution when scheduled at same time', () => {
        const clock = new ManualClock();

        const executions: number[] = []

        const callback1 = mock(() => executions.push(1));
        const callback2 = mock(() => executions.push(2));
        const callback3 = mock(() => executions.push(3));

        clock.setTimeout(callback1, 100);
        clock.setTimeout(callback2, 100);
        clock.setTimeout(callback3, 100);

        clock.timeTravel(200);

        expect(executions).toEqual([1, 2, 3]);
    });
});