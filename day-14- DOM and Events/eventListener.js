//syntax
// element.addEventListener("event", function);

<button id="btn">Click Me</button>;
const btn = document.querySelector("#btn");
btn.addEventListener(click, () => {
  console.log("Button Clicked");
});
