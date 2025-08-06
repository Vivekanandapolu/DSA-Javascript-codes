class Student {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  getFullName() {
    return `Your Full Name is :${this.lastName} ${this.firstName}`;
  }
}

let student = new Student("Polu", "Vivekananda Reddy");
console.log(student.getFullName());
