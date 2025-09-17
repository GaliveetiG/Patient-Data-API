import React from 'react';
import genderIcon from "../assets/FemaleIcon@2x.png";
import phoneIcon from "../assets/PhoneIcon@2x.png";
import secureIcon from "../assets/InsuranceIcon@2x.png";
import birthIcon from "../assets/BirthIcon@2x.png";



const PatientCard = () => {
  return (
    <div className='flex flex-col p-2 gap-2 w-full bg-white rounded-[16px] shadow'>
        <div className='flex flex-col gap-2 justify-center items-center'>
            <img src="https://fedskillstest.ct.digital/4.png" alt="Jessica" className='w-[120px] h-[120px] object-contain'/>
            <h1 className='text-[#072635] font-medium text-xl'>Jessica Taylor</h1>
        </div>
        <div className='flex flex-row gap-3 items-center pl-3'>
            <img src={birthIcon} alt="gender" className='w-10 h-10 object-contain'/>
            <div className='flex flex-col'>
                <h3 className='text-[#072635] font-normal'>Date of birth</h3>
                <h3 className='text-[#072635] font-medium'>August 23, 1996</h3>
            </div>
        </div>
        <div className='flex flex-row gap-3 items-center pl-3'>
            <img src={genderIcon} alt="gender" className='w-10 h-10 object-contain'/>
            <div className='flex flex-col'>
                <h3 className='text-[#072635] font-normal'>Gender</h3>
                <h3 className='text-[#072635] font-medium'>Female</h3>
            </div>
        </div>
        <div className='flex flex-row gap-3 items-center pl-3'>
            <img src={phoneIcon} alt="gender" className='w-10 h-10 object-contain'/>
            <div className='flex flex-col'>
                <h3 className='text-[#072635] font-normal'>Contact Info</h3>
                <h3 className='text-[#072635] font-medium'>(415) 555-1234</h3>
            </div>
        </div>
        <div className='flex flex-row gap-3 items-center pl-3'>
            <img src={phoneIcon} alt="gender" className='w-10 h-10 object-contain'/>
            <div className='flex flex-col'>
                <h3 className='text-[#072635] font-normal'>Emergency Contacts</h3>
                <h3 className='text-[#072635] font-medium'>(415) 555-5678</h3>
            </div>
        </div>
        <div className='flex flex-row gap-3 items-center pl-3'>
            <img src={secureIcon} alt="gender" className='w-10 h-10 object-contain'/>
            <div className='flex flex-col'>
                <h3 className='text-[#072635] font-normal'>Insurance Provider</h3>
                <h3 className='text-[#072635] font-medium'>Sunrise Health Assurance</h3>
            </div>
        </div>
        <div className='flex w-full justify-center items-center mt-2 '>
            <button className='bg-[#01F0D0] rounded-[36px] px-4 py-2 text-[#072635] font-medium'>
                Show all information
            </button>
        </div>
    </div>
  )
}

export default PatientCard;