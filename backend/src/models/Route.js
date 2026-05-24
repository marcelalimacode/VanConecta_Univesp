// backend/src/models/Route.js

class Route {
  constructor(id, name, origin, destination, driver_id, status, last_location) {
    this.id = id;
    this.name = name;
    this.origin = origin;
    this.destination = destination;
    this.driver_id = driver_id;
    this.status = status;
    this.last_location = last_location;
  }

  static fromRow(row) {
    if (!row) return null;

    return new Route(
      row.id,
      row.name,
      row.origin,
      row.destination,
      row.driver_id,
      row.status,
      row.last_location
    );
  }
}

module.exports = Route;