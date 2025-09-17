import React from 'react';
import Navbar from './components/Navbar';
import Patients from './components/patients';
import DiagnosisHistoryChart from './components/diagnosisHistoryChart';
import DiagnosticList from './components/diagnosticList';
import PatientCard from './components/patientCard';
import LabResults from './components/labResults';


const App = () => {
  return (
    <div className='flex flex-col w-full h-screen p-3'>
      <Navbar />
      <div className='flex flex-row gap-4 w-full h-full mt-3 mb-3'>
        <div className='w-[25%] h-full'>
          <Patients />
        </div>
        <div className='w-[45%] flex flex-col gap-3'>
          <DiagnosisHistoryChart/> 
          <DiagnosticList/>
        </div>
        <div className='flex flex-col w-[30%] h-full gap-3'>
          <PatientCard/>
          <LabResults/>
        </div>
      </div>
    </div>
  )
}

export default App;