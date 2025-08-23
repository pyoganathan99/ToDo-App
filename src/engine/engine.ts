import { EventEmitter } from 'node:events';
import WorkItem from './work-item';
import type Clock from './clock/clock';
import type { Priority } from './types/priority';
import Alarm from './clock/alarm';

export interface ItemAddedEvent {
    item: WorkItem;
}

export interface ItemRemovedEvent {
    item: WorkItem;   
}

export interface ItemPriorityChangedEvent {
    item: WorkItem;
    oldPriority: Priority;
}

interface EngineEvents {
    'itemAdded': [event: ItemAddedEvent];
    'itemRemoved': [event: ItemRemovedEvent];
    'itemPriorityChanged': [event: ItemPriorityChangedEvent];
}

export class Context extends EventEmitter<EngineEvents> {
    clock: Clock;
    alarm: Alarm;
    itemManager: ItemManager;

    constructor(itemManager: ItemManager, clock: Clock, alarm: Alarm) {
        super();
        this.itemManager = itemManager;
        this.clock = clock;
        this.alarm = alarm;
    }
}

export interface ItemManager {
    addItem(item: WorkItem): void;
    removeItem(itemId: number): void;
}

export default class Engine implements ItemManager {
    context: Context;
    #itemsList: WorkItem[] = [];
    #itemsMap: Map<number, WorkItem> = new Map();

    constructor(clock: Clock) {
        const alarm = new Alarm(clock);
        this.context = new Context(this, clock, alarm);
    }

    addItem(item: WorkItem): void {
        this.#itemsList.push(item);
        this.#itemsMap.set(item.id, item);

        this.context.emit('itemAdded', {
            item,
        });
    }

    removeItem(itemId: number): void {
        const item = this.#itemsMap.get(itemId);

        if (!item) {
            return;
        }

        this.#itemsMap.delete(itemId);
        this.#itemsList.splice(this.#itemsList.indexOf(item), 1);

        this.context.emit('itemRemoved', {
            item,
        });
    }

    getAllItems(): WorkItem[] {
        return [...this.#itemsList];
    }
}