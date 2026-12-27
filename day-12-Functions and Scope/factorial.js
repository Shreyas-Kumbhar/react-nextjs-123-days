function factorial(n) {
  if (n < 0) {
    return null;
  }
  let fact = 1;
  for (let i = 1; i <= n; i++) {
    fact = fact * i;
  }
  return fact;
}
