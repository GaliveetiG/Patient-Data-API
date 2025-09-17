import React from 'react';
import downloadIcon from "../assets/download_FILL0_wght300_GRAD0_opsz24 (1)@2x.png";

const labResultsData = ["Blood Tests", "CTScans","Radiology Reports","X-Rays","Urine Test","Blood Tests", "CTScans","Radiology Reports","X-Rays","Urine Test"]
const LabResults = () => {
  return (
    <div className='flex flex-col gap-3 p-4 rounded-[16px] shadow bg-white text-[#072635] w-full h-[300px] overflow-auto'>
        <h2 className='font-semibold text-lg'>lab Results</h2>
        <div className='flex flex-col gap-2 overflow-auto custom-scrollbar'>
            {labResultsData.map((l,idx) => (
                <div key={idx} className={`${l === "CTScans" ? "bg-[#F6F7F8] flex flex-row":""}flex flex-row justify-between items-center px-3 w-full py-2 rounded-lg`}>
                    <h2 className='font-medium'>{l}</h2>
                    <img src={downloadIcon} alt="download" className='w-5 h-5 object-contain'/>
                </div>
            ))}
        </div>
    </div>
  )
}

export default LabResults