import { describe, test, expect } from 'bun:test';
import UpdatePriorityAction, { UpdatePriorityActionParams } from '../../../src/engine/rule-engine/action/update-priority';
import WorkItem from '../../../src/engine/work-item';
import { ItemManager } from '../../../src/engine/engine';

describe('engine/rule-engine/action/UpdatePriorityAction', () => {
    test('updates item priority', () => {
        const workItem = new WorkItem(123, 'Test', 'low', 'my-list');

        const params: UpdatePriorityActionParams = {
            newPriority: 'medium'
        };

        const itemManager: ItemManager = {
            addItem(item: WorkItem): void {
                expect(item.title).toBe('Test');
                expect(item.listName).toBe('my-list');
                expect(item.priority).toBe('medium');
            },
            removeItem(itemId: number): void {
                expect(itemId).toBe(123);
            }
        };

        const action = new UpdatePriorityAction(itemManager, workItem, params);
        action.execute();
    });
});