
function calculate(operator) {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let result;

    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "*") {
        result = num1 * num2;
    } else if (operator === "/") {
        if (num2 === 0) {
            result = "Cannot divide by zero";
        } else {
            result = num1 / num2;
        }
    }

    document.getElementById("result").innerHTML = "Result: " + result;
}

function add(){
let a=Number(document.getElementById("num1").value);
let b=Number(document.getElementById("num2").value);
document.getElementById("result").innerHTML="Result: "+(a+b);
}

function subtract(){
let a=Number(document.getElementById("num1").value);
let b=Number(document.getElementById("num2").value);
document.getElementById("result").innerHTML="Result: "+(a-b);
}

function multiply(){
let a=Number(document.getElementById("num1").value);
let b=Number(document.getElementById("num2").value);
document.getElementById("result").innerHTML="Result: "+(a*b);
}

function divide(){
let a=Number(document.getElementById("num1").value);
let b=Number(document.getElementById("num2").value);
document.getElementById("result").innerHTML="Result: "+(a/b);
}

function calculateAge(){
let dob=new Date(document.getElementById("dob").value);
let today=new Date();
let age=today.getFullYear()-dob.getFullYear();
document.getElementById("ageResult").innerHTML=
"Age: "+age+" Years";
}

function calculateBMI(){
let w=Number(document.getElementById("weight").value);
let h=Number(document.getElementById("height").value);
let bmi=w/(h*h);
document.getElementById("bmiResult").innerHTML=
"BMI: "+bmi.toFixed(2);
}

function calculatePercentage(){
let ob=Number(document.getElementById("obtained").value);
let total=Number(document.getElementById("total").value);
let p=(ob/total)*100;
document.getElementById("percentageResult").innerHTML=
"Percentage: "+p.toFixed(2)+"%";
}
 
function calculateDiscount(){
let price=Number(document.getElementById("price").value);
let dis=Number(document.getElementById("discountPercent").value);

let finalPrice=price-(price*dis/100);
document.getElementById("discountResult").innerHTML=
"Final Price: "+finalPrice.toFixed(2);
}

function convertTemp(){
let c=Number(document.getElementById("celsius").value);
let f=(c*9/5)+32;

document.getElementById("tempResult").innerHTML=
f.toFixed(2)+" °F";
}

const navLinks = document.querySelectorAll(".navbar ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });
});