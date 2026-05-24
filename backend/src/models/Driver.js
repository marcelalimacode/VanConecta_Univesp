// backend/src/models/Driver.js

class Driver {
  constructor(id, name, license_number, phone) {
    this.id = id;
    this.name = name;
    this.license_number = license_number;
    this.phone = phone;
  }

  static fromRow(row) {
    if (!row) return null;

    return new Driver(
      row.id,
      row.name,
      row.license_number,
      row.phone
    );
  }
}

module.exports = Driver;