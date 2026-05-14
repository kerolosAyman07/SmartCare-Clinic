/* eslint-disable react-hooks/rules-of-hooks */
import { useEffect, useState } from "react";

const userFetchData = (url) => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("token");
      console.log("TOKEN:", token);

      try {
        const res = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log("STATUS:", res.status);
        const result = await res.json();
        console.log("RESULT:", result);

        if (!res.ok) {
          throw new Error(result.message);
        }

        setData(result.data);
      } catch (err) {
        setError(err.message);
      }

      setLoading(false);
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};

export default userFetchData;