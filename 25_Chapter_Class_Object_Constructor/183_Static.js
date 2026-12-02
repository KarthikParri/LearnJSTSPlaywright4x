class TestCase {
    // A static variable belongs to the class, not to individual TestCase objects.
    // All instances share this counter.
    static nextId = 1;

    constructor(name) {
        // Use the class name to read and update the shared static variable.
        this.id = TestCase.nextId;
        TestCase.nextId++;
        this.name = name;
    }
}

const loginTest = new TestCase("Login");
const checkoutTest = new TestCase("Checkout");

console.log(loginTest.id, loginTest.name);       // 1 Login
console.log(checkoutTest.id, checkoutTest.name); // 2 Checkout
console.log(TestCase.nextId);                    // 3: next available ID