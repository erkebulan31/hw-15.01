/*Hw 1
let myObject = {
    base: 2,
    powerFunction: function (y) {
        return Math.pow(y - this.base, y);
    }
};
let y = Number(prompt("Введите число Y:"));
let result = myObject.powerFunction(y);
console.log("Результат:", result);*/


/*Hw 2
let balance = 500;

let amount = Number(prompt("Введите сумму"));
let choice = prompt("Введите операцию: внести или снять");

if (choice === "внести") {
    balance = balance + amount;
    alert(balance);
} else if (choice === "снять") {
    if (amount > balance) {
        alert("Недостаточно средств на счете");
    } else {
        balance = balance - amount;
        alert(balance);
    }
}*/