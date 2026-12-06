import express from 'express';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import connection from './config/database.js';
import { logger } from './middleware/logger.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import movieRoutes from './routes/movieRoutes.js';
import authRoutes from './routes/authRoutes.js';
import apiRoutes from './routes/apiRoutes.js';
const app = express();

app.set('view engine', 'ejs');

app.use(logger);
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(session({
  secret: 'Secret1',
  name: 'mysession',
  resave: false,
  saveUninitialized: false,
  cookie: {
    //30 mins
    maxAge: 1000 * 60 * 30,
    httpOnly: true
  }
}));
app.use('/', movieRoutes);
app.use('/', authRoutes);
app.use('/', apiRoutes);

app.get('/', (req, res) => {
  res.send('Hello Filmz!');
});

app.use(notFound);
app.use(errorHandler);

connection.sync()
.then(() => {
console.log('Database ready');
})
.catch((err) => {
console.log(err);
});

app.listen(3000, () => {
  console.log('Server listening on port 3000');
});