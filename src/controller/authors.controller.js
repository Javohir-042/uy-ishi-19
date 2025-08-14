import { BaseController } from "./base.controller.js";

class AuthorsController extends BaseController {
    constructor() {
        super('authors');
    }
}

export default new AuthorsController();