import { TestAdapter } from "../test-adapter";

// Vitest adapter - uses Vitest globals
// Note: Vitest must be configured with globals: true in vitest.config.ts
// or these functions must be imported from 'vitest'
export const vitestAdapter: TestAdapter = {
    describe: (name, fn) => describe(name, fn),
    describeOnly: (name, fn) => describe.only(name, fn),
    describeSkip: (name, fn) => describe.skip(name, fn),
    it: (name, fn) => it(name, fn),
    itOnly: (name, fn) => it.only(name, fn),
    itSkip: (name, fn) => it.skip(name, fn),
    itTodo: (name) => it.todo(name),
    // Vitest uses it.fails instead of it.failing
    itFailing: (name, fn) => (it as unknown as { fails: typeof it.failing }).fails(name, fn),
    beforeEach: (fn) => beforeEach(fn),
    expect: expect,
};
