let inc = document.querySelector("#increment");
let incfive = document.querySelector("#inc-five");
let dec = document.querySelector("#decrement");
let res = document.querySelector("#reset");
let num = document.querySelector("#counter");

incfive.addEventListener("click", () => {
  num.innerText = parseInt(num.innerText) + 5;
});
inc.addEventListener("click", () => {
  num.innerText = parseInt(num.innerText) + 1;
  num.style.color = "green";
});
dec.addEventListener("click", () => {
  let currentValue = parseInt(num.innerText);
  if (currentValue > -10) {
    num.innerText = currentValue - 1;
  }

  num.style.color = "red";
});
res.addEventListener("click", () => {
  num.innerText = "0";
  num.style.color = "black";
});
