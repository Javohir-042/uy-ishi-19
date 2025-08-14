import { DBScervice } from "../services/db.services.js";
import { SuccessRes } from "../utils/successRes.js";

export class BaseController extends DBScervice {
    constructor(table) {
        super(table)
    }

    create = async (request, reply) => {
        const data = await this.createDB(request.body);
        return SuccessRes(reply, data, 201)
    }

    findAll = async (_, reply) => {
        const data = await this.findAllDB();
        return SuccessRes(reply, data);
    }

    findById = async (request, reply) => {
        const data = await this.findByIdDB(request.params.id);
        if (!data) {
            return reply.code(404).send({
                error: {
                    message: 'not found'
                }
            });
        }
        return SuccessRes(reply, data);
    }

    update = async (request, reply) => {
        const data = await this.updateDB(request.params.id, request.body);
        if (!data) {
            return reply.code(404).send({
                error: { message: 'not found' }
            });
        }
        return SuccessRes(reply, data);
    }

    remove = async (request, reply) => {
        const data = await this.removeDB(request.params.id);
        if (!data) {
            return reply.code(404).send({
                error: { message: 'not found' }
            });
        }
        return SuccessRes(reply, {});

    }
}