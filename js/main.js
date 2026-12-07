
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











// Language translations
const translations = {

    en: {
        title: "Mortgage Calculator",
        clear: "Clear All",
        amount: "Mortgage Amount",
        term: "Mortgage Term",
        rate: "Interest Rate",
        years: "years",
        type: "Mortgage Type",
        repayment: "Repayment",
        interest: "Interest Only",
        calculate: "Calculate Repayments",

        emptyTitle: "Results Shown Here",
        emptyDescription: 'Complete the form and click "Calculate Repayments" to see what your monthly repayments would be.',

        resultsTitle: "Your results",
        resultsDescription: 'Your results are shown below based on the information you provided. To adjust the results, edit the form and click "Calculate repayments" again.',

        monthly: "Your monthly repayments",
        total: "Total you'll repay over the term",

        required: "This field is required",
        invalidAmount: "Enter a valid amount without leading zeros",
        maxAmount: "Maximum amount is £1,000,000",
        invalidTerm: "Enter a valid number without leading zeros",
        maxTerm: "Maximum term is 20 years",
        invalidRate: "Enter a valid interest rate",
        invalidType: "Please select a mortgage type"
    },

    fa: {
        title: "محاسبه‌گر وام مسکن",
        clear: "پاک کردن همه",
        amount: "مبلغ وام مسکن",
        term: "مدت بازپرداخت",
        rate: "نرخ بهره",
        years: "سال",
        type: "نوع وام",
        repayment: "بازپرداخت اصل و سود",
        interest: "فقط پرداخت سود",
        calculate: "محاسبه اقساط",

        emptyTitle: "نتایج اینجا نمایش داده می‌شوند",
        emptyDescription: "اطلاعات را وارد کنید و روی دکمه محاسبه اقساط کلیک کنید تا مبلغ اقساط ماهانه شما نمایش داده شود.",

        resultsTitle: "نتایج محاسبه",
        resultsDescription: "نتایج بر اساس اطلاعات وارد شده در زیر نمایش داده شده‌اند. برای تغییر نتایج، اطلاعات فرم را ویرایش کرده و دوباره روی محاسبه اقساط کلیک کنید.",

        monthly: "مبلغ قسط ماهانه",
        total: "مجموع مبلغ پرداختی در طول دوره",

        required: "پر کردن این فیلد الزامی است",
        invalidAmount: "لطفاً مبلغ معتبری وارد کنید",
        maxAmount: "حداکثر مبلغ وام ۱٬۰۰۰٬۰۰۰ پوند است",
        invalidTerm: "لطفاً مدت معتبر وارد کنید",
        maxTerm: "حداکثر مدت وام ۲۰ سال است",
        invalidRate: "لطفاً نرخ بهره معتبر وارد کنید",
        invalidType: "لطفاً نوع وام را انتخاب کنید"
    }

};






// Current language
let currentLanguage = "en";

// Language button
const languageButton = document.getElementById("language-button");

// Change language function
function changeLanguage() {

    currentLanguage = currentLanguage === "en" ? "fa" : "en";

    // Get translations for selected language
    const language = translations[currentLanguage];

    // Translate HTML elements
    document.querySelectorAll("[data-i18n]").forEach(function(element) {

        const key = element.dataset.i18n;

        element.textContent = language[key];

    });

    // Change page direction
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "fa" ? "rtl" : "ltr";

    // Mirror the calculator
    document.querySelector(".card").classList.toggle(
        "rtl",
        currentLanguage === "fa"
    );

    // Change button text
    languageButton.textContent =
        currentLanguage === "en" ? "فارسی" : "English";
}

// Listen for button click
languageButton.addEventListener("click", changeLanguage);