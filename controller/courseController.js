import Course from '../models/courseModel.js';

//fetch all courses
export const fetch = async (req, res)=>{
    try{
        const courses = await Course.find();
    res.status(201).json({message: "Courses available", data:courses, success:true});

    } catch(err){
    res.status(500).json({message: err.message});
    }
}

//fetch course by id
export const fetchById = async (req, res)=>{
    try{
        const {id} = req.params;
        const course = await Course.findOne({_id:id});
        if(!course){
            return res.status(404).json({message: "Course not found"});
        }
    res.status(201).json({message: "Course by id provided", data:course, success:true});

    } catch(err){
    res.status(500).json({message: err.message});
    }
}

//create course
export const create = async (req, res)=>{
    try{
       const courseData = new Course(req.body);
       const {name} = courseData;
       const courseExists = await Course.findOne({name:name});
        if(courseExists){
            return res.status(400).json({message: "Course already exists"});
        }
         await courseData.save();
         res.status(201).json({message: "Course created successfully", data:courseData, success:true}
       )

    } catch(err){
    res.status(500).json({message: err.message});
    }
}

//update course
export const updateCourse = async (req, res)=>{
    try{
         const {id} = req.params;
        const course = await Course.findOne({_id:id});
        if(!course){
            return res.status(404).json({message: "Course not found"});
        }
        const updatedUser = await Course.findByIdAndUpdate(id, req.body, {new:true});
         res.status(201).json({message: "Course updated successfully", data:updatedUser, success:true}
       )

    } catch(err){
    res.status(500).json({message: err.message});
    }
}

export const deleteCourse = async (req, res)=>{
    try{
        const {id} = req.params;
        const course = await Course.findOne({_id:id});
        if(!course){
            return res.status(404).json({message: "Course not found"});
        }
        const deletdCourse = await Course.findByIdAndDelete(id);

    res.status(201).json({message: "Course deleted by id provided", data:deletdCourse, success:true});

    } catch(err){
    res.status(500).json({message: err.message});
    }
}