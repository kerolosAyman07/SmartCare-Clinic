import Loader from "../../components/Loader/Loading"
import Error from "../../components/Error/Error"
import useGetProfile from "../../hooks/userFetchData"
import { BASE_URL } from "../../config"
import Tabs from "./Tabs"
import { useState } from "react"
import DoctorAbout from './../../pages/Doctors/DoctorAbout'
import DoctorProfile from "./DoctorProfile"
import Appointments from "./Appointments"
import { FaInfoCircle } from "react-icons/fa";
import { FaStar } from "react-icons/fa";

const Dashboard = () => {

  const { data, loading, error } = useGetProfile(`${BASE_URL}/doctors/profile/me`)
  const [tab, setTab] = useState('overview')
  console.log(data?.isApproved)

  return (
    <section>
      <div className="max-w-[1170px] px-5 mx-auto">
        {loading && !error && <Loader />}
        {error && !loading && <Error />}

        {!loading && !error && (
          <>
            <div className="grid lg:grid-cols-3 gap-[30px] lg:gap-[50px]">
              <Tabs tab={tab} setTab={setTab} />
              <div className="lg:col-span-2">
                {data?.isApproved === 'pending' && (
                  <div className="flex p-4 mb-4 text-yellow-800 bg-yellow-50 rounded-lg">
                    <FaInfoCircle className="w-5 h-5 flex" />
                    <span className="sr-only">Info</span>
                    <div className="ml-3 text-sm font-medium">To get approval please complete your profile. we&apos;ll review manually and approve within 3 days.</div>
                  </div>
                )}
                <div className="mt-8">
                  {tab === 'overview' && <div>
                    <div className="flex items-center gap-4 mb-10">
                      <figure className="max-w-[200px] max-h-[200px]"><img src={data?.photo} alt="" className="w-full rounded-2xl"/></figure>
                      <div>
                        <span className="bg-[#CCF0F3] text-irisBlueColor py-1 px-4 lg:py-2 lg:px-4 rounded texr-[12px] leading-4 lg:text-[16px] lg:leading-6 font-semibold">{data.specialization}</span>
                        <h3 className="text-[22px] mt-3 leading-9 font-bold text-headingColor">{data.name}</h3>
                        <div className="flex items-center gap-[6px]">
                          <span className="flex items-center gap-[6px] text-headingColor text-[14px] leading-5 lg:text-[16px] font-semibold">
                            <FaStar className="text-yellow-400 w-5 h-5" />
                          </span>
                          <span className="text-headingColor text-[14px] leading-5 lg:text-[16px] lg:leading-6 font-semibold">
                            ({data.totalRating})
                          </span>
                        </div>
                        <p className="text__para font-[15px] lg:max-w-[360px] leading-6">{data?.bio}</p>
                      </div>
                    </div>
                    <DoctorAbout 
                        name={data.name} 
                        about={data.about} 
                        qualifications={data.qualifications} 
                        experiences={data.experiences}/>
                    </div>}
                  {tab === 'appointments' && <Appointments  appointments={data.appointments}/>}
                  {tab === 'settings' && <DoctorProfile doctorData={data}/>}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

    </section>
  )
}

export default Dashboard