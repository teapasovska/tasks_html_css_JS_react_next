const submitExpense = document.getElementById("submitExpense");
const descInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const selectInput = document.getElementById("category");
const tableOfExpense = document.getElementById("expensesList");

let arrOfExpenses = [];

class Expense {
  constructor(desc, amount, date, category) {
    this.desc = desc;
    this.amount = amount;
    this.date = date;
    this.category = category;
    this.id = Date.now();
  }
}

function renderExpenses(expenses) {
  tableOfExpense.innerHTML = "";

  expenses.forEach((expense) => {
    const tr = document.createElement("tr");
    const tdDesc = document.createElement("td");
    tdDesc.textContent = expense.desc;
    const tdAmount = document.createElement("td");
    tdAmount.textContent = `$${expense.amount}`;
    const tdDate = document.createElement("td");
    tdDate.textContent = expense.date;
    const tdCategory = document.createElement("td");
    tdCategory.textContent = expense.category;
    const tdActions = document.createElement("td");
    tdActions.textContent = "-"; //needs to be updated with delete and edit buttons

    tr.append(tdDesc, tdAmount, tdDate, tdCategory, tdActions);
    tableOfExpense.appendChild(tr);
  });
}

function addExpense() {
  const desc = descInput.value.trim();
  const amount = amountInput.value.trim();
  const date = dateInput.value;
  const category = selectInput.value;

  if (desc && amount && date && category) {
    const newExpense = new Expense(desc, amount, date, category);
    arrOfExpenses.push(newExpense);
    renderExpenses(arrOfExpenses);

    descInput.value = "";
    amountInput.value = "";
    dateInput.value = "";
    selectInput.value = "Food";
  } else {
    alert("Please fill in all fields");
  }
}

submitExpense.addEventListener("click", addExpense);
