import fastify from 'fastify';

export default () => {
  const app = fastify();
  app.get('/', async () => 'Welcome to Fastify!');
  return app;
};
