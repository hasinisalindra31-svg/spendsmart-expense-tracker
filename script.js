
// 1. Get HTML elements
const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expensesElement = document.getElementById("expenses");
const transactionList = document.getElementById("transaction-list");

// 2. Load saved transactions
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// 3. Listen for form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const transaction = {
        id: Date.now(),
        description: descriptionInput.value.trim(),
        amount: Number(amountInput.value),
        type: typeInput.value,
        category: categoryInput.value,
        date: dateInput.value
    };

    if (!transaction.description || transaction.amount <= 0 || !transaction.date) {
        alert("Please enter valid transaction details.");
        return;
    }

    transactions.push(transaction);

    saveTransactions();
    displayTransactions();
    updateDashboard();

    form.reset();
});

// 4. Save transactions in browser storage
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// 5. Display transactions
function displayTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML = "<li>No transactions yet.</li>";
        return;
    }

    transactions.forEach(function(transaction) {
        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${transaction.description}</strong>
            - ₹${transaction.amount}
            - ${transaction.type}
            - ${transaction.category}
            - ${transaction.date}
            <button type="button" onclick="deleteTransaction(${transaction.id})">
                Delete
            </button>
        `;

        transactionList.appendChild(li);
    });
}

// 6. Delete a transaction
function deleteTransaction(id) {
    transactions = transactions.filter(function(transaction) {
        return transaction.id !== id;
    });

    saveTransactions();
    displayTransactions();
    updateDashboard();
}

// 7. Calculate dashboard totals
function updateDashboard() {
    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpenses += transaction.amount;
        }
    });

    const balance = totalIncome - totalExpenses;

    balanceElement.textContent = "₹" + balance.toFixed(2);
    incomeElement.textContent = "₹" + totalIncome.toFixed(2);
    expensesElement.textContent = "₹" + totalExpenses.toFixed(2);
}

// 8. Display saved data when website opens
displayTransactions();
updateDashboard();
