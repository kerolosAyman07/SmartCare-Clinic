import { useEffect, useState } from "react";
import { BASE_URL } from "../../config";

const MyMedicalRecords = () => {

    const [records, setRecords] = useState([]);

    useEffect(() => {

        const getRecords = async () => {

            try {
                const token = localStorage.getItem("token");

                const user = JSON.parse(
                    localStorage.getItem("user")
                );

                const res = await fetch(
                    `${BASE_URL}/medical-records/${user._id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await res.json();

                if (data.success) {
                    setRecords(data.data);
                }

            } catch (err) {
                console.log(err);
            }
        };

        getRecords();

    }, []);

    return (
        <div className="max-w-[1000px] mx-auto p-5">
            <h2 className="text-3xl font-bold mb-8 text-headingColor">
                My Medical Records
            </h2>

            {records.length === 0 ? (

                <div className="bg-white shadow-md rounded-xl p-8 text-center">
                    <p className="text-lg text-textColor">
                        No medical records found
                    </p>
                </div>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {records.map((record) => (

                        <div
                            key={record._id}
                            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300">

                            <div className="flex items-center justify-between mb-4">

                                <h3 className="text-xl font-bold text-primaryColor">
                                    Dr. {record.doctor?.name}
                                </h3>
                                <span className="text-sm text-gray-500">
                                    {new Date(record.createdAt).toLocaleDateString()}
                                </span>

                            </div>

                            <div className="space-y-4">

                                <div>
                                    <h4 className="font-semibold text-headingColor mb-1">
                                        Diagnosis
                                    </h4>

                                    <p className="text-textColor">
                                        {record.diagnosis}
                                    </p>
                                </div>

                                <div>
                                    <h4 className="font-semibold text-headingColor mb-1">
                                        Medicines
                                    </h4>

                                    <p className="text-textColor">
                                        {record.medicines}
                                    </p>
                                </div>

                                <div>
                                    <h4 className="font-semibold text-headingColor mb-1">
                                        Notes
                                    </h4>

                                    <p className="text-textColor">
                                        {record.notes}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyMedicalRecords;