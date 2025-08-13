require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const { routesInit } = require('./routes/configRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

mongoose.connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/foodsdb')
  .then(() => console.log('✅ Mongo connected'))
  .catch(err => { console.error('❌ Mongo error:', err.message); process.exit(1); });

routesInit(app);

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`🚀 http://localhost:${port}`));
