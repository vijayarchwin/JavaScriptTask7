//Task 1 - Student Management System
let students = [
    {
        name: "Naveen",
        id: 101,
        mark: 85
    },
    {
        name: "John",
        id: 102,
        mark: 45
    },
    {
        name: "Arun",
        id: 103,
        mark: 25
    }
];

// 1. Print all students
console.log("All Students:");
for (let student of students) {
    console.log(student);
}

// 2. Print only student names
console.log("\nStudent Names:");
for (let student of students) {
    console.log(student.name);
}

// 3. Find student ID 102
console.log("\nStudent with ID 102:");
for (let student of students) {
    if (student.id === 102) {
        console.log(student);
    }
}

// 4. Print students who passed (mark >= 35)
console.log("\nPassed Students:");
for (let student of students) {
    if (student.mark >= 35) {
        console.log(student);
    }
}

// 5. Count total students
let count = 0;

for (let student of students) {
    count++;
}

console.log("\nTotal Students:", count);

//Task 2 - Employee Salary System

let employees = [
    {
        name: "Naveen",
        salary: 30000
    },
    {
        name: "John",
        salary: 45000
    },
    {
        name: "Arun",
        salary: 60000
    }
];

// Find highest salary
let highest = employees[0];

for (let emp of employees) {
    if (emp.salary > highest.salary) {
        highest = emp;
    }
}

console.log("Highest Salary:");
console.log(highest);

// Find lowest salary
let lowest = employees[0];

for (let emp of employees) {
    if (emp.salary < lowest.salary) {
        lowest = emp;
    }
}

console.log("Lowest Salary:");
console.log(lowest);

// Add ₹5000 bonus
console.log("Employees After Bonus:");

for (let emp of employees) {
    emp.salary = emp.salary + 5000;
    console.log(emp);
}

// Print total salary
let totalSalary = 0;

for (let emp of employees) {
    totalSalary = totalSalary + emp.salary;
}

console.log("Total Salary:", totalSalary);

// Print employees earning above ₹40,000
console.log("Employees Earning Above ₹40,000:");

for (let emp of employees) {
    if (emp.salary > 40000) {
        console.log(emp);
    }
}

//Task 3 - Shopping Cart

let products = [
    {
        name: "Laptop",
        price: 50000
    },
    {
        name: "Mouse",
        price: 500
    },
    {
        name: "Keyboard",
        price: 1500
    }
];

// 1. Print product names
console.log("Product Names:");
for (let product of products) {
    console.log(product.name);
}

// 2. Print total bill
let totalBill = 0;

for (let product of products) {
    totalBill = totalBill + product.price;
}

console.log("Total Bill:", totalBill);

// 3. Search product "Mouse"
console.log("Search Product:");

for (let product of products) {
    if (product.name === "Mouse") {
        console.log(product);
    }
}

// 4. Apply 10% discount
console.log("Products After 10% Discount:");

for (let product of products) {
    product.price = product.price - (product.price * 10 / 100);
    console.log(product);
}

// 5. Print the final bill
let finalBill = 0;

for (let product of products) {
    finalBill = finalBill + product.price;
}

console.log("Final Bill:", finalBill);


//Task 4 - Bank Account

let account = {
    name: "Naveen",
    balance: 50000
};

// Deposit ₹10,000
account.balance += 10000;
console.log("After Deposit: ₹" + account.balance);

// Withdraw ₹5,000
account.balance -= 5000;
console.log("After Withdrawal: ₹" + account.balance);

// Print current balance
console.log("Current Balance: ₹" + account.balance);

// Check if balance is below ₹20,000
if (account.balance < 20000) {
    console.log("Balance is below ₹20,000");
} else {
    console.log("Balance is above ₹20,000");
}

// Print account details
console.log("Account Details:");
console.log("Name:", account.name);
console.log("Balance: ₹" + account.balance);

//Task 5 - Company Login
// Correct credentials
let correctUsername = "admin";
let correctPassword = "12345";

// Get user input
let username = prompt("Enter Username:");
let password = prompt("Enter Password:");

// Check login
if (username === correctUsername && password === correctPassword) {
    console.log("Welcome");
} else {
    console.log("Invalid Username or Password");
}

// Task 6 - Traffic Signal
// Get signal color from user
let signal = prompt("Enter Signal Color (Red, Yellow, Green):");

switch (signal.toLowerCase()) {
    case "red":
        console.log("Stop");
        break;

    case "yellow":
        console.log("Ready");
        break;

    case "green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");
}

// Task 7 - ATM Machine

let balance = 10000;

let choice = prompt(
    "1. Balance\n2. Deposit\n3. Withdraw\n4. Exit"
);

switch (choice) {
    case "1":
        console.log("Balance: ₹" + balance);
        break;

    case "2":
        let deposit = Number(prompt("Enter Deposit Amount"));
        balance = balance + deposit;
        console.log("New Balance: ₹" + balance);
        break;

    case "3":
        let withdraw = Number(prompt("Enter Withdraw Amount"));
        balance = balance - withdraw;
        console.log("New Balance: ₹" + balance);
        break;

    case "4":
        console.log("Thank You");
        break;

    default:
        console.log("Invalid Choice");
}

//Task 8 - Cricket Score

let score = [10, 25, 40, 60, 80, 100];

let highest_ = Math.max(...score);
let lowest_ = Math.min(...score);

let total = 0;

for (let i = 0; i < score.length; i++) {
    total = total + score[i];
}

let average = total / score.length;

console.log("Highest Score:", highest);
console.log("Lowest Score:", lowest);
console.log("Total Score:", total);
console.log("Average Score:", average);

//Task 9 - Movie Ticket Booking
let age = Number(prompt("Enter your age:"));
let ticket = confirm("Do you want to book a movie ticket?");

if (age >= 18 && ticket) {
    console.log("Allow Movie");
} else {
    console.log("Not Allowed");
}


// Task 10 - Hospital Appointment
let token = prompt("Enter Token (1, 2, or 3):");

switch (token) {
    case "1":
        console.log("Doctor A");
        break;

    case "2":
        console.log("Doctor B");
        break;

    case "3":
        console.log("Doctor C");
        break;

    default:
        console.log("Invalid Token");
}

// Task 11 - Array Method Practice
let fruits = ["Apple", "Orange", "Banana"];

console.log("Original:", fruits);

// push()
fruits.push("Mango");
console.log("After push():", fruits);

// pop()
fruits.pop();
console.log("After pop():", fruits);

// shift()
fruits.shift();
console.log("After shift():", fruits);

// unshift()
fruits.unshift("Grapes");
console.log("After unshift():", fruits);

// splice()
fruits.splice(1, 1, "Pineapple");
console.log("After splice():", fruits);

// slice()
let newFruits = fruits.slice(0, 2);
console.log("After slice():", newFruits);
console.log("Original Array:", fruits);

// Task 12 - Higher Order Methods

let employees_ = [
    { name: "A", salary: 20000 },
    { name: "B", salary: 35000 },
    { name: "C", salary: 50000 },
    { name: "D", salary: 70000 }
];

// map() - Increase salary by ₹5,000
let increasedSalary = employees.map(emp => ({
    name: emp.name,
    salary: emp.salary + 5000
}));
console.log("After Salary Increase:", increasedSalary);

// filter() - Salary greater than ₹30,000
let highSalary = employees.filter(emp => emp.salary > 30000);
console.log("Salary > ₹30,000:", highSalary);

// find() - Find salary ₹50,000
let employee = employees.find(emp => emp.salary === 50000);
console.log("Salary ₹50,000:", employee);

// reduce() - Total salary
let total_Salary = employees.reduce((total, emp) => total + emp.salary, 0);
console.log("Total Salary:", total_Salary);

// some() - Any salary more than ₹60,000
let checkSome = employees.some(emp => emp.salary > 60000);
console.log("Salary > ₹60,000:", checkSome);

// every() - Every salary more than ₹15,000
let checkEvery = employees.every(emp => emp.salary > 15000);
console.log("Salary > ₹15,000:", checkEvery);



// Task 13 - String Practice

let company = " Stackly IT ";

// Convert to uppercase
console.log(company.toUpperCase());

// Convert to lowercase
console.log(company.toLowerCase());

// Remove spaces
console.log(company.trim());

// Replace "IT" with "Software"
console.log(company.replace("IT", "Software"));

// Check whether "Stackly" exists
console.log(company.includes("Stackly"));

// Split using space
console.log(company.trim().split(" "));



// Task 14 - Digital Clock
let clock = setInterval(function () {
    let time = new Date();
    console.log(time.toLocaleTimeString());
}, 1000);

setTimeout(function () {
    clearInterval(clock);
    console.log("Clock Stopped");
}, 10000);


// Task 15 - Fake Store API
fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(products => {

    // Print all product titles
    console.log("Product Titles:");
    products.forEach(product => {
        console.log(product.title);
    });

    // Print only prices
    console.log("Prices:");
    products.forEach(product => {
        console.log(product.price);
    });

    // Print products costing more than ₹100
    console.log("Products Above ₹100:");
    products
        .filter(product => product.price > 100)
        .forEach(product => {
            console.log(product.title, "-", product.price);
        });

    // Count total products
    console.log("Total Products:", products.length);

    // Print category names
    console.log("Categories:");
    products.forEach(product => {
        console.log(product.category);
    });

});

//Employee Payroll System
//Concepts to Use
let employees__ = [
    { id: 101, name: "Naveen", salary: 30000 },
    { id: 102, name: "John", salary: 45000 },
    { id: 103, name: "Arun", salary: 60000 },
    { id: 104, name: "Priya", salary: 80000 }
];

// View Employees
function viewEmployees() {
    console.log("Employee List");
    employees__.forEach(emp => {
        console.log(emp);
    });
}

// Search Employee by ID
function searchEmployee(id) {
    let emp = employees__.find(e => e.id == id);

    if (emp) {
        console.log(emp);
    } else {
        console.log("Employee Not Found");
    }
}

// Add Bonus
function addBonus(amount, callback) {
    employees = employees.map(emp => {
        return {
            ...emp,
            salary: emp.salary + amount
        };
    });

    callback();
}

// Highest Salary
function highestSalary() {
    let max = employees__.reduce((a, b) =>
        a.salary > b.salary ? a : b
    );

    console.log("Highest Salary");
    console.log(max);
}

// Lowest Salary
function lowestSalary() {
    let min = employees__.reduce((a, b) =>
        a.salary < b.salary ? a : b
    );

    console.log("Lowest Salary");
    console.log(min);
}

// Total Salary
function total__Salary() {
    let total = employees__.reduce((sum, emp) =>
        sum + emp.salary, 0);

    console.log("Total Salary:", total);
}

// Salary Above 40000
function salaryAbove40000() {
    let result = employees__.filter(emp =>
        emp.salary > 40000
    );

    console.log(result);
}

// Employee Report
function report() {
    employees__.forEach(emp => {
        console.log(`
ID : ${emp.id}
Name : ${emp.name}
Salary : ₹${emp.salary}
-------------------`);
    });
}

// Date & Time
function currentDate() {
    console.log(new Date());
}

// Fetch Employee Data
function fetchEmployees() {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => console.log(data));
}

// Menu
let choice_ = Number(prompt(
`1.View Employees
2.Search Employee
3.Add Bonus
4.Highest Salary
5.Lowest Salary
6.Total Salary
7.Salary Above 40000
8.Employee Report
9.Date & Time
10.Fetch API
11.Exit`
));

switch (choice) {

    case 1:
        viewEmployees();
        break;

    case 2:
        let id = prompt("Enter Employee ID");
        searchEmployee(id);
        break;

    case 3:
        addBonus(5000, function () {
            console.log("Bonus Added");
            viewEmployees();
        });
        break;

    case 4:
        highestSalary();
        break;

    case 5:
        lowestSalary();
        break;

    case 6:
        total__Salary();
        break;

    case 7:
        salaryAbove40000();
        break;

    case 8:
        report();
        break;

    case 9:
        currentDate();
        break;

    case 10:
        fetchEmployees();
        break;

    case 11:
        console.log("Thank You");
        break;

    default:
        console.log("Invalid Choice");
}