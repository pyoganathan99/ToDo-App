import type WorkItem from './work-item';
import { type Priority } from './types/priority';

export default class List {
    items: WorkItem[] = [];

    addItem(item: WorkItem): void {
        this.items.push(item);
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

new List().getGroupedByPriority();