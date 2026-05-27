const express = require('express');
const app = express();
const indexRouter = require('./routes/index');
app.use('/', indexRouter);

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.render('index', { name: 'uesugi' });
});
app.get('/about', (req, res) => {
  res.render('about', { name: 'uesugi' });
});

app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.get('/about', (req, res) => {
  res.send('This is the about page');
});
app.post('/api/message', (req, res) => {
  console.log(req.body);
  res.json({ received: req.body });
});

app.listen(3000, () => {
  console.log('Server listening on port 3000');
});
app.use((err, req, res, next) => {
  res.status(500).send('エラー発生');
});
