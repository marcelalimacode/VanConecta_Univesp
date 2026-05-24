// backend/src/models/Student.js

class Student {
  constructor(id, name, email, qr_code) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.qr_code = qr_code;
  }

  static fromRow(row) {
    if (!row) return null;

    return new Student(
      row.id,
      row.name,
      row.email,
      row.qr_code
    );
  }
}

module.exports = Student;