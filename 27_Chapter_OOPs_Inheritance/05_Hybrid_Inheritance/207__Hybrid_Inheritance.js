
// Hybrid inheritance is not possible **as direct multiple inheritance** in JavaScript because a class cannot extend multiple classes:

// ```js
// class C extends A, B {} // Invalid
// ```

// However, hybrid inheritance **is possible by combining** supported inheritance types, such as:

// - Hierarchical inheritance: `Car` and `Bike` both inherit `Vehicle`
// - Multilevel inheritance: `SportsCar` inherits `Car`, which inherits `Vehicle`

// The example added to [207__Hybrid_Inheritance.js](27_Chapter_27_OOPs_Inheritance/05_Hybrid_Inheritance/207__Hybrid_Inheritance.js) demonstrates this valid combination. True JavaScript multiple inheritance can be approximated using mixins.

// Hybrid inheritance: a combination of hierarchical and multilevel inheritance.
// Vehicle
// ├── Car -> SportsCar
// └── Bike


class Vehicle {
    constructor(name) {
        this.name = name;
    }

    start() {
        console.log(this.name + " started");
    }
}

class Car extends Vehicle {
    constructor(name) {
        super(name);
    }

    drive() {
        console.log(this.name + " is being driven");
    }
}

class SportsCar extends Car {
    turboBoost() {
        console.log(this.name + " is using turbo boost");
    }
}

class Bike extends Vehicle {
    ride() {
        console.log(this.name + " is being ridden");
    }
}

const sportsCar = new SportsCar("Ferrari");
sportsCar.start();
sportsCar.drive();
sportsCar.turboBoost();

const bike = new Bike("Harley Davidson");
bike.start();
bike.ride();