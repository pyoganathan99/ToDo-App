import type Alarm from "../../clock/alarm";
import type { Periodicity } from "./periodicity";

export interface RepetitivePeriodicityConfig {
    everyMillis: number;
}

export default class RepetitivePeriodicity implements Periodicity {
    #config: RepetitivePeriodicityConfig;
    #alarm: Alarm;

    constructor(config: RepetitivePeriodicityConfig, alarm: Alarm) {
        this.#config = config;
        this.#alarm = alarm;
    }

    start(callback: Function, startAt: number): void {
        this.#alarm.configureAlarm({
            everyMillis: this.#config.everyMillis,
            lastRunTime: startAt,
            callback: callback
        });
    }
}