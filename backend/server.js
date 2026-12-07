// server.js 
require('dotenv').config(); 
const express = require('express'); 
const cors = require('cors'); 
const mysql = require('mysql2');

const loggerMiddleware = require('./middleware/logger'); 
const productRouter = require('./routes/productRoutes'); 

const app = express(); 
const PORT = process.env.PORT || 3000; 


app.use(cors()); 
app.use(express.json()); 

app.use(loggerMiddleware); 


app.use('/api', productRouter); 


app.listen(process.env.PORT || 3000, '0.0.0.0', () => {
  console.log('API prête');
});
