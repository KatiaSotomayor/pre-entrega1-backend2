import { Event } from '../models/Event.js';

export default class EventDAO {
  async getAll(filter = {}) {
    return await Event.find(filter);
  }

  async getById(id) {
    return await Event.findById(id);
  }
}
