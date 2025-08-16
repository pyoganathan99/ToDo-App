import { type Priority } from './types/priority';

export default class WorkItem {
    id: number;
    title: string;
    priority: Priority;

    constructor(id: number, title: string, priority: Priority) {
        this.id = id;
        this.title = title;
        this.priority = priority;
    }
}