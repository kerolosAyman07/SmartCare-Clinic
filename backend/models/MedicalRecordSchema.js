import mongoose from "mongoose";

const medicalRecordSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Types.ObjectId,
    ref: "User",
    required: true,
  },

  doctor: {
    type: mongoose.Types.ObjectId,
    ref: "Doctor",
    required: true,
  },

  diagnosis: {
    type: String,
    required: true,
  },

  medicines: {
    type: String,
  },

  notes: {
    type: String,
  },

  nextAppointment: {
    type: Date,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("MedicalRecord", medicalRecordSchema);