import { describe, test, expect, mock } from 'bun:test';
import ManualClock from '../../src/engine/clock/manual-clock';
import Alarm from '../../src/engine/clock/alarm';
import Duration from '../../src/engine/time/duration';

describe('clock/Alarm', () => {
    test('invokes callback on scheduled time', () => {
        const clock = new ManualClock();
        const alarm = new Alarm(clock);

        const callback = mock();

        alarm.configureAlarm({
            everyMillis: Duration.ofMinutes(5).toMillis(),
            callback: callback
        });

        clock.tickFor(Duration.ofMinutes(2).toMillis());

        expect(callback).toBeCalledTimes(0);

        clock.tickFor(Duration.ofMinutes(21).toMillis());

        expect(callback).toBeCalledTimes(4);
    });

    test('can handle multiple alarms', () => {
        const clock = new ManualClock();
        const alarm = new Alarm(clock);

        const callback1 = mock();
        const callback2 = mock();

        alarm.configureAlarm({
            everyMillis: Duration.ofMinutes(5).toMillis(),
            callback: callback1
        });

        alarm.configureAlarm({
            everyMillis: Duration.ofMinutes(10).toMillis(),
            callback: callback2
        });

        clock.tickFor(Duration.ofHours(1).toMillis());

        expect(callback1).toBeCalledTimes(12);
        expect(callback2).toBeCalledTimes(6);
    });
});