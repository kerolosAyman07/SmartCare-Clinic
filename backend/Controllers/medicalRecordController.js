import MedicalRecord from "../models/MedicalRecordSchema.js";

export const createMedicalRecord = async (req, res) => {
  try {

    const newRecord = new MedicalRecord({
      ...req.body,
      doctor: req.userId,
    });

    const savedRecord = await newRecord.save();

    res.status(200).json({
      success: true,
      message: "Medical record added successfully",
      data: savedRecord,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });console.log(req.body)

  }
};


export const getPatientRecords = async (req, res) => {

  try {

    const records = await MedicalRecord.find({
      patient: req.params.patientId,
    })
      .populate("doctor", "name specialization")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: records,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};