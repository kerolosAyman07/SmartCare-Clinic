/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { BsArrowRight } from "react-icons/bs";
import { FaStar } from "react-icons/fa";

const DoctorCard = ({ doctor }) => {

  const { 
    name,
    avgRating,
    totalRating,
    photo,
    specialization,
    experiences,
    } = doctor;

  return (
    <div className="p-3 lg:p-5 border border-solid rounded-lg hover:shadow-2xl transition-all duration-300 ease-in-out">
      <div>
        <img src={photo} className="w-full" alt={name} />
      </div>
      <h2 className="text-[18px] leading-[30px] lg:text-[26px] lg:leading-9 text-headingColor font-[700] mt-3 lg:mt-5">{name}</h2>
      <div className="mt-2 lg:mt-4 flex items-center justify-between">
        <span className='bg-[#CCF0F3] text-irisBlueColor py-1 px-2 lg:py-2 lg:px-6 text-[12px] leading-4 lg:text-[16px] lg:leading-7 font-semibold rounded'>{specialization}</span>
        <div className='flex items-center gap-[6px]'>
            <span className='flex items-center gap-[6px] text-[14px] leading-6 lg:text-[16px] lg:leading-7 font-semibold text-headingColor'>
                <FaStar className="text-yellow-400 w-5 h-5" /> {avgRating}
            </span>
            <span className='text-[14px] leading-6 lg:text-[16px] lg:leading-7 font-[400] text-textColor'>({totalRating})</span>
        </div>
      </div>
      <div className='mt-[18px] lg:mt-5 flex items-center justify-between'>
        <div>
            <p className='text-[14px] leading-6 font-[400] text-textColor'>At {experiences && experiences[0]?.hospital}</p>
        </div>
        <Link to={`/doctors/${doctor._id}`} className='w-[44px] h-[44px] rounded-full border border-solid border-[#181A1E] flex items-center justify-center group hover:bg-primaryColor hover:border-none'>
            <BsArrowRight className=' h-5 w-6 group-hover:text-white'/>
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;