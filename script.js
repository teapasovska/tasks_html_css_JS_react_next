const submitExpense = document.getElementById("submitExpense");
const descInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const selectInput = document.getElementById("category");
const tableOfExpense = document.getElementById("expensesList");

let arrOfExpenses = [];
let editId = null;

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
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "btn btn-danger btn-sm";

    deleteBtn.addEventListener("click", () => {
      const confirmed = confirm(
        "Are you sure you want to delete this expense?"
      );
      if (confirmed) {
        arrOfExpenses = arrOfExpenses.filter((item) => item.id !== expense.id);
        saveToLocalStorage();
        renderExpenses(arrOfExpenses);
      }
    });

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "btn btn-info btn-sm";

    editBtn.addEventListener("click", () => {
      descInput.value = expense.desc;
      amountInput.value = expense.amount;
      dateInput.value = expense.date;
      selectInput.value = expense.category;
      editId = expense.id;
    });

    tdActions.appendChild(editBtn);

    tdActions.appendChild(deleteBtn);

    tr.append(tdDesc, tdAmount, tdDate, tdCategory, tdActions);
    tableOfExpense.appendChild(tr);
  });
}

function saveToLocalStorage() {
  localStorage.setItem("expenses", JSON.stringify(arrOfExpenses));
}

function addExpense() {
  const desc = descInput.value.trim();
  const amount = amountInput.value.trim();
  const date = dateInput.value;
  const category = selectInput.value;

  if (desc && amount && date && category) {
    if (editId) {
      const expense = arrOfExpenses.find((item) => item.id === editId);
      expense.desc = desc;
      expense.amount = amount;
      expense.date = date;
      expense.category = category;
      editId = null;
    } else {
      const newExpense = new Expense(desc, amount, date, category);
      arrOfExpenses.push(newExpense);
    }
    saveToLocalStorage();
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

function sortExpenses(field, direction) {
  const sortedExpenses = [...arrOfExpenses];

  sortedExpenses.sort(function (a, b) {
    if (direction === "asc") {
      return a[field] - b[field];
    } else {
      return b[field] - a[field];
    }
  });

  renderExpenses(sortedExpenses);
}

window.addEventListener("load", () => {
  const savedExpenses = localStorage.getItem("expenses");

  if (savedExpenses) {
    arrOfExpenses = JSON.parse(savedExpenses);
    renderExpenses(arrOfExpenses);
  }
});
