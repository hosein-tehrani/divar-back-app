const autoBind = require("auto-bind");
const optionModel = require("./option.model");
const OptionMessages = require("./category.message");

class OptionService {
    #model
    constructor() {
        autoBind(this)
        this.#model = optionModel
    }
      async createOption(payload) {

      }
      async find() {

      }
      async checkExistById(id) {
        const option = await this.#model.findById(id);
        if (!option)
          throw new createHttpError.NotFound(OptionMessages.notFound);
        return option;
      }
}

module.exports = new OptionService()