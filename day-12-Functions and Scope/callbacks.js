function doWork(value, callback) {
  return callback(value);
}

function greet(hii) {
  return hii + " !";
}

function hello(msg, as) {
  return as(msg);
}

console.log(hello("Hiii", greet));
