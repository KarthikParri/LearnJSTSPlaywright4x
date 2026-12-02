// Compile-time polymorphism (method overloading) is not supported in JavaScript.
// JavaScript methods are resolved at runtime, and a later method definition
// replaces an earlier method with the same name.

class Calculator {
    add(...values) {
        return values.reduce((sum, value) => sum + value, 0);
    }
}

const calculator = new Calculator();

// One method handles different argument counts.
// This is runtime behavior, but it can simulate compile-time overloading.
console.log(calculator.add(10));
console.log(calculator.add(10, 20));
console.log(calculator.add(10, 20, 30));