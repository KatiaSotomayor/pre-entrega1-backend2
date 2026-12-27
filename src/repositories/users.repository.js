import UsersDAO from "../dao/users.dao.js";

export default class UsersRepository {
  constructor() {
    this.dao = new UsersDAO();
  }
  async getUserByEmail(email) {
    return await this.dao.getByEmail(email);
  }
  async createUser(userData) {
    return await this.dao.create(userData);
  }
}
