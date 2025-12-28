import {Recognizer} from "antlr4ts";
import {ANTLRErrorListener} from "antlr4ts/ANTLRErrorListener";
import {ATNSimulator} from "antlr4ts/atn";
import {TestAdapter} from "./test-adapter";

interface AntlrError {
    msg: string;
    line: number;
    charPositionInLine: number;
}

export class ErrorListener implements ANTLRErrorListener<unknown> {
    private readonly errors: AntlrError[] = [];

    constructor(private readonly adapter: TestAdapter) {}

    public syntaxError<T>(recognizer: Recognizer<T, ATNSimulator>, offendingSymbol: T | undefined, line: number, charPositionInLine: number, msg: string/*, e: RecognitionException | undefined*/): void {
        this.errors.push({
            msg, line, charPositionInLine
        });
    }

    public reportErrors() {
        for (const {msg, line, charPositionInLine} of this.errors) {
            this.adapter.it(`Failed: line ${line}:${charPositionInLine} ${msg}`, () => {
                this.adapter.expect(`line ${line}:${charPositionInLine} ${msg}`).toBe(undefined);
            })
        }
    }
}
