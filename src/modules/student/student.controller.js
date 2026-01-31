import studentService from './student.service.js';

class StudentController {
     // GET /api/student
     async getAllStudents(req, res) {
          try {
               const students = await studentService.findAll();
               res.send({ studentGet: students });
          } catch (error) {
               res.status(500).send({ message: error.message, success: false });
          }
     }

     // GET /api/student/:id
     async getStudentById(req, res) {
          try {
               const { id } = req.params;
               const student = await studentService.findById(id);
               res.send({ studentGet: student });
          } catch (error) {
               res.status(500).send({ message: error.message, success: false });
          }
     }

     // POST /api/newstudent
     async createStudent(req, res) {
          try {
               const student = await studentService.create(req.body);
               res.send({
                    message: "Data Stored",
                    success: true,
                    storedInfo: student
               });
          } catch (error) {
               res.status(400).send({
                    message: error.message,
                    success: false,
                    storedInfo: null
               });
          }
     }

     // PUT /api/editstudent/:id
     async updateStudent(req, res) {
          try {
               const { id } = req.params;
               const student = await studentService.update(id, req.body);
               res.send({
                    message: "Data Updated",
                    success: true,
                    storedInfo: student
               });
          } catch (error) {
               res.status(500).send({ message: error.message, success: false });
          }
     }

     // DELETE /api/delete/:id
     async deleteStudent(req, res) {
          try {
               const { id } = req.params;
               const student = await studentService.delete(id);
               res.send({
                    message: "Data Delete",
                    success: true,
                    storedInfo: student
               });
          } catch (error) {
               res.status(500).send({ message: error.message, success: false });
          }
     }
}

export default new StudentController();
