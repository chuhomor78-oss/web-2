import fastify from 'fastify';
import getCompanies from './utils.js';

export default () => {
  const app = fastify();

  const companies = getCompanies();

  app.get('/companies/:id', async (req, reply) => {
    const company = companies.find(({ id }) => id === req.params.id);
    return company || reply.code(404).send('Company not found');
  });

  return app;
};
