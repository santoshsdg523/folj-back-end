const express = require('express');
const app = express();
require('dotenv').config();
const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());



app.listen(3003, (error) =>{ 
    if(!error) 
        console.log("Server is Successfully Running, and App is listening on port "+process.env.PORT);
    else 
        console.log("Error occurred, server can't start", error); 
    } 
);

const userRoutes = require('./folj-module/User');
app.use('/',userRoutes);

app.get('/', (req, res) => {
  res.send('Hello World!')
})