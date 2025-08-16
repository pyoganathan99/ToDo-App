import type Clock from './clock';

function* idGenerator(): Generator<number> {
    let id = 0;
    while (true) {
        yield id++;
    }
}

class QueuedItem {
    id: number;
    callback: Function;
    scheduledAt: number;

    constructor(id: number, callback: Function, scheduledAt: number) {
        this.id = id;
        this.callback = callback;
        this.scheduledAt = scheduledAt;
    }
}

export default class ManualClock implements Clock {
    #queue: QueuedItem[] = [];
    #idGenerator = idGenerator();
    #timeMillis: number = Date.now();

    setTimeout(callback: Function, ms: number): number {
        const item = new QueuedItem(
            this.#idGenerator.next().value,
            callback, 
            this.#timeMillis + ms
        );
        
        const targetIndex = this.#queue
            .findIndex(e => e.scheduledAt > item.scheduledAt);

        if (targetIndex == -1) {
            this.#queue.push(item);
        } else {
            this.#queue.splice(targetIndex, 0, item);
        }

        return item.id;
    }

    timeTravel(ms: number): void {
        this.#timeMillis += ms;

        while (this.#queue.length !== 0 && this.#queue[0].scheduledAt <= this.#timeMillis) {
            const item = this.#queue.shift();
            item!.callback();
        }
    }
}