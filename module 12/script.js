// 1. Base Vehicle class and Car subclass using inheritance & super()
class Vehicle {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }

  getInfo() {
    return `${this.year} ${this.brand}`;
  }
}

class Car extends Vehicle {
  constructor(brand, year, model, fuelType) {
    super(brand, year);
    this.model = model;
    this.fuelType = fuelType;
  }

  getInfo() {
    return `${super.getInfo()} ${this.model} (${this.fuelType})`;
  }
}

const myCar = new Car("Hyundai", 2025, "Creta", "Electric");
console.log("Vehicle Info:", myCar.getInfo());

// 2. BankAccount class with private #balance field
class BankAccount {
  #balance;

  constructor(owner, initialBalance = 0) {
    this.owner = owner;
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount <= 0) return console.log("Deposit must be positive.");
    this.#balance += amount;
    console.log(`Deposited ₹${amount}. New Balance: ₹${this.#balance}`);
  }

  withdraw(amount) {
    if (amount > this.#balance) return console.log("Insufficient balance.");
    this.#balance -= amount;
    console.log(`Withdrew ₹${amount}. Remaining Balance: ₹${this.#balance}`);
  }

  getBalance() {
    return `₹${this.#balance}`;
  }
}

const account = new BankAccount("Mathivana M A", 5000);
account.deposit(1500);
account.withdraw(2000);
console.log("Current Balance:", account.getBalance());

// 3. Library class managing a collection of Book objects
class Book {
  constructor(title, author) {
    this.title = title;
    this.author = author;
    this.isAvailable = true;
  }
}

class Library {
  constructor(name) {
    this.name = name;
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
  }

  listBooks() {
    console.log(`\n--- ${this.name} Catalog ---`);
    this.books.forEach((b, idx) => {
      console.log(`${idx + 1}. "${b.title}" by ${b.author} [${b.isAvailable ? "Available" : "Borrowed"}]`);
    });
  }
}

const collegeLibrary = new Library("Sri Sairam Engineering College Library");
collegeLibrary.addBook(new Book("Clean Code", "Robert C. Martin"));
collegeLibrary.addBook(new Book("Eloquent JavaScript", "Marijn Haverbeke"));
collegeLibrary.addBook(new Book("Atomic Habits", "James Clear"));
collegeLibrary.listBooks();