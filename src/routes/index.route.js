import {AuthorsRouter} from './authors.routes.js';
import {BooksRouter} from './books.route.js';
import { OrderRouter } from './orders.route.js';

export default async function routes(fastify, _options) {
    fastify.register(AuthorsRouter.router,{prefix: "/authors"});
    fastify.register(BooksRouter.router, {prefix: "/books"});
    fastify.register(OrderRouter.router, {prefix: "/orders"})
}