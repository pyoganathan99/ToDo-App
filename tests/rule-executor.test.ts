import { describe, test, expect } from 'bun:test';
import RuleExecutor, { Rule } from '../src/engine/rule-engine/rule-executor';
import Engine, { Context, ItemManager } from '../src/engine/engine';
import ManualClock from '../src/engine/clock/manual-clock';
import WorkItem from '../src/engine/work-item';
import Duration from '../src/engine/time/duration';

describe('Rule Executor', () => {
    test('can transition item priority', () => {
        const rule: Rule = {
            action: {
                type: 'updatePriority',
                params: {
                    newPriority: 'medium'
                }
            },
            periodicity: {
                type: 'repetitive',
                params: {
                    everyMillis: Duration.ofMinutes(20).toMillis()
                }
            }
        };

        const clock = new ManualClock();
        const engine = new Engine(clock);

        new RuleExecutor(engine.context, [rule]);

        engine.addItem(new WorkItem(123, 'test', 'low'));

        expect(engine.getAllItems()).toBeArrayOfSize(1);
        expect(engine.getAllItems()[0].title).toBe('test');
        expect(engine.getAllItems()[0].priority).toBe('low');

        clock.timeTravel(Duration.ofMinutes(5).toMillis());

        expect(engine.getAllItems()).toBeArrayOfSize(1);
        expect(engine.getAllItems()[0].title).toBe('test');
        expect(engine.getAllItems()[0].priority).toBe('low');

        clock.timeTravel(Duration.ofMinutes(30).toMillis());

        expect(engine.getAllItems()).toBeArrayOfSize(1);
        expect(engine.getAllItems()[0].title).toBe('test');
        expect(engine.getAllItems()[0].priority).toBe('medium');
    });
})