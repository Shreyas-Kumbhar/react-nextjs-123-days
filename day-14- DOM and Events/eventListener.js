//syntax
// element.addEventListener("event", function);

<button id="btn">Click Me</button>;
const btn = document.querySelector("#btn");
btn.addEventListener("click", () => {
  console.log("Button Clicked");
});

<p id="p1">Life is terrific</p>;
const p1 = document.querySelector("#p1");

p1.addEventListener("click", () => {
  p1.textContent = "Life is good.";
});
