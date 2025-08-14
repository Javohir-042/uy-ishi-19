import { BaseController } from "./base.controller.js";

class BooksController extends BaseController {
    constructor() {
        super('books');
    }
}

export default new BooksController();