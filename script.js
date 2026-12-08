let display = document.querySelector("#count");
let dec = document.querySelector("#dc");
let inc = document.querySelector("#inc");
let reset = document.querySelector("#reset");

let count = 0;

inc.onclick = function () {
    count++;
    display.innerHTML = count;
};

dec.onclick = function () {
    if (count > 0) {
        count--;
    }
    display.innerHTML = count;
};

reset.onclick = function () {
    count = 0;
    display.innerHTML = count;
};