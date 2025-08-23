import type WorkItem from './work-item';
import type { Priority } from './types/priority';
import type { Context } from './engine';

export default class List {
    name: string;
    items: WorkItem[] = [];
    #context: Context;

    constructor(name: string, context: Context) {
        this.name = name;
        this.#context = context;

        this.#context.addListener('itemAdded', event => {
            if (event.item.listName == this.name) {
                this.items.push(event.item);
            }
        });
    }

    size(): number {
        return this.items.length;
    }

    getGroupedByPriority(): Map<Priority, WorkItem[]> {
        const grouped = Object.groupBy(this.items, item => item.priority);
        
        const map: Map<Priority, WorkItem[]> = new Map();
        map.set('high', grouped.high || []);
        map.set('medium', grouped.medium || []);
        map.set('low', grouped.low || []);

        return map;
    }
}