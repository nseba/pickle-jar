export interface TestAdapter {
    describe: (name: string, fn: () => void) => void;
    describeOnly: (name: string, fn: () => void) => void;
    describeSkip: (name: string, fn: () => void) => void;
    it: (name: string, fn: () => void) => void;
    itOnly: (name: string, fn: () => void) => void;
    itSkip: (name: string, fn: () => void) => void;
    itTodo: (name: string) => void;
    itFailing: (name: string, fn: () => void) => void;
    beforeEach: (fn: () => void) => void;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect: (actual: any) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        toBe: (expected: any) => void;
        toBeUndefined: () => void;
        not: {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            toBe: (expected: any) => void;
            toBeUndefined: () => void;
        };
    };
}
