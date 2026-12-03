const mortgageAmount = document.getElementById("mortgage-amount");
const mortgageTerm = document.getElementById("mortgage-term");
const interestRate = document.getElementById("interest-rate");
const calculateButton = document.getElementById("calculate-button");

calculateButton.addEventListener("click", function() {

    const amount = Number(mortgageAmount.value);
    const years = Number(mortgageTerm.value);
    const rate = Number(interestRate.value);

    console.log(amount);
    console.log(years);
    console.log(rate);



    
});