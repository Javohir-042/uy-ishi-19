import controller from '../controller/authors.controller.js';

export class AuthorsRouter {
    static router(fastify, _options) {
        fastify.post('/', controller.create)
            .get('/', controller.findAll)
            .get('/:id', controller.findById)
            .patch('/:id', controller.update)
            .delete('/:id', controller.remove)
    }
}