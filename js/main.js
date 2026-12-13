const mortgageForm = document.getElementById("mortgage-form");
const emptyState = document.querySelector(".empty-state");
const resultsState = document.querySelector(".results-state");

const mortgageAmount = document.getElementById("mortgage-amount");
const mortgageTerm = document.getElementById("mortgage-term");
const interestRate = document.getElementById("interest-rate");
const clearButton = document.getElementById("clear-button");
const languageButton = document.getElementById("language-button");

const monthlyResult = document.getElementById("monthly-result");
const totalResult = document.getElementById("total-result");

const amountError = document.getElementById("amount-error");
const termError = document.getElementById("term-error");
const rateError = document.getElementById("rate-error");
const typeError = document.getElementById("type-error");

const currencySymbol = document.getElementById("currency-symbol");

const GBP_TO_RIAL = 3787000;
const MAX_AMOUNT_GBP = 1000000;


//ایده تغییر زبان با راهنمای هوش مصنوعی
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
        invalidType: "Please select a mortgage type",
        maxRate: "Interest rate cannot exceed 4 digits",
        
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
        invalidType: "لطفاً نوع وام را انتخاب کنید",
        maxRate: "نرخ بهره نمی‌تواند بیشتر از ۴ رقم باشد",
    }

};
//





let currentLanguage = "en";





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

function toPersianDigits(value) {

    return String(value).replace(/\d/g, function(digit) {
        return "۰۱۲۳۴۵۶۷۸۹"[Number(digit)];
    });

}

function formatMoney(value) {

    const formatter = new Intl.NumberFormat(
        currentLanguage === "fa" ? "fa-IR" : "en-GB",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );

    const symbol = currentLanguage === "fa" ? "﷼" : "£";

return symbol + formatter.format(value);

}




mortgageAmount.addEventListener("input", function() {
    handleInput(mortgageAmount, amountError, getAmountError);
});



mortgageTerm.addEventListener("input", function() {
    handleInput(mortgageTerm, termError, getTermError);
});




interestRate.addEventListener("input", function() {

    let value = toEnglishDigits(this.value);

    value = value.replace(/[^\d.]/g, "");

    const parts = value.split(".");

    if (parts.length > 2) {
        value = parts[0] + "." + parts.slice(1).join("");
    }

    if (currentLanguage === "fa") {
        value = toPersianDigits(value);
    }

    this.value = value;

    validateField(interestRate, rateError, getRateError);
    resetResultsOnInput();

});

function validateField(input, errorElement, getError) {

    const errorMessage = getError();

    errorElement.textContent = errorMessage;

    if (input) {
        input.parentElement.classList.toggle(
            "invalid",
            errorMessage !== ""
        );
    }

    return errorMessage === "";

}


function handleInput(input, errorElement, getError) {

    validateField(input, errorElement, getError);

    resetResultsOnInput();

}


function getAmountError() {

    const value = toEnglishDigits(
        mortgageAmount.value.trim()
    );

    const language = translations[currentLanguage];

    if (value === "") {
        return language.required;
    }

    if (!/^[1-9]\d*$/.test(value)) {
        return language.invalidAmount;
    }

    const maxAmount = currentLanguage === "fa"
        ? MAX_AMOUNT_GBP * GBP_TO_RIAL
        : MAX_AMOUNT_GBP;

    if (Number(value) > maxAmount) {

        if (currentLanguage === "fa") {

            const formattedLimit = new Intl.NumberFormat("fa-IR")
                .format(maxAmount);

            return `حداکثر مبلغ وام ${formattedLimit} ریال است`;
        }

        return language.maxAmount;
    }

    return "";
}



function getTermError() {

    const value = toEnglishDigits(
        mortgageTerm.value.trim()
    );

    const language = translations[currentLanguage];

    if (value === "") {
        return language.required;
    }

    if (!/^[1-9]\d*$/.test(value)) {
        return language.invalidTerm;
    }

    if (Number(value) > 20) {
        return language.maxTerm;
    }

    return "";
}




function getRateError() {

    const value = toEnglishDigits(
        interestRate.value.trim()
    );

    const language = translations[currentLanguage];

    if (value === "") {
        return language.required;
    }

    if (!/^\d+(\.\d+)?$/.test(value)) {
        return language.invalidRate;
    }

    const digits = value.replace(".", "");

    if (digits.length > 4) {
        return language.maxRate;
    }

    return "";
}



function getTypeError() {

    const selectedType = document.querySelector(
        'input[name="mortgageType"]:checked'
    );

    const language = translations[currentLanguage];

    if (!selectedType) {
        return language.invalidType;
    }

    return "";
}


function validateType() {

    const error = getTypeError();

    typeError.textContent = error;

    return error === "";

}

function validateForm() {

    const amountValid = validateField(
        mortgageAmount,
        amountError,
        getAmountError
    );

    const termValid = validateField(
        mortgageTerm,
        termError,
        getTermError
    );

    const rateValid = validateField(
        interestRate,
        rateError,
        getRateError
    );

    const typeValid = validateType();

    return amountValid && termValid && rateValid && typeValid;

}


document.querySelectorAll(
    'input[name="mortgageType"]'
).forEach(function(radio) {

    radio.addEventListener("change", function() {

        validateType();
        resetResultsOnInput();

    });

});

function calculateMortgage(amount, years, rate, mortgageType) {

    const numberOfPayments = years * 12;

    let monthlyPayment;
    let totalRepayment;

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

    } else {

        monthlyPayment = amount * (rate / 100 / 12);

        totalRepayment = monthlyPayment * numberOfPayments;
    }

    return {
        monthlyPayment,
        totalRepayment
    };
}


mortgageForm.addEventListener("submit", function(event) {

    event.preventDefault();

  

if (!validateForm()) {
    return;
}

    const amount = Number(toEnglishDigits(mortgageAmount.value));
    const years = Number(toEnglishDigits(mortgageTerm.value));
    const rate = Number(toEnglishDigits(interestRate.value));

    const mortgageType = document.querySelector(
        'input[name="mortgageType"]:checked'
    ).value;

    const { monthlyPayment, totalRepayment } = calculateMortgage(
        amount,
        years,
        rate,
        mortgageType
    );

    monthlyResult.textContent = formatMoney(monthlyPayment);
    totalResult.textContent = formatMoney(totalRepayment);

    showResultsState();

});


function updateTranslations() {

    const language = translations[currentLanguage];

    document.querySelectorAll("[data-i18n]").forEach(function(element) {

        const key = element.dataset.i18n;

        element.textContent = language[key];

    });

}

function updateDirection() {

    const isPersian = currentLanguage === "fa";

    document.documentElement.lang = currentLanguage;

    document.documentElement.dir = isPersian ? "rtl" : "ltr";

    document.querySelector(".card").classList.toggle("rtl", isPersian);

}

function updateCurrency() {

    currencySymbol.textContent =
        currentLanguage === "fa" ? "﷼" : "£";

}


function updatePlaceholders() {

    const isPersian = currentLanguage === "fa";

    mortgageAmount.placeholder = isPersian ? "۳۰۰۰۰۰" : "300000";

    mortgageTerm.placeholder = isPersian ? "۲۰" : "20";

    interestRate.placeholder = isPersian ? "۵٫۲۵" : "5.25";

}


function showEmptyState() {

    emptyState.style.display = "flex";
    resultsState.style.display = "none";

}


function showResultsState() {

    emptyState.style.display = "none";
    resultsState.style.display = "block";

}

function clearErrors() {

    amountError.textContent = "";
    termError.textContent = "";
    rateError.textContent = "";
    typeError.textContent = "";

    document.querySelectorAll(".input-box").forEach(function(box) {
        box.classList.remove("invalid");
    });

}


function resetForm() {


    mortgageAmount.value = "";
    mortgageTerm.value = "";
    interestRate.value = "";

    document.querySelector(
        'input[name="mortgageType"][value="repayment"]'
    ).checked = true;

    clearErrors();

    monthlyResult.textContent = formatMoney(0);
    totalResult.textContent = formatMoney(0);

    showEmptyState();
}

function changeLanguage() {

    const card = document.querySelector(".card");

    card.classList.add("language-changing");

    setTimeout(() => {

        currentLanguage = currentLanguage === "en" ? "fa" : "en";

        updateTranslations();
        updateDirection();
        updateCurrency();
        updatePlaceholders();

        languageButton.textContent =
            currentLanguage === "en" ? "فارسی" : "English";

        resetForm();

        card.classList.remove("language-changing");

    }, 200);
}

function resetResultsOnInput() {

    if (resultsState.style.display === "block") {

        monthlyResult.textContent = formatMoney(0);
        totalResult.textContent = formatMoney(0);

        showEmptyState();

    }
}

languageButton.addEventListener("click", changeLanguage);


clearButton.addEventListener("click", resetForm);


