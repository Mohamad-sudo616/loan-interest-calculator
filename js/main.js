
// ======================================
// 1. HTML ELEMENTS
// ======================================

const emptyState = document.querySelector(".empty-state");
const resultsState = document.querySelector(".results-state");

const mortgageAmount = document.getElementById("mortgage-amount");
const mortgageTerm = document.getElementById("mortgage-term");
const interestRate = document.getElementById("interest-rate");

const calculateButton = document.getElementById("calculate-button");
const clearButton = document.getElementById("clear-button");
const languageButton = document.getElementById("language-button");

const monthlyResult = document.getElementById("monthly-result");
const totalResult = document.getElementById("total-result");

const amountError = document.getElementById("amount-error");
const termError = document.getElementById("term-error");
const rateError = document.getElementById("rate-error");
const typeError = document.getElementById("type-error");


// ======================================
// 2. LANGUAGE TRANSLATIONS
// ======================================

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
        invalidTerm: "لطفاً مدت معتبری وارد کنید",
        maxTerm: "حداکثر مدت وام ۲۰ سال است",
        invalidRate: "لطفاً نرخ بهره معتبری وارد کنید",
        invalidType: "لطفاً نوع وام را انتخاب کنید"
    }

};


// ======================================
// 3. CURRENT LANGUAGE
// ======================================

let currentLanguage = "en";
let hasSubmitted = false;


// ======================================
// 4. NUMBER CONVERSION
// ======================================

// English numbers to Persian numbers
function toPersianDigits(value) {

    return String(value)
        .replace(/[0-9]/g, function(digit) {
            return "۰۱۲۳۴۵۶۷۸۹"[Number(digit)];
        })
        .replace(/\./g, "٫");

}


// Persian numbers to English numbers
function toEnglishDigits(value) {

    return String(value)
        .replace(/[۰-۹]/g, function(digit) {
            return "۰۱۲۳۴۵۶۷۸۹".indexOf(digit);
        })
        .replace(/[٠-٩]/g, function(digit) {
            return "٠١٢٣٤٥٦٧٨٩".indexOf(digit);
        })
        .replace(/[٫٬]/g, function(separator) {
            return separator === "٫" ? "." : "";
        });

}


// Format currency according to language
function formatMoney(value) {

    const formatter = new Intl.NumberFormat(
        currentLanguage === "fa" ? "fa-IR" : "en-GB",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );

    return "£" + formatter.format(value);

}


// ======================================
// 5. INPUT RESTRICTIONS
// ======================================

// Allow whole numbers
function allowNumbersOnly(input) {

    let value = toEnglishDigits(input.value);

    value = value.replace(/[^0-9]/g, "");

    input.value = currentLanguage === "fa"
        ? toPersianDigits(value)
        : value;

}


// Allow decimal numbers
function allowDecimal(input) {

    let value = toEnglishDigits(input.value);

    value = value
        .replace(/[^0-9.]/g, "")
        .replace(/(\..*)\./g, "$1");

    input.value = currentLanguage === "fa"
        ? toPersianDigits(value)
        : value;

}


// Input event listeners
mortgageAmount.addEventListener("input", function() {
    

    allowNumbersOnly(mortgageAmount);
    validateAmount();

});

mortgageTerm.addEventListener("input", function() {

    allowNumbersOnly(mortgageTerm);
    validateTerm();

});

interestRate.addEventListener("input", function() {

    allowDecimal(interestRate);
    validateRate();

});


// ======================================
// 6. ERROR HANDLING
// ======================================

function showError(input, errorElement, message) {

    errorElement.textContent = message;
    input.parentElement.classList.add("invalid");

}


function clearError(input, errorElement) {

    errorElement.textContent = "";
    input.parentElement.classList.remove("invalid");

}


// ======================================
// 7. INPUT VALIDATION
// ======================================

function validateAmount() {

    const value = toEnglishDigits(
        mortgageAmount.value.trim()
    );

    const language = translations[currentLanguage];

    if (value === "") {

        showError(mortgageAmount, amountError, language.required);
        return false;

    }

    if (!/^[1-9]\d*$/.test(value)) {

        showError(mortgageAmount, amountError, language.invalidAmount);
        return false;

    }

    if (Number(value) > 1000000) {

        showError(mortgageAmount, amountError, language.maxAmount);
        return false;

    }

    clearError(mortgageAmount, amountError);
    return true;

}


function validateTerm() {

    const value = toEnglishDigits(
        mortgageTerm.value.trim()
    );

    const language = translations[currentLanguage];

    if (value === "") {

        showError(mortgageTerm, termError, language.required);
        return false;

    }

    if (!/^[1-9]\d*$/.test(value)) {

        showError(mortgageTerm, termError, language.invalidTerm);
        return false;

    }

    if (Number(value) > 20) {

        showError(mortgageTerm, termError, language.maxTerm);
        return false;

    }

    clearError(mortgageTerm, termError);
    return true;

}


function validateRate() {

    const value = toEnglishDigits(
        interestRate.value.trim()
    );

    const language = translations[currentLanguage];

    if (value === "") {

        showError(interestRate, rateError, language.required);
        return false;

    }

    if (!/^\d+(\.\d+)?$/.test(value)) {

        showError(interestRate, rateError, language.invalidRate);
        return false;

    }

    clearError(interestRate, rateError);
    return true;

}


function validateType() {

    const selectedType = document.querySelector(
        'input[name="mortgageType"]:checked'
    );

    const language = translations[currentLanguage];

    if (!selectedType) {

        typeError.textContent = language.invalidType;
        return false;

    }

    typeError.textContent = "";
    return true;

}


// Mortgage type validation
document.querySelectorAll(
    'input[name="mortgageType"]'
).forEach(function(radio) {

    radio.addEventListener("change", validateType);

});


// ======================================
// 8. MORTGAGE CALCULATIONS
// ======================================

calculateButton.addEventListener("click", function() {
    hasSubmitted = true;

    const amountValid = validateAmount();
    const termValid = validateTerm();
    const rateValid = validateRate();
    const typeValid = validateType();

    if (!amountValid || !termValid || !rateValid || !typeValid) {
        return;
    }

    // Convert inputs to English digits for calculations
    const amount = Number(
        toEnglishDigits(mortgageAmount.value)
    );

    const years = Number(
        toEnglishDigits(mortgageTerm.value)
    );

    const rate = Number(
        toEnglishDigits(interestRate.value)
    );

    const mortgageType = document.querySelector(
        'input[name="mortgageType"]:checked'
    ).value;

    const numberOfPayments = years * 12;

    let monthlyPayment;
    let totalRepayment;


    // Repayment mortgage
    if (mortgageType === "repayment") {

        const monthlyRate = rate / 100 / 12;

        if (monthlyRate === 0) {

            monthlyPayment = amount / numberOfPayments;

        } else {

            const factor = Math.pow(
                1 + monthlyRate,
                numberOfPayments
            );

            monthlyPayment = amount *
                (monthlyRate * factor) / (factor - 1);

        }

        totalRepayment = monthlyPayment * numberOfPayments;

    }

    // Interest Only mortgage
    else {

        monthlyPayment = amount * (rate / 100 / 12);

        totalRepayment = monthlyPayment * numberOfPayments;

    }


    // Display results in selected language
    monthlyResult.textContent = formatMoney(monthlyPayment);
    totalResult.textContent = formatMoney(totalRepayment);

    emptyState.style.display = "none";
    resultsState.style.display = "block";

});



// ======================================
// 9. LANGUAGE SWITCHING
// ======================================

function changeLanguage() {

    const card = document.querySelector(".card");

    // Start fade-out animation
    card.classList.add("language-changing");

    setTimeout(() => {

        currentLanguage = currentLanguage === "en" ? "fa" : "en";

        const language = translations[currentLanguage];

        // Translate all HTML elements
        document.querySelectorAll("[data-i18n]").forEach(function(element) {
            const key = element.dataset.i18n;
            element.textContent = language[key];
        });

        // Change page direction
        document.documentElement.lang = currentLanguage;
        document.documentElement.dir =
            currentLanguage === "fa" ? "rtl" : "ltr";

        // Mirror the calculator
        card.classList.toggle("rtl", currentLanguage === "fa");

        // Change language button text
        languageButton.textContent =
            currentLanguage === "en" ? "فارسی" : "English";

        // Change placeholders
        if (currentLanguage === "fa") {
            mortgageAmount.placeholder = "۳۰۰۰۰۰";
            mortgageTerm.placeholder = "۲۵";
            interestRate.placeholder = "۵٫۲۵";
        } else {
            mortgageAmount.placeholder = "300000";
            mortgageTerm.placeholder = "25";
            interestRate.placeholder = "5.25";
        }

        // Convert existing input values
        [mortgageAmount, mortgageTerm, interestRate].forEach(function(input) {
            const englishValue = toEnglishDigits(input.value);

            input.value = currentLanguage === "fa"
                ? toPersianDigits(englishValue)
                : englishValue;
        });

        // Update existing error messages
        validateAmount();
        validateTerm();
        validateRate();
        validateType();

        // Update results if they are currently visible
        if (resultsState.style.display === "block") {

            const monthlyValue = toEnglishDigits(
                monthlyResult.textContent.replace("£", "")
            );

            const totalValue = toEnglishDigits(
                totalResult.textContent.replace("£", "")
            );

            monthlyResult.textContent = formatMoney(
                Number(monthlyValue)
            );

            totalResult.textContent = formatMoney(
                Number(totalValue)
            );
        }

        // Fade the card back in
        card.classList.remove("language-changing");

    }, 200);
}


// Language button listener
languageButton.addEventListener("click", changeLanguage);


// ======================================
// 10. CLEAR ALL BUTTON
// ======================================

clearButton.addEventListener("click", function() {
    hasSubmitted = false;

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
    monthlyResult.textContent = formatMoney(0);
    totalResult.textContent = formatMoney(0);


    // Show empty state again
    emptyState.style.display = "flex";
    resultsState.style.display = "none";

});
