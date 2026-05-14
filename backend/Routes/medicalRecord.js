import express from "express";

import {
  createMedicalRecord,
  getPatientRecords,
} from "../Controllers/medicalRecordController.js";

import {
  authenticate,
  restrict,
} from "../auth/verifyToken.js";

const router = express.Router();

router.post(
  "/create",
  authenticate,
  restrict("doctor"),
  createMedicalRecord
);

router.get(
  "/:patientId",
  authenticate,
  getPatientRecords
);

export default router;