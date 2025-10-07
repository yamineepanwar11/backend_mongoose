const express = require('express');
const dotenv = require('dotenv');
const dbConnection = require('./config/db');
const routes = require('./Route/authroutes');

dotenv.config();
const app = express();

app.use(express.json()); 

dbConnection();
app.use('/', routes);

app.listen(4000, () => {
  console.log('Server started on port 4000');
});
