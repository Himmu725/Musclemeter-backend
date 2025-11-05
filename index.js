const express = require('express');
const app = express();
const port = 8080;
const cors = require('cors');
const userRoute = require('./Route/userRoute')
const mongoose = require('mongoose');


const url = "mongodb://127.0.0.1:27017/meter";
mongoose.connect(url)
.then(()=>console.log("Mongodb connect success"))
.catch((e)=>console.log("Somethnig went wrong",e));





// middlewar

app.use(cors());
app.use(express.json());



app.use(userRoute);

// app.get('/',(req,res)=>{
//     res.send("Hello we are here for you")
// })

app.listen(port,()=>console.log('Server started at $ {port}'));