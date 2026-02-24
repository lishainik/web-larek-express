import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { errors } from 'celebrate';
import router from './routes/index';
import { requestLogger, errorLogger } from './middlewares/logger';
import errorHandler from './middlewares/error-handler';
import NotFoundError from './errors/not-found';

const cors = require('cors');

const { PORT = 3000 } = process.env;

const app = express();

app.use(requestLogger);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://127.0.0.1:27017/weblarek');

app.use(cors());
app.use('/', router);
app.use(express.static(path.join(__dirname, 'public')));

app.use('*', (_req, _res, next) => 
   next(new NotFoundError('Route not found'))
);

app.use(errorLogger);
app.use(errors());
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
