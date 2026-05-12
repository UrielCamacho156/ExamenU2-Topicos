import mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    descripcion:{type:String,required:true},
    precio:{type:String,required:true}
})

const toDoModel = mongoose.model("TODOs",UserSchema)
export default toDoModel