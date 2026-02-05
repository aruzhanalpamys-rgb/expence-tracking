const subjectInput = document.querySelector(".subjectInput");
const employeeInput = document.querySelector(".employeeInput");
const teamInput = document.querySelector(".teamInput");
const amountInput = document.querySelector(".amountInput");
const addBtn = document.querySelector(".btnn");

const expensesContainer = document.querySelector(".cardrecent-expenses .line");
const totalDisplay = document.getElementById("total-amount");

let totalSum = 0;

addBtn.addEventListener("click", () => {
  const subject = subjectInput.value;
  const employee = employeeInput.value;
  const team = teamInput.value;
  const amount = Number(amountInput.value);

  if (!subject || !employee || !team || !amount) return;

  const row = document.createElement("div");
  row.classList.add("line1");
  row.style.display = "flex";
  row.style.justifyContent = "space-between";
  row.innerHTML = `
    <p>${subject}</p>
    <p>${employee}</p>
    <p>${team}</p>
    <p>$${amount}</p>
    <button class="deleteBtn">Delete</button>
  `;

  expensesContainer.appendChild(row);

  totalSum += amount;
  totalDisplay.textContent = totalSum;

  subjectInput.value = "";
  employeeInput.value = "";
  teamInput.value = "";
  amountInput.value = "";

  row.querySelector(".deleteBtn").addEventListener("click", () => {
    expensesContainer.removeChild(row);
    totalSum -= amount;
    totalDisplay.textContent = totalSum;
  });
});
