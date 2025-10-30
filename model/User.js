let mongoose=require("mongoose")
mongoose.connect('mongodb+srv://pratikchindhe44:pratik123@cluster0.z8syx.mongodb.net/Dfitness');
let Schema=mongoose.Schema;
let member_shcema=new Schema({
    "name":String,
    "image":String,
    "mobile":String,
    "membership":String,
    "join_date":Date,
    "membership_started":Date,
    "membership_ending":Date,
    "membership_status":String,
    "payment_status":String,
    "plan_id":String,
    "plan_name":String,
    "plan_fees":String,
    "paid_fees":String
})
let model=mongoose.model("members",member_shcema);
module.exports=model;