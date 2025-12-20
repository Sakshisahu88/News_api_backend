const express = require('express');//import express
const mongoose = require("mongoose");//import mongoose,npm i mongoose
const jwt = require("jsonwebtoken");//import jwt

const cors = require('cors');//import cors,npm i cors , port error na de isliye cors ka use kerna jruri he
const Articleroutes = require('./Routes/article_routes') //internal connectes routes
const Repoteroutes = require('./Routes/repoter_routes')
const Commentroutes = require('./Routes/comment_routes')
//const RepoterJWT = require('./Routes/repoter_routes')
const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URL = "mongodb://127.0.0.1:27017/sakshisahuDB";//connent mongoose

mongoose
  .connect(MONGO_URL)
  .then(() => console.log(" MongoDB Connected Successfully"))
  .catch(err => console.log(" MongoDB Error:", err));

  app.get('/',(req,res)=>{
    res.send('welcome to express.js server');
  })
  app.use('/article',Articleroutes);//set routing
  app.use('/repoter',Repoteroutes);
  app.use('/comment',Commentroutes);
  
  const PORT = 4000;
app.listen(PORT, () => {//start server
  console.log(` Server running at http://localhost:${PORT}`);
});
// npm i -g nodemon command = golobaly use kerne ke liye isse humko bar bar server on of nhi kerna padta he




