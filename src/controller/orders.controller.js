import { BaseController } from "./base.controller.js";

class OrderController extends BaseController {
    constructor() {
        super('orders');
    }
}

export default new OrderController();