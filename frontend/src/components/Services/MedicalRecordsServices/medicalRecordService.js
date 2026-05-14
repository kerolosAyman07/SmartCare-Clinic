import { BASE_URL } from "../../../config";

export const createMedicalRecord = async (
  data,
  token
) => {

  const res = await fetch(
    `${BASE_URL}/medical-records/create`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify(data),
    }
  );

  return await res.json();
};