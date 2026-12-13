const autoBind = require("auto-bind");
const userModel = require("../user/user.model");
const createHttpError = require("http-errors");
const { userMessages } = require("./user.messages");
class UserService {
  #model;
  constructor() {
    autoBind(this);
    this.#model = userModel;
  }
}
module.exports = new UserService();
