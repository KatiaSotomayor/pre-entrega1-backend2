import * as eventsService from "../services/events.service.js";

export default class EventsController {
  static async getAll(req, res, next) {
    try {
      const events = await eventsService.getAllEvents();
      return res.status(200).json({
        status: "success",
        payload: events
      });
    } catch (error) {
      return next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const event = await eventsService.getEventById(id);

      if (!event) {
        return res.status(404).json({
          status: "error",
          message: "Evento no encontrado"
        });
      }

      return res.status(200).json({
        status: "success",
        payload: event
      });
    } catch (error) {
      return next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const eventData = req.body;
      const newEvent = await eventsService.createEvent(eventData);

      return res.status(201).json({
        status: "success",
        payload: newEvent
      });
    } catch (error) {
      return next(error);
    }
  }
}
