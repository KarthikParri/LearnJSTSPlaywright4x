# 239 Lab Exercises — Revision Notes

These notes follow the numbered exercises found in the repository. They summarize concepts and patterns, not every example.

## 1. JavaScript foundations — 1–18

- **Execution:** JavaScript is interpreted by a JS engine. Browser and Node.js supply different host APIs; browser code may use `prompt()`, while Node.js uses modules such as `readline`, `prompt-sync`, or `fs`.
- **Keywords vs identifiers:** keywords have language meaning and cannot generally be names; identifiers are names chosen for variables/functions/classes.
- **Identifiers:** descriptive names help; choose a consistent convention and avoid reserved words.
- **Literals:** fixed source values such as strings, numbers, booleans, `null`, and `undefined`.
- **Numbers:** JavaScript generally uses a numeric type for integers and decimals. `NaN` means “not a number”; `Infinity` represents an overflowed numeric magnitude.
- **Quotes:** `'...'`, `"..."`, and `` `...` `` all create strings. Template literals support `${expression}` and multiline text.
- **Common data distinction:** `null` is an assigned “no object/value” choice; `undefined` means no value has been assigned or a property/function result does not provide one.
- **Useful check:** `typeof` describes a value's runtime type; it can be useful for debugging but is not a substitute for validation.

## 2. Operators — 19–44

- **Assignment:** `=` assigns; shorthand operators combine assignment and operation, such as `+=`, `-=`, `*=`, and `/=`.
- **Arithmetic:** `+ - * / % **` cover arithmetic; `%` is remainder, `**` is exponentiation.
- **Comparison:** `==` permits coercion, while `===` compares both value and type. Prefer `===`/`!==`.
- **Logical:** `&&`, `||`, and `!`. Short-circuiting means the unneeded right side may not execute.
- **Strings:** `+` concatenates and may trigger coercion; template literals are clearer for formatting.
- **Ternary:** `condition ? whenTrue : whenFalse` is an expression and is useful for choosing a value.
- **Nested ternaries:** readable only in small cases; nested `if/else` is safer for complex branching.
- **Increment/decrement:**
  - `++a`/`--a` changes first, then returns the new value.
  - `a++`/`a--` returns first, then changes the value.
- **Memory cue:** **Pre = change then return; post = return then change.**
- **Nullish coalescing:** `a ?? fallback` chooses the fallback only for `null` or `undefined`, unlike `||`, which also replaces other falsy values.

## 3. Conditions and input — 45–61

- **`if/else`:** use the first matching branch; later branches only run when earlier conditions fail.
- **Nested conditions:** useful for dependent rules, but extract named functions or boolean helpers when nesting becomes deep.
- **`switch`:** compare a value against `case` labels. A matching case runs; `break` stops fall-through. Group cases for shared behavior.
- **Practical pattern:** convert HTTP/API status code ranges or known action values into named `switch` branches.
- **User input:** browser JavaScript uses `prompt()`; Node.js may use `readline`, `prompt-sync`, or synchronous stdin via `fs.readFileSync(0, 'utf8')`.
- **Validation:** convert input before numeric work, for example `Number(prompt(...))`, and verify invalid values with checks such as `Number.isNaN`.

## 4. Loops — 62–77

- **`for`:** best when the start, condition, and update are known: `for (let i = 0; i < n; i++)`.
- **`while`:** repeat while a condition remains true; ensure the loop can update the condition.
- **`do...while`:** executes once before checking the condition. Use when one execution is required.
- **`break`:** exits the loop immediately. `continue` skips the rest of the current iteration.
- **Nested loops:** inner loops complete before the outer loop advances; this is common in grids and pattern exercises.
- **Interview cue:** a loop is zero iterations if its initial `for`/`while` condition is false. An omitted `for` condition means it continues indefinitely unless stopped with `break` or `return`.

## 5. Arrays — 78–100

- **Array:** an ordered collection, usually written with `[]`. Elements are zero-indexed.
- **Read/update:** `array[index]`, including negative/outer bounds that do not exist.
- **Add/remove:** `push`/`pop` operate at the end; `unshift`/`shift` operate at the start; `splice` adds/removes in place.
- **Search:** `includes` tests membership, `indexOf` returns a position, `find` returns an element, and `findIndex` returns its index.
- **Iteration:** `for...of` visits values; `forEach` performs an action; `map/filter/reduce` express value transformation, selection, and aggregation.
- **Functional memory cue:** `map` returns the same length; `filter` returns fewer or equal items; `reduce` returns one accumulated result.
- **Copy/slice/concat:** `slice` and spread syntax make shallow copies; `concat` combines arrays. Avoid assuming a copy is deep.
- **Destructuring:** `const [first, second] = array` extracts positions. Swapping can use a temporary variable or destructuring.
- **Sorting caveat:** lexicographic string sorting differs from numeric sorting. Supply a comparator: `(a, b) => a - b` for ascending numbers.

## 6. Functions — 101–116

- **Declaration:** `function name(param) { ... }` is hoisted and callable by name.
- **Function types:** no return + no parameters; parameters + no return; no parameters + return; parameters + return.
- **Expression:** assign a function to a variable: `const fn = function () {}`.
- **Arrow:** `const fn = (x) => x * 2`; omit `()` for one parameter in many cases and use `{}` when a block/explicit `return` is needed.
- **IIFE:** `(function () { ... })()` runs immediately and can isolate scope.
- **Rest/spread:** `...args` collects arguments or array elements into a function parameter; spread can expand an array for individual arguments.
- **Return:** `return value` sends a result back. A function with no `return`/unreachable value result is `undefined`.
- **Memory cue:** a return **replaces the call expression** with a value.

## 7. Scope, declarations, and closure — 117–128

- **`var`:** function-scoped and hoisted, initialized as `undefined`.
- **`let`:** block-scoped; can be reassigned.
- **`const`:** block-scoped; binding cannot be reassigned. Object/array contents can still mutate.
- **TDZ:** the area from scope entry until `let`/`const` declaration execution. Reading it early throws `ReferenceError`; `typeof` can also throw for an in-TDZ binding.
- **Hoisting:** declarations are registered before execution. Function declarations are usable earlier; `var` is `undefined` earlier. `let`/`const` remain in the TDZ.
- **Closure:** an inner function retains access to bindings from the scope where it was created, even after the outer function returns.
- **Practical pattern:** closure is useful for private counters/configuration or factory functions.

## 8. Strings and objects — 129–139

- **String properties:** length and character access are available; `charAt` returns a character, while indexing is another access style.
- **Transform:** `trim`, `toUpperCase`, `toLowerCase`, `substring`/`slice`, and `split` are common.
- **Search:** `includes`, `startsWith`, `endsWith`, `indexOf`, and `lastIndexOf`.
- **Object:** `{ key: value }`; dot and bracket notation read properties. Bracket notation supports dynamic keys.
- **Object copy:** spread creates a new object but only copies top-level references.
- **Call-by-reference vs value:** JavaScript passes primitives by value and passes object references as values. Reassigning a parameter does not rebind the caller; mutating the shared object does affect it.
- **Shallow copy:** nested objects/arrays remain shared.
- **Deep copy:** `structuredClone(value)` creates independent nested data for supported values.

## 9. Multidimensional arrays and callbacks — 140–154

- **2D array:** an array of rows: `matrix[row][column]`.
- **Patterns:** nested loops and carefully chosen loop bounds create triangles, grids, and pyramids.
- **Callback:** a function passed to another function and invoked later or after work completes.
- **Sync callback:** runs directly as part of the current call flow.
- **Async callback:** runs after an event, timer, I/O, or other external completion.
- **Callback errors:** Node-style callbacks often receive `(error, value)`. Check error first and stop with `return`.
- **Callback hell:** deeply nested callbacks are harder to read and return to. Use named functions or, preferably, Promises/`async`/`await`.
- **Callback return:** callbacks return control to the caller of the callback, not automatically to the original async operation.

## 10. Promises — 155–161

- **Promise:** represents work that will settle to fulfillment or rejection.
- **States:** pending → fulfilled or pending → rejected. Settled once; later state changes are ignored.
- **Creation:** `new Promise((resolve, reject) => {})`.
- **Chains:** `then(success).catch(error).finally(cleanup)`.
- **Combinators:**
  - `Promise.all`: waits for all; rejects immediately on the first rejection.
  - `Promise.allSettled`: reports every outcome.
  - `Promise.race`: settles with the first promise's fulfillment or rejection.
- **Parallelism memory cue:** **all = every result, race = first settlement, allSettled = every outcome.**

## 11. Async/await and Playwright examples — 162–171

- **`async`:** makes a function return a Promise.
- **`await`:** pauses that async function until a Promise settles, then resumes with the value or throws the rejection.
- **Try/catch:** wrap awaited operations for local error handling.
- **Sequential:** `await` calls one after another—slower but with an intentional order.
- **Parallel:** start independent operations first, then `await Promise.all(...)`.
- **Microtask cue:** synchronous code runs before Promise continuation; `await` also resumes later in the microtask queue.
- **Playwright pattern:** `test('name', async ({ page }) => { await page.goto(...); await expect(locator).toBeVisible(); })`.
- **Prefer locators:** `getByRole`, `getByText`, and `getByLabel` are clearer and less fragile than ad hoc CSS/XPath.

## 12. Modules — 172–174

- **Named exports:** `export const BASE_URL = ...` and `export function format...()`.
- **Import:** `import { BASE_URL, formatTestName } from './utils.js'`.
- **Default export:** one primary export per module, imported without braces.
- **Aliases:** `import { formatTestName as format }`.
- **ESM requirement:** use module-compatible Node/package configuration or a TypeScript/Playwright environment.
- **Design cue:** shared constants/utilities in modules; keep page objects and test-specific behavior separated.

## 13. Classes and constructors — 175–187

- **Object-oriented model:** a class defines shape and behavior; `new Class(...)` creates an object.
- **CAB memory cue:** **Class = Attributes + Behavior**.
- **Constructor:** runs once per object creation and initializes instance fields.
- **Reference:** an object reference variable names the same object instance.
- **Methods:** call instance behavior with `object.method()`; method bodies use `this` for the current object.
- **Static:** `static` members belong to the class, not each instance. Access as `Class.member`.
- **Chaining:** methods may `return this` so calls such as `counter.increment().increment()` work.
- **Playwright/API examples:** constructor-injected page/config/base URL is a practical pattern for reusable tests.

## 14. Encapsulation and private state — 188–194

- **Encapsulation:** group data and behavior and control access through intentional methods.
- **JavaScript private fields:** `#field` is private to the class; no `p.#field` access from outside.
- **Getters/setters:** expose validation or computed values while hiding representation.
- **Static private count:** combine `static #count` with static methods for class-wide state.
- **Design cue:** private fields protect invariants; public methods define the valid operations.

## 15. Inheritance — 195–207

- **Inheritance:** `class Child extends Parent` reuses and/or specializes parent behavior.
- **`super`:** call the parent constructor or parent methods.
- **Single inheritance:** one child, one direct parent.
- **Multilevel:** A → B → C; features flow through each level.
- **Multiple inheritance:** JavaScript does not provide native multiple `extends`. Exercise 204 shows that it is unsupported conceptually; a mixin pattern combines behavior from several sources.
- **Mixin:** object/class composition or helper functions copy or reuse capabilities from independent modules.
- **Hierarchical:** multiple child classes share one parent.
- **Hybrid:** combinations of the above patterns, commonly implemented with composition/mixins rather than native multiple inheritance.
- **No exercise 206 is present.** Exercise 205 has separate hierarchical and mixin files, with the hierarchy file missing an exercise body beyond empty classes.

## 16. Polymorphism — 208–209

- **Polymorphism:** the same operation name can behave differently for different types/contexts.
- **Compile-time overloading:** JavaScript does not provide true Java/C#-style overload resolution. Later same-name methods replace earlier definitions; parameter-count simulation occurs at runtime.
- **Runtime override:** a child redefines a parent method. The child implementation is selected for the child object.
- **Override memory cue:** same method name/signature intent, child-specific implementation.

## 17. Interview review — 210–212

- **Bug object:** constructor initializes title/severity fields.
- **Inheritance chain:** A → B → C; instantiation exercises constructor and method lookup.
- **Chaining:** return `this` from instance methods to permit fluent calls.
- These examples reinforce constructor, inheritance, chaining, and object state rather than add new concepts.

## 18. TypeScript basics — 213–218

- **TypeScript:** JavaScript plus static annotations; annotations describe code but are checked before runtime.
- **Primitive types:** `string`, `number`, `boolean`, `null`, `undefined`.
- **Arrays:** `number[]` or `Array<number>`.
- **`any`:** disables useful checking; avoid unless migration or truly dynamic input requires it.
- **`unknown`:** accepts unknown values but requires narrowing before use, making it safer than `any`.
- **Functions:** annotate parameters and return values: `(x: number): number => x * 2`.
- **Objects:** inline shapes such `{ name: string; age: number }`.
- **`void`:** function performs work without a useful return.
- **`never`:** function does not return normally, because it throws or loops indefinitely.
- **Pattern:** enable inputs and outputs to document test, API, and page-object contracts.

## 19. Interfaces and enums — 219–232

- **Interface:** a shape/type contract for an object or function.
- **Object interface:** properties define required field names/types.
- **Optional property:** `?`, for fields that may be absent.
- **Readonly:** `readonly field` prevents reassignment after initialization.
- **Interface extension:** `interface LoginPage extends BasePage {}` composes contracts.
- **Function interface:** an interface may describe a callable signature.
- **Class implementation:** `class TestCase implements Executable {}` promises the interface members.
- **Interface vs class:** an interface is compile-time structural typing; a class also creates runtime instances and implementation.
- **Enum:** named values for a closed set, often strings for stable API/UI data.
- **Use enums:** status, environment, severity, browser, and HTTP method choices.
- **Practical pattern:** type API response bodies, test hooks/configuration, and Playwright actions with interfaces/enums.

## 20. Generics — 233–235

- **Generic:** a type parameter that preserves relationships between inputs and outputs without fixing one concrete type.
- **Syntax:** `<T>` in functions/classes.
- **Generic function:** `function getFirst<T>(items: T[]): T`.
- **Generic class:** `class Storage<T> { private items: T[] = [] }`.
- **Type inference:** call `wrapResponse(200, "admin")` and TypeScript can infer `T`, or call `wrapResponse<string>(...)` explicitly.
- **API pattern:** response wrapper `{ statusCode: number; data: T }` works for string, boolean, object, or other payload types.

## 21. Visibility and readonly configuration — 236–238

- **Public:** accessible everywhere.
- **Private:** accessible only inside the declaring class.
- **Protected:** accessible inside the declaring class and derived classes, but not by ordinary external callers.
- **Page-object pattern:** protected shared base URL/navigation in `BasePage`; public derived-page methods in `LoginPage`.
- **Readonly:** a property can be assigned only during construction/initialization and not changed afterward.
- **Config pattern:** private readonly API keys/URLs/timeouts prevent accidental mutation.

## 22. Abstract classes — 239

- **Abstract class:** a partially implemented base class using `abstract class`.
- **Cannot instantiate:** it defines a contract/base behavior but is meant to be extended.
- **Abstract methods:** `abstract setup(): void` declare required methods with no implementation.
- **Concrete members:** protected fields/constructors and normal methods can contain shared implementation.
- **Subclass:** `class UITest extends BaseTest` must implement all abstract methods.
- **Test pattern:** base setup/execute/teardown lifecycle plus subclass-specific UI/API behavior.
- **Memory cue:** **interface = contract shape; abstract class = shared implementation + required methods.**

## Quick revision map

| Need | Remember |
|---|---|
| `==` vs `===` | `==` coerces; `===` does not |
| `&&` vs `\|\|` | truthy/falsy control and short-circuiting |
| `??` vs `\|\|` | nullish only vs all falsy values |
| increment | pre changes before return; post returns before change |
| array method | map transform; filter select; reduce aggregate |
| copy | spread shallow; `structuredClone` deep |
| scope | `var` function; `let`/`const` block |
| hoisting | declarations exist early; TDZ bindings are not readable |
| closure | inner function remembers outer bindings |
| callback | continuation passed as a function |
| Promise | pending → fulfilled/rejected |
| async/await | sequential unless independent work starts/combines |
| class | class shape; `new` instance; `constructor` initialization |
| encapsulation | hide state, expose validated behavior |
| inheritance | `extends` and `super` |
| polymorphism | same operation, context-specific implementation |
| interface | structural compile-time shape |
| enum | named closed set |
| generic | reusable type-safe structure |
| abstract class | shared implementation plus required overrides |

## Sources and coverage

Covered the repository's numbered exercise sequence **1–239** across the chapter directories, including:

- Chapters 1–23: JavaScript basics, control flow, arrays, functions, scope, strings, objects, callbacks, Promises, async/await, and modules.
- Chapter 24 `24_Playwright`: Playwright configuration and test example files; these are not numbered exercises.
- Chapters 25–29: constructors/classes, encapsulation, inheritance, polymorphism, and interview exercises.
- Chapters 30–35: TypeScript basics, interfaces, enums, generics, visibility/readonly, and abstract classes.

**Gaps/validation:**

- No content exists for numbered exercise **206**.
- Exercise 205 is represented twice: a mixin example and a hierarchical-inheritance example.
- Exercise 232 is present under `232.API.ts`.
- Exercises 152 and 181 use extensionless filenames (`152_Real_QA_Examplejs` and `181_Public_Privatejs`) and were inspected.
- The Prompt Engineering chapter (`00_Chapter_Prompt_Eng`) contains numbered files 00–04 but is not part of the JavaScript/TypeScript lab sequence; it was not folded into the technical study guide.
