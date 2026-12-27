const obj = {
  key1: value1,
  key2: value2,
  myMethod() {
    console.log(this.key1);
  },
};
obj.key1; // Dot notation (when key name is fixed & valid identifier)
obj["key1"]; // Bracket notation (when key is dynamic or has spaces/hyphens)
obj.myMethod(); // Call method
