const emptyState = document.querySelector(".empty-state");
const resultsState = document.querySelector(".results-state");
const mortgageAmount = document.getElementById("mortgage-amount");
const mortgageTerm = document.getElementById("mortgage-term");
const interestRate = document.getElementById("interest-rate");
const calculateButton = document.getElementById("calculate-button");
const monthlyResult = document.getElementById("monthly-result");
const totalResult = document.getElementById("total-result");

calculateButton.addEventListener("click", function() {

    const amount = Number(mortgageAmount.value);
    const years = Number(mortgageTerm.value);
    const rate = Number(interestRate.value);

const mortgageType = document.querySelector(
    'input[name="mortgageType"]:checked'
).value;

console.log(mortgageType);

    console.log(amount);
    console.log(years);
    console.log(rate);

  let monthlyPayment;
let totalRepayment;

if (mortgageType === "repayment") {

    const monthlyRate = rate / 100 / 12;
    const numberOfPayments = years * 12;

    monthlyPayment = amount *
        (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    totalRepayment = monthlyPayment * numberOfPayments;

} else {

    monthlyPayment = amount * (rate / 100 / 12);

    totalRepayment = monthlyPayment * years * 12;

}

    monthlyResult.textContent = "£" + monthlyPayment.toFixed(2);

totalResult.textContent = "£" + totalRepayment.toFixed(2);

emptyState.style.display = "none";
resultsState.style.display = "block";
    
});