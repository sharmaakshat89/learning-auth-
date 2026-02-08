require("dotenv").config()
//helps us access vars in .env file
const app=require('./src/app')
const connectToDB=require('./config/database')
connectToDB()
app.listen(3000,()=>{
    console.log('server running on port 3000')
})