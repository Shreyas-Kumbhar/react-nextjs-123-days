const account = {
  holder: "Rohan",
  balance: 5000,
  deposit(amount) {
    this.balance = this.balance + amount;
    console.log(this.holder + " balance: ₹" + this.balance);
  },
};
account.deposit(1500);

// Expected Output:
// Rohan balance: ₹6500

// Important concept
// this refers to the object that calls the method.

const number = {
  n1: 1,
  n2: 2,

  add(n3) {
    console.log("Before method call : ", this.n1 + this.n2);

    this.n1 = this.n1 + n3;

    console.log("After method call : ", this.n1 + this.n2);
  },
};

number.add(3);

// Before method call : 3
// After method call : 6
