const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const config = require('./config/index');
const swaggerConfig = require('./swagger.config');
const globalErrorHandler = require('./globalErrorHandler/globalErrorHandler');
const { success } = require('./utils/response');

const authRouter = require('./components/auth/auth.router');
const userRouter = require('./components/user/user.router');
const listingRouter = require('./components/listing/listing.router');
const savedListingRouter = require('./components/savedListing/savedListing.router');
const folderRouter = require('./components/folder/folder.router');
const fileRouter = require('./components/file/file.router');
const errorDemoRouter = require('./components/errorDemo/errorDemo.router');

const app = express();

const corsOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || corsOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
    credentials: true,
  }),
);

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/uploads', express.static('uploads'));

const specs = swaggerJsdoc(swaggerConfig);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(specs));

app.get('/', (req, res) => {
  res.json(success({ name: 'Uniroom API' }, 'OK'));
});

app.use(`${config.apiPrefix}/auth`, authRouter);
app.use(`${config.apiPrefix}/users`, userRouter);
app.use(`${config.apiPrefix}/listings`, listingRouter);
app.use(`${config.apiPrefix}/saved-listings`, savedListingRouter);
app.use(`${config.apiPrefix}/folders`, folderRouter);
app.use(`${config.apiPrefix}/files`, fileRouter);
app.use(`${config.apiPrefix}/demo`, errorDemoRouter);

// TODO: reserve chat namespace for future WebSocket implementation
app.use(`${config.apiPrefix}/chat`, (req, res) => {
  res.status(501).json(success(null, 'Not Implemented', 501));
});

app.use(globalErrorHandler);

module.exports = app;
