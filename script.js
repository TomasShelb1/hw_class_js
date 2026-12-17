//1
class Person {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  set fullName(value) {
    const parts = value.trim().split(/\s+/);

    if (parts.length !== 2) {
      throw new Error("Full name must contain first name and last name");
    }

    this.firstName = parts[0];
    this.lastName = parts[1];
  }
}

const person = new Person("John", "Doe");
console.log(person.fullName);
person.fullName = "John Smith";
console.log(person.firstName);
console.log(person.lastName);
console.log(person.fullName);

//2
class BankAccount {
  #balance = 0;

  constructor(initialBalance = 0) {
    if (initialBalance < 0) {
      throw new Error("Initial balance cannot be negative");
    }

    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount <= 0) {
      throw new Error("Deposit amount must be positive");
    }

    this.#balance += amount;

    return this.#balance;
  }

  withdraw(amount) {
    if (amount <= 0) {
      throw new Error("Withdrawal amount must be positive");
    }

    if (amount > this.#balance) {
      throw new Error("Insufficient funds");
    }

    this.#balance -= amount;

    return this.#balance;
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount(1000);
console.log(account.getBalance());

account.deposit(500);
console.log(account.getBalance());

account.withdraw(300);
console.log(account.getBalance());

try {
  account.withdraw(2000);
} catch (error) {
  console.log(error.message);
}

console.log(account.balance);

//3
class User {
  static count = 0;

  constructor(name, email) {
    User.count++;

    this.id = User.count;

    this.name = name;
    this.email = email;
  }

  getInfo() {
    return `ID: ${this.id}, Name: ${this.name}, Email: ${this.email}`;
  }
}

const user1 = new User("John", "john@example.com");
const user2 = new User("Alice", "alice@example.com");
const user3 = new User("Bob", "bob@example.com");

console.log(user1.getInfo());
console.log(user2.getInfo());
console.log(user3.getInfo());

console.log(User.count);

console.log(user1.id);
console.log(user2.id);
console.log(user3.id);


//Additional 1
class Complex {
  constructor(real, imaginary) {
    this.real = real;
    this.imaginary = imaginary;
  }

  add(other) {
    return new Complex(this.real + other.real, this.imaginary + other.imaginary);
  }

  subtract(other) {
    return new Complex(this.real - other.real, this.imaginary - other.imaginary);
  }

  multiply(other) {
    const realPart = this.real * other.real - this.imaginary * other.imaginary;
    const imaginaryPart = this.real * other.imaginary + this.imaginary * other.real;
    return new Complex(realPart, imaginaryPart);
  }

  toString() {
    if (this.imaginary >= 0) {
      return `${this.real} + ${this.imaginary}i`;
    }
    return `${this.real} - ${Math.abs(this.imaginary)}i`;
  }
}

const c1 = new Complex(3, 2);
const c2 = new Complex(1, 4);

console.log(c1.add(c2).toString());
console.log(c1.subtract(c2).toString());
console.log(c1.multiply(c2).toString());
console.log(c1.toString());

//Additional 2
class Vehicle {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }

  getInfo() {
    return `Brand: ${this.brand}, Year: ${this.year}`;
  }
}

class Car extends Vehicle {
  constructor(brand, year, model) {
    super(brand, year);
    this.model = model;
  }

  getInfo() {
    return `${super.getInfo()}, Model: ${this.model}`;
  }
}

class ElectricCar extends Car {
  constructor(brand, year, model, batteryCapacity) {
    super(brand, year, model);
    this.batteryCapacity = batteryCapacity;
  }

  getInfo() {
    return `${super.getInfo()}, Battery: ${this.batteryCapacity} kWh`;
  }
}

const vehicle = new Vehicle("Generic", 2020);
const car = new Car("Toyota", 2022, "Camry");
const electricCar = new ElectricCar("Tesla", 2024, "Model 3", 75);

console.log(vehicle.getInfo());
console.log(car.getInfo());
console.log(electricCar.getInfo());

//Additional 3
class Shape {
  constructor() {
    if (new.target === Shape) {
      throw new Error("Cannot instantiate abstract class Shape directly");
    }
  }

  getArea() {
    throw new Error("Method getArea() must be implemented in subclass");
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  getArea() {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }

  getArea() {
    return 0.5 * this.base * this.height;
  }
}

const circle = new Circle(5);
const rectangle = new Rectangle(4, 6);
const triangle = new Triangle(3, 8);

console.log(circle.getArea());
console.log(rectangle.getArea());
console.log(triangle.getArea());