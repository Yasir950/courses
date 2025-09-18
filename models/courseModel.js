import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    creditHours:{
        type:Number,
        required:true
    },
    department:{
        type:String,
        required:true
    }
})

export default mongoose.model('frameworks', courseSchema);