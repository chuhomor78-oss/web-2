import generateUsers, { decrypt } from '../utils.js';

export default (app) => {
  const users = generateUsers();

  app.get('/sessions/new', (req, res) => res.view('src/views/sessions/new'));
  app.post('/sessions', (req, res) => {
    const { username, password } = req.body;
    const user = users.find((item) => item.username === username);
    if (!user || decrypt(user.password) !== password) {
      return res.view('src/views/sessions/new', {
        error: 'Wrong username or password',
      });
    }
    req.session.username = username;
    return res.redirect('/');
  });
  app.post('/sessions/delete', async (req, res) => {
    await req.session.destroy();
    return res.redirect('/');
  });
};
