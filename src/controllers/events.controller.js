import * as eventService from "../services/events.service.js";

export const getEvents = async (req, res, next) => {
  try {
    const events = await eventService.getAllEvents(req.query);
    res.json({ status: "success", payload: events });
  } catch (error) {
    next(error);
  }
};
