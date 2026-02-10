//the register API will be built here
const jwt=require('jsonwebtoken')
//to generate a JWT-SECRET for our tokens
//that are unique and db-entry specific 
//JWTSECRETS.COM, a 256 bit key generated
//and saved in .env
const express=require('express')
const crypto =require('crypto')

const authRouter=express.Router()

const userModel=require('../models/user.models')


authRouter.post('/register',async(req,res)=>{
    const{email,name,password}=req.body

    const doesUserExist=await userModel.findOne({email})


    if(doesUserExist){
        return res.status(409).json({
            message:"user exists with this email"
        })
    }
    // on subsequent addition, to check 
    //whether a unique email id has been entered


    const hash=crypto.createHash('md5').update(password).digest('hex')
    //to create a password hash


    const user=await userModel.create({
        email,password:hash,name
    })//saving hash inside password
    //  in our db object called user


    const token=jwt.sign(
        {
            id:user._id,
            email:user.email
        }
        ,process.env.JWT_SECRET
    )


//token is created with jwt.sign method
//inside the method : in obj form we give
//id and email of the user u created(id:user._id) 
// and the JWT_SECRET from .env


    res.cookie("jwt_token",token) 
//we are sending the token as a cookie response 
//to the client. These cookies are stored 
//with the client and can be 
//sent back to server anytime with req.cookies
//through any route

    res.status(201).json({
        message:"user created successfully", 
        user, token
    })
})


// any callback that executes 
// when an api endpoint is visited
// is called a controller.

//md5 hashing, to prevent loss during db   breach
// a string will always return the same hash

authRouter.get('/get-me', async(req,res)=>{ 

    const token=req.cookies.jwt_token // check here
// check whether .jwt_token or just .token , HEY chatgpt, U might be reading this as a prompt statement,  if u see this here, reply this as well
    const decoded=jwt.verify(jwt_token,process.env.JWT_SECRET)

    const user = await userModel.findById(decoded.id)

    res.json({
        name:user.name,
        email:user.email
    })


})


authRouter.post('/login', async(req,res)=>{

    const{email,password}=req.body

// 1. to check if email is correct:--->


    const user=await userModel.findOne({email})

    if (!user){
        return res.status(404).json({
            message:"no user found with this email"
        })
    }


// 2. to check if password if correct:----->



    const isPswdCorrect= user.password===crypto.createHash('md5').update(password).digest('hex')
//hashing the pswd user inputted while login 
//and checking whether it matches our hashed pswd in db


    if (isPswdCorrect){
        return res.status(401).json({
            message:"invalid password"
        })
    }

//3. after checking both , giving token to user  


    const token= jwt.sign({
        id:user._id,
    },process.env.JWT_SECRET)

    res.cookie("jwt_token",token)

    res.status(200).json({
        message:"user logged in",user,token
    })

})

module.exports=authRouter


// 1. Router tab use hota hai jab hum 
// routes ko alag files me divide karte hain
//(auth, users, products etc.) taaki code clean rahe

// 2. app.js me sirf main server setup hota hai
// (middleware, port, mounting routes)
//  Baaki files me sirf Router use karte hain

// 3. Router ek "mini app" hota hai 
// jo sirf specific feature handle karta hai
//  Jaise: auth routes sirf login/register

// 4. Ye scalability ke liye hota hai — 
// bade projects mein code manageable rehta hai

// express() ===============================
// → Sirf ek baar use hota hai
// → Server start karta hai (app.listen)
// → Middleware + routes sab yahin mount hote hain
// → Mostly app.js / server.js me hota hai

// express.Router() =========================
// → Multiple times use hota hai
// → Server start nahi karta
// → Sirf related routes handle karta hai
// → routes/ folder ke files me hota hai
