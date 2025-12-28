import { TestAdapter } from "../test-adapter";

export const jestAdapter: TestAdapter = {
    describe: (name, fn) => describe(name, fn),
    describeOnly: (name, fn) => describe.only(name, fn),
    describeSkip: (name, fn) => describe.skip(name, fn),
    it: (name, fn) => it(name, fn),
    itOnly: (name, fn) => it.only(name, fn),
    itSkip: (name, fn) => it.skip(name, fn),
    itTodo: (name) => it.todo(name),
    itFailing: (name, fn) => it.failing(name, fn),
    beforeEach: (fn) => beforeEach(fn),
    expect: expect,
};
