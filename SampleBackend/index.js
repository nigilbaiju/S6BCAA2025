const express = require('express');
const app = express();


const db = require("./Connection/DBConnection")
const loginrouter = require('./Routes/LoginRoute')




app.use(express.urlencoded({ extended: true }))
app.use(express.json());
app.use(cors());


app.use("/login", loginrouter)




app.get('/', (request, response) => {
  response.send('Hai');
});

app.listen(8000, (request, response) => {
  console.log('Server running on port 8000');
});