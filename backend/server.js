const express = require('express');
const cors = require('cors');
require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/products', require('./routes/productroutes'));

app.listen(3000, () => console.log("Server running on port 3000"));

