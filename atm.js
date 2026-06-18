var correctPin = "1234";
var balance = 500;
var isLoggedIn = false;

function login(enteredPin) {
    if (enteredPin === correctPin) {
        isLoggedIn = true;
        console.log("PIN correct. Access granted.");
    } else {
        console.log("Incorrect PIN. Try again.");
    }
}

function checkBalance() {
    if (isLoggedIn === false) {
        console.log("Please log in first.");
        return;
    }
    console.log("Your balance is: " + balance);
}

function deposit(amount) {
    if (isLoggedIn === false) {
        console.log("Please log in first.");
        return;
    }
    if (amount > 0) {
        balance = balance + amount;
        console.log("Deposited: " + amount);
        console.log("New Balance: " + balance);
    } else {
        console.log("Invalid amount.");
    }
}

function withdraw(amount) {
    if (isLoggedIn === false) {
        console.log("Please log in first.");
        return;
    }
    if (amount > balance) {
        console.log("Insufficient funds. You only have: " + balance);
    } else if (amount <= 0) {
        console.log("Invalid amount.");
    } else {
        balance = balance - amount;
        console.log("Withdrew: " + amount);
        console.log("Remaining Balance: " + balance);
    }
}

function logout() {
    isLoggedIn = false;
    console.log("Logged out. Goodbye.");
}

checkBalance(); 
login("1234"); 
checkBalance();
deposit(150);
withdraw(100);
withdraw(1000);
logout();