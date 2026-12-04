
const emptyState = document.querySelector(".empty-state");
const resultsState = document.querySelector(".results-state");

const mortgageAmount = document.getElementById("mortgage-amount");
const mortgageTerm = document.getElementById("mortgage-term");
const interestRate = document.getElementById("interest-rate");

const calculateButton = document.getElementById("calculate-button");

const monthlyResult = document.getElementById("monthly-result");
const totalResult = document.getElementById("total-result");

// Error elements
const amountError = document.getElementById("amount-error");
const termError = document.getElementById("term-error");
const rateError = document.getElementById("rate-error");
const typeError = document.getElementById("type-error");

// Show error
function showError(input, errorElement, message) {
    errorElement.textContent = message;
    input.parentElement.classList.add("invalid");
}

// Clear error
function clearError(input, errorElement) {
    errorElement.textContent = "";
    input.parentElement.classList.remove("invalid");
}


mortgageAmount.addEventListener("input", function() {
    allowNumbersOnly(mortgageAmount);
});

mortgageTerm.addEventListener("input", function() {
    allowWholeNumbers(mortgageTerm);
});

interestRate.addEventListener("input", function() {
    allowDecimal(interestRate);
});

// Validate amount
function validateAmount() {
    const value = mortgageAmount.value.trim();

    if (value === "") {
        showError(mortgageAmount, amountError, "This field is required");
        return false;
    }

    if (!/^[1-9]\d*$/.test(value)) {
        showError(mortgageAmount, amountError, "Enter a valid amount without leading zeros");
        return false;
    }

    if (Number(value) > 1000000) {
        showError(mortgageAmount, amountError, "Maximum amount is £1,000,000");
        return false;
    }

    clearError(mortgageAmount, amountError);
    return true;
}

// Validate term
function validateTerm() {
    const value = mortgageTerm.value.trim();

    if (value === "") {
        showError(mortgageTerm, termError, "This field is required");
        return false;
    }

    if (!/^[1-9]\d*$/.test(value)) {
        showError(mortgageTerm, termError, "Enter a valid number without leading zeros");
        return false;
    }

    if (Number(value) > 20) {
        showError(mortgageTerm, termError, "Maximum term is 20 years");
        return false;
    }

    clearError(mortgageTerm, termError);
    return true;
}

// Validate interest rate
function validateRate() {
    const value = interestRate.value.trim();

    if (value === "") {
        showError(interestRate, rateError, "This field is required");
        return false;
    }

    if (!/^\d+(\.\d+)?$/.test(value)) {
        showError(interestRate, rateError, "Enter a valid interest rate");
        return false;
    }

    clearError(interestRate, rateError);
    return true;
}

// Validate mortgage type
function validateType() {
    const selectedType = document.querySelector(
        'input[name="mortgageType"]:checked'
    );

    if (!selectedType) {
        typeError.textContent = "Please select a mortgage type";
        return false;
    }

    typeError.textContent = "";
    return true;
}

// Calculate button
calculateButton.addEventListener("click", function() {

    const amountValid = validateAmount();
    const termValid = validateTerm();
    const rateValid = validateRate();
    const typeValid = validateType();

    if (!amountValid || !termValid || !rateValid || !typeValid) {
        return;
    }

    const amount = Number(mortgageAmount.value);
    const years = Number(mortgageTerm.value);
    const rate = Number(interestRate.value);

    const mortgageType = document.querySelector(
        'input[name="mortgageType"]:checked'
    ).value;

    const numberOfPayments = years * 12;

    let monthlyPayment;
    let totalRepayment;

    if (mortgageType === "repayment") {

        const monthlyRate = rate / 100 / 12;

        if (monthlyRate === 0) {
            monthlyPayment = amount / numberOfPayments;
        } else {
            const factor = Math.pow(1 + monthlyRate, numberOfPayments);

            monthlyPayment = amount *
                (monthlyRate * factor) / (factor - 1);
        }

        totalRepayment = monthlyPayment * numberOfPayments;

    } else {

        monthlyPayment = amount * (rate / 100 / 12);

        totalRepayment = monthlyPayment * numberOfPayments;

    }

    monthlyResult.textContent = "£" + monthlyPayment.toFixed(2);
    totalResult.textContent = "£" + totalRepayment.toFixed(2);

    emptyState.style.display = "none";
    resultsState.style.display = "block";

});

// Validate again when user changes an input
mortgageAmount.addEventListener("input", validateAmount);
mortgageTerm.addEventListener("input", validateTerm);
interestRate.addEventListener("input", validateRate);

// Clear mortgage type error when selected
document.querySelectorAll('input[name="mortgageType"]').forEach(function(radio) {
    radio.addEventListener("change", validateType);
});














// Clear All button
const clearButton = document.getElementById("clear-button");

clearButton.addEventListener("click", function() {

    // Clear input fields
    mortgageAmount.value = "";
    mortgageTerm.value = "";
    interestRate.value = "";

    // Select Repayment by default
    document.querySelector(
        'input[name="mortgageType"][value="repayment"]'
    ).checked = true;

    // Clear error messages
    amountError.textContent = "";
    termError.textContent = "";
    rateError.textContent = "";
    typeError.textContent = "";

    // Remove red borders
    document.querySelectorAll(".input-box").forEach(function(box) {
        box.classList.remove("invalid");
    });

    // Reset results
    monthlyResult.textContent = "£0.00";
    totalResult.textContent = "£0.00";

    // Show empty state again
    emptyState.style.display = "flex";
    resultsState.style.display = "none";

});






// Allow only whole numbers in mortgage amount
function allowNumbersOnly(input) {
    input.value = input.value.replace(/[^0-9]/g, "");
}

// Allow only whole numbers in mortgage term
function allowWholeNumbers(input) {
    input.value = input.value.replace(/[^0-9]/g, "");
}

