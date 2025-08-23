import type { Context } from '../engine';
import type WorkItem from '../work-item';
import type Action from './action/action';
import type { UpdatePriorityActionParams } from './action/update-priority';
import UpdatePriorityAction from './action/update-priority';
import type { Periodicity } from './periodicity/periodicity';
import type { RepetitivePeriodicityConfig } from './periodicity/repetitive';
import RepetitivePeriodicity from './periodicity/repetitive';

export type RuleAction = {
    type: 'updatePriority',
    params: UpdatePriorityActionParams
}; // | { ... }

export type RulePeriodicity = {
    type: 'repetitive',
    params: RepetitivePeriodicityConfig
}; // | { ... }

export type Rule = {
    action: RuleAction,
    periodicity: RulePeriodicity,
};

export default class RuleExecutor {
    #context: Context;
    #rules: Rule[];

    constructor(context: Context, rules: Rule[]) {
        this.#context = context;
        this.#rules = rules;

        this.#rules.forEach(rule => this.#handleRule(rule));
    }

    #getPeriodicity(rule: Rule): Periodicity {
        if (rule.periodicity.type === 'repetitive') {
            return new RepetitivePeriodicity({
                everyMillis: rule.periodicity.params.everyMillis
            }, this.#context.alarm, this.#context.clock);
        } else {
            throw new Error('Unknown periodicity type');
        }
    }

    #getAction(item: WorkItem, rule: Rule): Action {
        if (rule.action.type === 'updatePriority') {
            return new UpdatePriorityAction(this.#context.itemManager, item, {
                newPriority: rule.action.params.newPriority
            });
        } else {
            throw new Error('Unknown action type');
        }
    }

    #handleRule(rule: Rule) {
        this.#context.addListener('itemAdded', ({ item }) => {
            // Filter item based on selector
            const periodicity = this.#getPeriodicity(rule);
            const action = this.#getAction(item, rule);

            periodicity.start(() => {
                action.execute();
            }, item.createdAt);
        });
    }
}