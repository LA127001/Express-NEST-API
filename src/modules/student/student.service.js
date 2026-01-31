import studentModel from './student.model.js';

class StudentService {
     // Get all students
     async findAll() {
          return await studentModel.find();
     }

     // Get student by ID
     async findById(id) {
          return await studentModel.findById(id);
     }

     // Create new student
     async create(createStudentDto) {
          const { name, age, email } = createStudentDto;

          // Validation
          if (!name || !age || !email) {
               throw new Error("Missing required fields: name, age, email");
          }

          return await studentModel.create(createStudentDto);
     }

     // Update student
     async update(id, updateStudentDto) {
          return await studentModel.findByIdAndUpdate(id, updateStudentDto, { new: true });
     }

     // Delete student
     async delete(id) {
          return await studentModel.findByIdAndDelete(id);
     }
}

export default new StudentService();
