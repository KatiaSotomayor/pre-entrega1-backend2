import EventDAO from "../dao/event.dao.js";

const eventDao = new EventDAO();

export const getAllEvents = async (filter) => {
   return await eventDao.getAll(filter);
};
