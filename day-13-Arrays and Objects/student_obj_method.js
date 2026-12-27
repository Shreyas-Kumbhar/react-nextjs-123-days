const student = {
  name: "Ananya",
  rollNo: 104,
  course: "Java & Spring Boot",
  marks: 88,
  printSummary() {
    console.log(
      "Student: " +
        this.name +
        " (Roll #" +
        this.rollNo +
        ")" +
        " | Course: " +
        this.course +
        " | Marks: " +
        this.marks,
    );
  },
};
student.printSummary();

// VERIFIED OUTPUT
// Student: Ananya (Roll #104) | Course: Java & Spring Boot | Marks: 88
