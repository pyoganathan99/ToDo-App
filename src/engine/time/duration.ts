function integerDivide(a: number, b: number): number {
    return Math.floor(a / b);
}

function secondsToMillis(seconds: number): number {
    return seconds * 1000;
}

function minutesToMillis(minutes: number): number {
    return secondsToMillis(minutes * 60);
}

function hoursToMillis(hours: number): number {
    return minutesToMillis(hours * 60);
}

function daysToMillis(days: number): number {
    return hoursToMillis(days * 24);
}

function millisToSeconds(millis: number): number {
    return integerDivide(millis, 1000);
}

function millisToMinutes(millis: number): number {
    const seconds = millisToSeconds(millis);
    return integerDivide(seconds, 60);
}

function millisToHours(millis: number): number {
    const minutes = millisToMinutes(millis);
    return integerDivide(minutes, 60);
}

function millisToDays(millis: number): number {
    const hours = millisToHours(millis);
    return integerDivide(hours, 24);
}

export default class Duration {
    #millis: number;

    constructor(millis: number) {
        this.#millis = millis;
    }

    static ofMillis(millis: number): Duration {
        return new Duration(millis);
    }

    static ofSeconds(seconds: number): Duration {
        return new Duration(secondsToMillis(seconds));
    }

    static ofMinutes(minutes: number): Duration {
        return new Duration(minutesToMillis(minutes));
    }

    static ofHours(hours: number): Duration {
        return new Duration(hoursToMillis(hours));
    }

    static ofDays(days: number): Duration {
        return new Duration(daysToMillis(days));
    }

    toMillis(): number {
        return this.#millis;
    }

    toSeconds(): number {
        return millisToSeconds(this.#millis);
    }

    toMinutes(): number {
        return millisToMinutes(this.#millis);
    }

    toHours(): number {
        return millisToHours(this.#millis);
    }

    toDays(): number {
        return millisToDays(this.#millis);
    }
}