import type { ItemManager } from "../../engine";
import type { Priority } from "../../types/priority";
import type WorkItem from "../../work-item";
import type Action from "./action";

export interface UpdatePriorityActionParams {
    newPriority: Priority;
}

export default class UpdatePriorityAction implements Action {
    #itemManager: ItemManager;
    #workItem: WorkItem;
    #params: UpdatePriorityActionParams;

    constructor(itemManager: ItemManager, workItem: WorkItem, params: UpdatePriorityActionParams) {
        this.#itemManager = itemManager;
        this.#workItem = workItem;
        this.#params = params;
    }

    execute() {
        this.#itemManager.removeItem(this.#workItem.id);
        this.#workItem.priority = this.#params.newPriority;
        this.#itemManager.addItem(this.#workItem);
    }
}