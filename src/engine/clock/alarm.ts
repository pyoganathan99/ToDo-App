import Duration from "../time/duration";
import type Clock from "./clock"

export interface RepetitiveAlarmRequest {
    everyMillis: number;
    lastRunTime?: number;
    callback: Function;
};

const ONE_MINUTE = Duration.ofMinutes(1);

interface AlarmEntry {
    runEveryMillis: number;
    lastRunTime: number;
    callback: Function;
};

export default class Alarm {
    #clock: Clock;
    #entries: AlarmEntry[] = [];

    constructor(clock: Clock) {
        this.#clock = clock;
        this.#scheduleLoop();
    }

    #runLoop() {
        const now = this.#clock.now();

        this.#entries.forEach((entry: AlarmEntry) => {
            const elapsedTime = now - entry.lastRunTime;

            if (elapsedTime >= entry.runEveryMillis) {
                entry.lastRunTime = now;
                entry.callback.call(undefined);
            }
        });

        this.#scheduleLoop();
    }

    #scheduleLoop() {
        this.#clock.setTimeout(() => this.#runLoop(), ONE_MINUTE.toMillis());
    }

    configureAlarm(request: RepetitiveAlarmRequest): AlarmEntry {
        const entry: AlarmEntry = {
            runEveryMillis: request.everyMillis,
            lastRunTime: request.lastRunTime || this.#clock.now(),
            callback: request.callback,
        };

        this.#entries.push(entry);
        return entry;
    }

    detachAlarm(entry: AlarmEntry) {
        this.#entries = this.#entries.filter(e => e !== entry);
    }
}