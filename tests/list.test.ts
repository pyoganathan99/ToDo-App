import { describe, test, expect } from 'bun:test';
import List from '../src/engine/list';
import WorkItem from '../src/engine/work-item';
import { Context } from '../src/engine/engine';

describe('List', () => {
  test('listens and adds matching items to itself', () => {
    const context = new Context();
    const list = new List('my-list', context);

    const workItem1 = new WorkItem(0, 'item 1', 'high', 'my-list');
    const workItem2 = new WorkItem(2, 'item 2', 'high', 'my-list');

    context.emit('itemAdded', { item: workItem1 });
    context.emit('itemAdded', { item: workItem2 });

    expect(list.items).toBeArrayOfSize(2);
    expect(list.items[0]).toEqual(workItem1);
    expect(list.items[1]).toEqual(workItem2);
  });

  // test('allows adding items', () => {
  //   const list: List = new List();

  //   const workItem1: WorkItem = new WorkItem(0, 'item 1', 'high');
  //   const workItem2: WorkItem = new WorkItem(1, 'item 2', 'medium');

  //   list.addItem(workItem1);
  //   list.addItem(workItem2);

  //   expect(list.size()).toBe(2);

  //   expect(list.items[0].id).toBe(0)
  //   expect(list.items[0].title).toBe('item 1');

  //   expect(list.items[1].id).toBe(1)
  //   expect(list.items[1].title).toBe('item 2');
  // });

  // test('can group items by priority', () => {
  //   const list = new List();

  //   list.addItem(new WorkItem(0, 'high 1', 'high'));
  //   list.addItem(new WorkItem(1, 'high 2', 'high'));

  //   list.addItem(new WorkItem(2, 'medium 1', 'medium'));
  //   list.addItem(new WorkItem(3, 'medium 2', 'medium'));
  //   list.addItem(new WorkItem(4, 'medium 3', 'medium'));
  //   list.addItem(new WorkItem(5, 'medium 4', 'medium'));

  //   list.addItem(new WorkItem(6, 'low 1', 'low'));
  //   list.addItem(new WorkItem(7, 'low 2', 'low'));
  //   list.addItem(new WorkItem(8, 'low 3', 'low'));

  //   const grouped = list.getGroupedByPriority();

  //   const highItems = grouped.get('high');
  //   const mediumItems = grouped.get('medium');
  //   const lowItems = grouped.get('low');

  //   expect(highItems).toBeArrayOfSize(2);
  //   expect(highItems!.filter(e => e.priority !== 'high')).toBeEmpty();
  //   expect(highItems!.map(e => e.id)).toContainAllValues([0, 1]);

  //   expect(mediumItems).toBeArrayOfSize(4);
  //   expect(mediumItems!.filter(e => e.priority !== 'medium')).toBeEmpty();
  //   expect(mediumItems!.map(e => e.id)).toContainAllValues([2, 3, 4, 5]);

  //   expect(lowItems).toBeArrayOfSize(3);
  //   expect(lowItems!.filter(e => e.priority !== 'low')).toBeEmpty();
  //   expect(lowItems!.map(e => e.id)).toContainAllValues([6, 7, 8]);
  // });
})