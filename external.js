// ------------------- Part 1: 🔐 Login & Access Control -------------------
let username = prompt("Enter your username (admin or user):");
let password = prompt("Enter your password:");

let role = "";
let securityLevel = "";

// Authentication check
if ((username === "admin" || username === "user") && password === "1234") {
    if (username === "admin") {
        role = "admin";
        securityLevel = "high";
    } else {
        role = "user";
        securityLevel = "low";
    }
} else {
    alert("❌ Invalid credentials! Access denied.");
    throw new Error("Program stopped due to invalid login.");
}

// ------------------- Part 2: ☕ Coffee Shop Order Calculator -------------------
let customerName = prompt("What's your name?");
let age = parseInt(prompt("How old are you?"), 10);
let coffeeType = prompt("Choose your coffee: espresso, latte, or cappuccino").toLowerCase();
let quantity = parseInt(prompt("How many cups would you like?"), 10);

// Prices
let prices = {
    espresso: 2.5,
    latte: 3.5,
    cappuccino: 4.0
};

if (!prices[coffeeType]) {
    alert("❌ Invalid coffee type selected!");
    throw new Error("Program stopped due to invalid coffee choice.");
}

let pricePerCup = prices[coffeeType];
let originalTotal = pricePerCup * quantity;

// Discount
let discount = 0;
if (age < 18 || age > 60) {
    discount = originalTotal * 0.10;
}

let totalAfterDiscount = originalTotal - discount;

// ------------------- Part 3: 🧾 Bill Splitter with Tip -------------------
let peopleCount = parseInt(prompt("How many people are splitting the bill? (1, 2, or 3)"), 10);
let tipPercent = parseInt(prompt("Tip percentage? (0, 5, 10, or 15)"), 10);

if (![1, 2, 3].includes(peopleCount) || ![0, 5, 10, 15].includes(tipPercent)) {
    alert("❌ Invalid number of people or tip percentage.");
    throw new Error("Program stopped due to invalid input.");
}

let tipAmount = totalAfterDiscount * (tipPercent / 100);
let totalWithTip = totalAfterDiscount + tipAmount;
let amountPerPerson = totalWithTip / peopleCount;

// ------------------- Final Output -------------------
alert(
    `Hello ${customerName}!\n` +
    `You ordered ${quantity} ${coffeeType}(s).\n` +
    `Original total: $${originalTotal.toFixed(2)}\n` +
    `Discount: $${discount.toFixed(2)}\n` +
    `Tip: $${tipAmount.toFixed(2)}\n` +
    `Total with Tip: $${totalWithTip.toFixed(2)}\n` +
    `Split between ${peopleCount} people: $${amountPerPerson.toFixed(2)} each`
);
