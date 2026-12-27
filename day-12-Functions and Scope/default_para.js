function formatName(title = "Mr.", name) {
  return `${title} ${name}`;
}
console.log(formatName("Vikram")); // Output: Vikram undefined
//Corrected (always put default parameters last):
function formatName(name, title = "Mr.") {
  return `${title} ${name}`;
}
console.log(formatName("Vikram")); // Output: Mr. Vikram
