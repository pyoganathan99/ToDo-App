import { describe, test, expect } from 'bun:test';
import Engine from '../src/engine/engine';
import WorkItem from '../src/engine/work-item';

describe('Engine', () => {
    test('emits event on item added', () => {
        const engine = new Engine();

        const workItem = new WorkItem(0, 'test', 'high');

        engine.context.addListener('itemAdded', event => {
            expect(event.item).toEqual(workItem);
        });

        engine.addItem(workItem);
    });
});