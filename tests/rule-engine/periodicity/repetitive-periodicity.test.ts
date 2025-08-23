import { describe, test, expect, mock } from 'bun:test';
import RepetitivePeriodicity from '../../../src/engine/rule-engine/periodicity/repetitive';
import ManualClock from '../../../src/engine/clock/manual-clock';
import Alarm from '../../../src/engine/clock/alarm';
import Duration from '../../../src/engine/time/duration';

describe('clock/Alarm', () => {
    test('invokes callback on scheduled time', () => {
        const clock = new ManualClock();
        const alarm = new Alarm(clock);

        const callback = mock();

        const periodicity = new RepetitivePeriodicity({
            everyMillis: Duration.ofMinutes(5).toMillis(),
        }, alarm);
        
        periodicity.start(callback, clock.now());

        clock.tickFor(Duration.ofMinutes(21).toMillis());

        expect(callback).toBeCalledTimes(4);
    });

    test('schedules at a future time', () => {
        const clock = new ManualClock();
        const alarm = new Alarm(clock);

        const callback = mock();

        const periodicity = new RepetitivePeriodicity({
            everyMillis: Duration.ofMinutes(5).toMillis(),
        }, alarm);
        
        periodicity.start(callback, clock.now() + Duration.ofMinutes(30).toMillis());

        clock.tickFor(Duration.ofMinutes(60).toMillis());

        // Should start after 30 mins, and run once every 5 minutes, for a
        // duration of 30 mins - 6 iterations
        expect(callback).toBeCalledTimes(6);
    });

    test('accounts for offset of past start time', () => {
        const clock = new ManualClock();
        const alarm = new Alarm(clock);

        const callback = mock();

        const periodicity = new RepetitivePeriodicity({
            everyMillis: Duration.ofMinutes(10).toMillis(),
        }, alarm);
        
        periodicity.start(callback, clock.now() - Duration.ofMinutes(5).toMillis());

        clock.tickFor(Duration.ofMinutes(7).toMillis());

        // Runs once every 10 mins, but already started 5 mins ago. So should
        // run once when we time travel 7 minutes
        expect(callback).toBeCalledTimes(1);
    });
});