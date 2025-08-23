import { describe, test, expect } from 'bun:test';
import Duration from '../../src/engine/time/duration';

describe('time/Duration', () => {
    test('retains milliseconds', () => {
        expect(Duration.ofMillis(1234).toMillis()).toBe(1234);
    });

    test('converts millis to seconds', () => {
        expect(Duration.ofMillis(2004).toSeconds()).toBe(2);
    });

    test('converts millis to minutes', () => {
        expect(Duration.ofMillis(5.2 * 60 * 1000).toMinutes()).toBe(5);
    });

    test('converts millis to hours', () => {
        expect(Duration.ofMillis(13 * 60 * 60 * 1000 + 4023).toHours()).toBe(13);
    });

    test('converts millis to days', () => {
        expect(Duration.ofMillis(99 * 24 * 60 * 60 * 1000 + 9999).toDays()).toBe(99);
    });

    test('converts seconds to millis', () => {
        expect(Duration.ofSeconds(23).toMillis()).toBe(23 * 1000);
    });

    test('retains seconds', () => {
        expect(Duration.ofSeconds(22).toSeconds()).toBe(22);
    });

    test('converts minutes to millis', () => {
        expect(Duration.ofMinutes(8).toMillis()).toBe(8 * 60 * 1000);
    });

    test('retains minutes', () => {
        expect(Duration.ofMinutes(1).toMinutes()).toBe(1);
    });

    test('converts hours to millis', () => {
        expect(Duration.ofHours(23).toMillis()).toBe(23 * 60 * 60 * 1000);
    });

    test('retains hours', () => {
        expect(Duration.ofHours(9).toHours()).toBe(9);
    });

    test('converts days to millis', () => {
        expect(Duration.ofDays(7).toMillis()).toBe(7 * 24 * 60 * 60 * 1000);
    });

    test('retains days', () => {
        expect(Duration.ofDays(7).toDays()).toBe(7);
    });

    test('converts any source to any destination', () => {
        const days = 1;
        const mapping = [{
            from: Duration.ofMillis,
            to: Duration.prototype.toMillis,
            value: days * 24 * 60 * 60 * 1000,
        }, {
            from: Duration.ofSeconds,
            to: Duration.prototype.toSeconds,
            value: days * 24 * 60 * 60
        }, {
            from: Duration.ofMinutes,
            to: Duration.prototype.toMinutes,
            value: days * 24 * 60
        }, {
            from: Duration.ofHours,
            to: Duration.prototype.toHours,
            value: days * 24
        }, {
            from: Duration.ofDays,
            to: Duration.prototype.toDays,
            value: days
        }];

        for (const source of mapping) {
            for (const target of mapping) {
                const sourceDuration = source.from(source.value);
                const targetValue = target.to.call(sourceDuration);

                expect(target.value).toBe(targetValue);
            }
        }
    });
});