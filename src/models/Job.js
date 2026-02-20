const mongoose = require("mongoose")

const jobSchema = new mongoose.Schema({
   title :{type : String, required: true, index : true},
   description:{ type : String, required: true},
   location:{type:String, required: true},
   salaryrange : { type:String},
   experience: { type: Number},
   recuriterId:{
    type: mongoose.Schema.Types.ObjectId,
    ref : "User",
    required : true
   }

},{timestamps : true})

module.exports = mongoose.model("Job",jobSchema)