import express from 'express';
import { create, deleteCourse, fetch, fetchById, updateCourse } from '../controller/courseController.js';
const route = express.Router();

route.get('/get-courses', fetch);
route.get('/get-courses/:id', fetchById);
route.post('/create-courses', create);
route.put('/create-courses/:id', updateCourse);
route.delete('/delete-courses/:id', deleteCourse);
export default route;