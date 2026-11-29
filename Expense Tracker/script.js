const balanceEl = document.getElementById("balance");
const moneyPlusEl = document.getElementById("money-plus");
const moneyMinusEl = document.getElementById("money-minus");
const listEl = document.getElementById("list");
const formEl = document.getElementById("transactionForm");
const textInput = document.getElementById("text");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const filterCategory = document.getElementById("filterCategory");

const STORAGE_KEY = "mathi_expense_tracker_v1";

// Load saved transactions from localStorage or seed initial demo data
let transactions = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  { id: 1, text: "Internship Stipend", amount: 15000, category: "Stipend" },
  { id: 2, text: "Chennai Metro Pass", amount: -800, category: "Transport" },
  { id: 3, text: "Hostel Mess & Snacks", amount: -2450, category: "Food" }
];

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function formatINR(num) {
  return `₹${Math.abs(num).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function updateSummary() {
  const amounts = transactions.map((t) => t.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0);
  const income = amounts.filter((item) => item > 0).reduce((acc, item) => acc + item, 0);
  const expense = amounts.filter((item) => item < 0).reduce((acc, item) => acc + item, 0);

  balanceEl.textContent = `${total < 0 ? "-" : ""}${formatINR(total)}`;
  moneyPlusEl.textContent = `+${formatINR(income)}`; moneyMinusEl.textContent = `-${formatINR(expense)}`;
}

function renderTransactions() {
  const selectedCategory = filterCategory.value;
  listEl.innerHTML = "";

  const filtered =
    selectedCategory === "All"
      ? transactions
      : transactions.filter((t) => t.category === selectedCategory);

  if (filtered.length === 0) {
    listEl.innerHTML = `<li class="py-4 text-center text-sm text-slate-400">No transactions found.</li>`;
    return;
  }

  filtered.forEach((transaction) => {
    const isIncome = transaction.amount > 0;
    const item = document.createElement("li");
    item.className = `flex items-center justify-between py-3 px-2.5 my-1 rounded-r-lg border-l-4 ${
      isIncome ? "border-emerald-500 bg-emerald-50/30" : "border-rose-500 bg-rose-50/30"
    }`;

    item.innerHTML = `
      <div>
        <strong class="text-sm font-semibold text-slate-800">${transaction.text}</strong>
        <span class="block text-xs text-slate-500">${transaction.category}</span>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-sm font-bold ${isIncome ? "text-emerald-600" : "text-rose-600"}">
          ${isIncome ? "+" : "-"}${formatINR(transaction.amount)}
        </span>
        <button
          class="delete-btn text-slate-400 hover:text-rose-600 font-bold text-base px-1 cursor-pointer transition"
          data-id="${transaction.id}"
          title="Delete"
        >
          ×
        </button>
      </div>
    `;
    listEl.appendChild(item);
  });
}

function init() {
  renderTransactions();
  updateSummary();
}

// Add new transaction
formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = textInput.value.trim();
  const rawAmount = parseFloat(amountInput.value);

  if (!text || isNaN(rawAmount) || rawAmount <= 0) return;

  const signedAmount = typeInput.value === "expense" ? -Math.abs(rawAmount) : Math.abs(rawAmount);

  const newTransaction = {
    id: Date.now(),
    text,
    amount: signedAmount,
    category: categoryInput.value
  };

  transactions.unshift(newTransaction);
  saveTransactions();
  init();
  formEl.reset();
});

// Delete transaction via event delegation
listEl.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const id = Number(e.target.dataset.id);
    transactions = transactions.filter((t) => t.id !== id);
    saveTransactions();
    init();
  }
});

filterCategory.addEventListener("change", renderTransactions);

init();