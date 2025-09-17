import React from 'react';
import logo from "../assets/TestLogo@2x.png";
import homeIcon from "../assets/home_FILL0_wght300_GRAD0_opsz24.svg";
import patientIcon from "../assets/group_FILL0_wght300_GRAD0_opsz24.svg";
import scheduleIccon from "../assets/calendar_today_FILL0_wght300_GRAD0_opsz24.svg";
import messageIcon from "../assets/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg";
import transactionsIcon from "../assets/credit_card_FILL0_wght300_GRAD0_opsz24.svg";
import seniorDoctorIcon from "../assets/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc@2x.png";
import settingsIcon from "../assets/settings_FILL0_wght300_GRAD0_opsz24.svg";
import hamBurgerIcon from "../assets/more_vert_FILL0_wght300_GRAD0_opsz24@2x.png";


const navLinks = [
    {
        title:"Overview",
        icon:homeIcon,
    },
    {
        title:"Patients",
        icon:patientIcon,
    },
    {
        title:"Messages",
        icon:messageIcon,
    },
    {
        title:"Schedule",
        icon:scheduleIccon,
    },
    {
        title:"Transactions",
        icon:transactionsIcon,
    },
];

const Navbar = () => {
  return (
    <nav className='flex flex-row justify-between items-center rounded-[36px] border border-white bg-white px-4 py-2 shadow'>

        <div className=''>
            <img src={logo} alt="Tech care logo" className='object-contain w-[150px] h-[40px]'/>
        </div>
        <div>
            <ul className='flex flex-row gap-5 text-black font-medium text-[16px]'>
                {navLinks.map((n,idx) => (
                    <li key={idx} className={`${n.title === "Patients" ? "bg-[#01F0D0]" : ""} flex flex-row gap-2 items-center px-4 py-2 rounded-[20px] cursor-pointer`}
>
                        <img src={n.icon} alt={`${n.title} Icon`}/>
                        <h3>
                            {n.title}
                        </h3>
                    </li>
                ))}
            </ul>
        </div>
        <div className='flex flex-row gap-3 items-center'>
            <img src={seniorDoctorIcon} alt='Profile' className='w-[45px] h-[45px] object-contain'/>
            <div className='flex flex-col gap-1'>
                <h2 className='text-black font-medium text-sm'>Dr. Jose Simmons</h2>
                <h2 className='text-[#707070] font-normal text-[10px]'>General Practitioner</h2>
            </div>
            <div className='w-[2px] h-full py-5 bg-gray-400'></div>
            <img src={settingsIcon} alt='settings' className='object-contain'/>
            <img src={hamBurgerIcon} alt='hamburger' className='object-contain w-4 h-4'/>
        </div>
    </nav>
  )
}

export default Navbar