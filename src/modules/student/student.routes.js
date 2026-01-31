import { Router } from 'express';
import studentController from './student.controller.js';

const router = Router();

router.get('/student', (req, res) => studentController.getAllStudents(req, res));
router.get('/student/:id', (req, res) => studentController.getStudentById(req, res));
router.post('/new', (req, res) => studentController.createStudent(req, res));
router.put('/edit/:id', (req, res) => studentController.updateStudent(req, res));
router.delete('/delete/:id', (req, res) => studentController.deleteStudent(req, res));

export default router;
