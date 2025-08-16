import { describe, test, expect } from 'bun:test';
import WorkItem from '../src/engine/work-item';

describe('WorkItem', () => {
  test('can be constructed', () => {
    const workItem: WorkItem = new WorkItem(0, 'Hello', 'high');

    expect(workItem.id).toBe(0);
    expect(workItem.title).toBe('Hello');
    expect(workItem.priority).toBe('high');
  });
});