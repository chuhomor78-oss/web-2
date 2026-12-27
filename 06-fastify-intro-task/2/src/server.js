import fastify from 'fastify';

export const data = {
  phones: ['+12345678', '3434343434', '234-56-78'],
  domains: ['example.com', 'yandex.ru'],
};

export default () => {
  const app = fastify();

  app.get('/phones', async () => data.phones);
  app.get('/domains', async () => data.domains);

  return app;
};
