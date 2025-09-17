import React, { useEffect, useState } from 'react';
import searchIcon from "../assets/search_FILL0_wght300_GRAD0_opsz24@2x.png";
import hamburgerIcon from "../assets/more_vert_FILL0_wght300_GRAD0_opsz24@2x.png";

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const username = process.env.REACT_APP_API_USERNAME;
      const password = process.env.REACT_APP_API_PASSWORD;
      const url = process.env.REACT_APP_API_URL;
      const credentials = btoa(`${username}:${password}`);

      try {
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Authorization": `Basic ${credentials}`,
            "Content-Type": "application/json"
          }
        });

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await response.json();
        setPatients(data);
        setLoading(false);
        console.log(data)
      } catch (err) {
        setError(err.message);
        setLoading(false);
        console.log(err)
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex flex-col gap-5 w-full h-full p-3 rounded-[16px] shadow bg-white border border-white overflow-hidden">
      <div className="flex flex-row justify-between items-center">
        <h2 className="text-[#072635] font-bold text-[20px]">Patients</h2>
        <img src={searchIcon} alt="Search" className="object-contain w-4 h-4" />
      </div>
      
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <div className="flex flex-col flex-grow overflow-auto custom-scrollbar">
          {patients && patients.map((p, idx) => (
            <div
              key={idx}
              className={`${p.name ==="Jessica Taylor" ? "bg-[#D8FCF7] w-full" : ""} flex flex-row w-full justify-between items-center p-3`}
            >
              <div className="flex flex-row gap-2 items-center">
                <img
                  src={p.profile_picture}
                  alt={p.name}
                  className="object-contain w-[40px] h-[40px]"
                />
                <div className="flex flex-col">
                  <h2 className="text-[16px] text-[#072635] font-semibold">{p.name}</h2>
                  <p className="text-[#707070] font-medium text-[10px]">{p.gender}, {p.age}</p>
                </div>
              </div>
              <img
                src={hamburgerIcon}
                alt="hamburger"
                className="object-contain w-3 h-3 rotate-90"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Patients;
