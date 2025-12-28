# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

pickle-jar is a Gherkin/BDD test framework that runs on top of Jest or Vitest. It parses `.feature` files written in Gherkin syntax and translates them into describe/it blocks, with each step represented as its own describe block (unlike jest-cucumber where only scenarios are represented).

## Commands

```bash
# Run tests
npx jest

# Run tests in watch mode
npx jest --watch

# Run a specific test file or feature
npx jest --testPathPattern="<pattern>"

# Build TypeScript
npx tsc

# Lint
npx eslint .

# Regenerate ANTLR grammar (if .g4 files change)
npx antlr4ts -visitor src/grammar/GherkinLexer.g4 src/grammar/GherkinParser.g4
```

## Architecture

### Core Flow

1. **Test Runner** (`src/test-runner.ts`): Entry point that takes a glob pattern for feature files, step definitions, and a world factory. Parses each feature file using ANTLR and passes to the visitor.

2. **Feature File Visitor** (`src/feature-file-visitor.ts`): AST visitor that traverses parsed Gherkin and generates Jest test structure. Handles Features, Backgrounds, Scenarios, Scenario Outlines, and individual steps.

3. **Gherkin Grammar** (`src/grammar/*.g4`): ANTLR4 grammar files that define the Gherkin syntax. Generated TypeScript files (Lexer, Parser, Visitor) should not be edited directly.

### Key Concepts

- **World**: A typed object passed to all steps for sharing state. Created fresh via `WorldFactory` before each scenario. Receives `FeatureContext` with file path info.

- **Step Definitions**: Array of `{match: RegExp, step: (world, ...args) => void}`. Regex capture groups become step function arguments. Doc strings are passed as the last argument.

- **Step Types**:
  - `Given`/`And Given`/`When`/`And When`: Wrapped in `describe` + `beforeEach` (preparation steps)
  - `Then`/`And`/`But`: Wrapped in `it` (assertion steps)

- **Built-in Tags**:
  - `@skip`: Maps to `describe.skip`/`it.skip`
  - `@only`: Maps to `describe.only`/`it.only`
  - `@todo`: Maps to `it.todo` (Then/And/But steps only)
  - `@fail`: Maps to `it.failing` (Jest) or `it.fails` (Vitest)

- **Test Adapters** (`src/adapters/`): Abstraction layer for test framework support. `jestAdapter` (default) and `vitestAdapter` available. Pass via `options.adapter` to `testRunner()`.
  ```typescript
  // Vitest usage
  import { testRunner, vitestAdapter } from 'pickle-jar';
  testRunner(pattern, steps, worldFactory, tagFilter, { adapter: vitestAdapter });
  ```

### Test Structure

Tests use pickle-jar itself to test pickle-jar:
- `test/runner.ts`: Test entry point invoking `testRunner()`
- `test/features/*.feature`: Gherkin test scenarios
- `test/steps/`: Step definitions organized by keyword (given, when, then, but)
- `test/world.ts`: World type definition
