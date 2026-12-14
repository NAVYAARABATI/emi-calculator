const emiForm = document.getElementById("emi-form");
const errorMessage = document.getElementById("error-message");
const resultsSection = document.getElementById("results");

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

function formatCurrency(amount) {
  return currencyFormatter.format(amount);
}

function calculateEMI(principal, annualRate, tenureYears) {
  const numberOfMonths = tenureYears * 12;
  const monthlyRate = annualRate / 12 / 100;

  // For a zero-interest loan, divide the principal equally across all months.
  if (monthlyRate === 0) {
    return principal / numberOfMonths;
  }

  const rateFactor = Math.pow(1 + monthlyRate, numberOfMonths);

  return (principal * monthlyRate * rateFactor) / (rateFactor - 1);
}

emiForm.addEventListener("submit", function (event) {
  event.preventDefault();

  errorMessage.textContent = "";
  resultsSection.hidden = true;

  const amountInput = document.getElementById("loan-amount").value.trim();
  const rateInput = document.getElementById("interest-rate").value.trim();
  const tenureInput = document.getElementById("loan-tenure").value.trim();

  if (!amountInput || !rateInput || !tenureInput) {
    errorMessage.textContent = "Please fill in all three fields.";
    return;
  }

  const principal = Number(amountInput);
  const annualRate = Number(rateInput);
  const tenureYears = Number(tenureInput);

  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(tenureYears) ||
    principal <= 0 ||
    annualRate < 0 ||
    tenureYears <= 0
  ) {
    errorMessage.textContent =
      "Enter a loan amount and tenure greater than zero, and an interest rate of zero or more.";
    return;
  }

  if (!Number.isInteger(tenureYears)) {
    errorMessage.textContent = "Please enter the tenure in whole years.";
    return;
  }

  const numberOfMonths = tenureYears * 12;
  const monthlyEMI = calculateEMI(principal, annualRate, tenureYears);
  const totalPayment = monthlyEMI * numberOfMonths;
  const totalInterest = totalPayment - principal;

  document.getElementById("monthly-emi").textContent = formatCurrency(monthlyEMI);
  document.getElementById("principal-amount").textContent = formatCurrency(principal);
  document.getElementById("total-interest").textContent = formatCurrency(totalInterest);
  document.getElementById("total-payment").textContent = formatCurrency(totalPayment);

  resultsSection.hidden = false;
});

emiForm.addEventListener("reset", function () {
  errorMessage.textContent = "";
  resultsSection.hidden = true;
});
