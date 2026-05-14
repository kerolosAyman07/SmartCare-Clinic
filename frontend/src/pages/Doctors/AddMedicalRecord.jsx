import { useState } from "react";
import { useParams } from "react-router-dom";
import { createMedicalRecord } from "../../components/Services/MedicalRecordsServices/medicalRecordService.js";

const AddMedicalRecord = () => {

    const { id } = useParams();

    const [formData, setFormData] = useState({
        diagnosis: "",
        medicines: "",
        notes: "",
    });

    const handleInputChange = e => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            const medicalRecordData = {
                patient: id,
                diagnosis: formData.diagnosis,
                medicines: formData.medicines,
                notes: formData.notes,
            };
            console.log(token);
            const res = await createMedicalRecord(
                medicalRecordData,
                token
            );

            if (res.success) {
                alert("Medical record added successfully");
            }

        } catch (err) {

            alert("Something went wrong");

        }

        
    };

    return (
        <div className="max-w-[600px] mx-auto p-5">

            <h2 className="text-2xl font-bold mb-5">
                Add Medical Record
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="diagnosis"
                    placeholder="Diagnosis"
                    className="w-full p-3 border rounded mb-4"
                    onChange={handleInputChange}
                />

                <input
                    type="text"
                    name="medicines"
                    placeholder="Medicines"
                    className="w-full p-3 border rounded mb-4"
                    onChange={handleInputChange}
                />

                <textarea
                    name="notes"
                    placeholder="Notes"
                    className="w-full p-3 border rounded mb-4"
                    onChange={handleInputChange}
                />

                <button
                    type="submit"
                    className="bg-primaryColor text-white px-5 py-3 rounded"
                >
                    Save Record
                </button>

            </form>
        </div>
    );
};

export default AddMedicalRecord;