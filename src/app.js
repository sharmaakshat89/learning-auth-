const express=require('express')
const authRouter=require('../routes/auth.routes')
const app=express()
const cookieParser=require("cookie-parser")


app.use(express.json())

app.use('/api/auth',authRouter)


//telling app.js: run authRouter api(/register) after
//adding "/api/auth" as prefix
//easier to use prefix here
//than in react-router i.e @frontend



module.exports=app