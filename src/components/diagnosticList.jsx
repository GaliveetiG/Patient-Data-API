import React from 'react';


const diagnosticData= [
    {
      "name": "Hypertension",
      "description": "Chronic high blood pressure",
      "status": "Under Observation"
    },
    {
      "name": "Type 2 Diabetes",
      "description": "Insulin resistance and elevated blood sugar",
      "status": "Cured"
    },
    {
      "name": "Asthma",
      "description": "Recurrent episodes of bronchial constriction",
      "status": "Inactive"
    },
    {
        "name": "Hypertension",
        "description": "Chronic high blood pressure",
        "status": "Under Observation"
      },
      {
        "name": "Type 2 Diabetes",
        "description": "Insulin resistance and elevated blood sugar",
        "status": "Cured"
      },
      {
        "name": "Asthma",
        "description": "Recurrent episodes of bronchial constriction",
        "status": "Inactive"
      },
      {
        "name": "Hypertension",
        "description": "Chronic high blood pressure",
        "status": "Under Observation"
      },
      {
        "name": "Type 2 Diabetes",
        "description": "Insulin resistance and elevated blood sugar",
        "status": "Cured"
      },
      {
        "name": "Asthma",
        "description": "Recurrent episodes of bronchial constriction",
        "status": "Inactive"
      }   
];


const DiagnosticList = () => {
  return (
    <div className='flex flex-col gap-3 bg-white text-[#072635] rounded-lg shadow-sm p-2 overflow-auto custom-scrollbar'>
        <h1 className='font-medium text-lg'>Diagnostic List</h1>
        <div className='flex flex-row justify-between items-center p-2 rounded-[24px] bg-[#F6F7F8] font-medium'>
            <div className='text-left'>Problem/Diagnosis</div>
            <div className='text-left'>Description</div>
            <div className='text-left'>Status</div>
        </div>
        <div className='flex flex-col gap-2 overflow-auto custom-scrollbar'>
            {diagnosticData.map((d,idx) => (
                <div key={idx} className='flex flex-row justify-between items-center p-2'>
                    <p>{d.name}</p>
                    <p>{d.description}</p>
                    <p>{d.status}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default DiagnosticList