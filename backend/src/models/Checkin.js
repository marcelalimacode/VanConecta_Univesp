// backend/src/models/Checkin.js

class Checkin {
  constructor(id, student_id, route_id, status, created_at) {
    this.id = id;
    this.student_id = student_id;
    this.route_id = route_id;
    this.status = status;
    this.created_at = created_at;
  }

  static fromRow(row) {
    if (!row) return null;

    return new Checkin(
      row.id,
      row.student_id,
      row.route_id,
      row.status,
      row.created_at
    );
  }
}

module.exports = Checkin;