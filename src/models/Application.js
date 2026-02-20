const mongoose = require("mongoose")
const Job = require("./Job")

const applicationSchema = new mongoose.Schema({
   jobId :{
    type : mongoose.Schema.Types.ObjectId,
    ref : Job,
    required : true
   },
   userId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : User,
    required : true
   },
   status:{
    type: String,
    enum : ["applied", "shortlisted", "rejected"],
    default : "applied"
   },

},{timestamps : true})

applicationSchema.index({ jobId: 1, userId: 1 }, { unique: true })

module.exports = mongoose.model("Application",applicationSchema)