let express=require("express")
let app=express();
let bodyparser=require("body-parser")
app.use(bodyparser.urlencoded({extended:true}))
let mysql=require("mysql")
let mongoose=require("mongoose")
let Mem=require("./model/User")
let cookieparser=require("cookie-parser")
app.use(cookieparser())
let jwt=require('jsonwebtoken');
app.use(express.static("public/"))
let exe=require("./connection")
function authenicateUser(req,res,next){
    let token=req.cookies.token
  
    if(!token) return res.redirect("/login")
    jwt.verify(token,"pratik@123",(err,user)=>{
    if(err){
        res.status(400).json({"err":"user is not verified"})
    }
    req.user=user
    next()
    })
}

app.get("/",authenicateUser,async(req,res)=>{
let obj={
    "user":req.user
}
res.render("home.ejs",obj)
})
app.get("/payment-history",authenicateUser,async(req,res)=>{
let his=await exe(`select*from user_history where uid='${req.user._id}'`)


    let obj={
    "user":req.user,
    "his":his
}
    res.render("history.ejs",obj)
})
app.get("/login",async(req,res)=>{
    res.render("login.ejs");
})
app.post("/login",async(req,res)=>{

    let data=await Mem.findOne({"mobile":req.body.username})
    if(data!=undefined&&req.body.password=="df100"){
        let token=jwt.sign({"_id":data._id,"payment_status":data.payment_status,"plan":data.plan_name,
            "plan_fees":data.plan_fees,"paid_fees":data.paid_fees,"start_date":data.membership_started,
            "end_date":data.membership_ending,"name":data.name,"mobile":data.mobile,"membership_status":data.membership_status
        },"pratik@123",{expiresIn:"1h"})
        res.cookie("token",token)
        res.redirect("/")
    }
    else{
        res.redirect("/login?warn=wrong_credentials")
    }

})
app.get("/logout",authenicateUser,async(req,res)=>{
    res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });
  res.redirect("/")
})

app.listen(1001)