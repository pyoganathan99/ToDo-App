import { type Priority } from './types/priority';

export default class WorkItem {
    id: number;
    title: string;
    listName?: string;
    priority: Priority;
    completed: boolean = false;
    createdAt: number;

    constructor(id: number, title: string, priority: Priority, listName?: string) {
        this.id = id;
        this.title = title;
        this.priority = priority;
        this.listName = listName;
        this.createdAt = Date.now();
    }

    markCompleted() {
        this.completed = true;
    }
}