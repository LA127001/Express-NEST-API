import mongoose from "mongoose";
import studentSchema from "./student.schema.js";

const studentModel = mongoose.model('students', studentSchema);

export default studentModel;
