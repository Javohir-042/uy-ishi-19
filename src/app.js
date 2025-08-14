import Fastify from 'fastify';
import  IndexsRouter  from './routes/index.route.js';

const fastify = Fastify({
    logger: false
});

fastify.register(IndexsRouter, { prefix: '/index'});

export class Application {
    static async start() {
        try {
            await fastify.listen({ port: 3000 });
            console.log('Server running on port', 3000);
        } catch (error) {
            fastify.log.error(error);
            process.exit(1);
        }
    }
}