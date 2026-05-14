/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { AiOutlineDelete } from "react-icons/ai"
import uploadImageToCloudinary from "../../utils/uploadCloudinary"
import { BASE_URL, token } from "../../config";
import { toast } from "react-toastify";
import { HashLoader } from "react-spinners";

const Profile = ({doctorData}) => {

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        bio: '',
        gender: '',
        specialization: '',
        ticketPrice: 0,
        qualifications: [],
        experiences: [],
        timeSlots: [],
        about: '',
        photo: null,
    })

    useEffect(() => {
        setFormData({
            name: doctorData?.name,
            email: doctorData?.email,
            phone: doctorData?.phone,
            bio: doctorData?.bio,
            gender: doctorData?.gender,
            specialization: doctorData?.specialization,
            ticketPrice: doctorData?.ticketPrice,
            qualifications: doctorData?.qualifications,
            experiences: doctorData?.experiences,
            timeSlots: doctorData?.timeSlots,
            about: doctorData?.about,
            photo: doctorData?.photo,
        })
    }, [doctorData])

    const handleInputChange = e => {
        setFormData({...formData, [e.target.name]:e.target.value})
    }

    const handleFileInputChange = async event =>{
        const file = event.target.files[0]
        const data = await uploadImageToCloudinary(file)
        setFormData({...formData, photo:data?.url})
    }

    const updatePofileHandler = async e => {
        e.preventDefault()
        setLoading(true);

        try {
            const res = await fetch(`${BASE_URL}/doctors/${doctorData._id}`,{
                method: 'PUT',
                headers: {
                    'content-type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            })

            const result = await res.json()

            if(!res.ok){
                throw Error(result.message)
            }
            
            toast.success(result.message)

        } catch (error) {
            toast.error(error.message)
        }
        finally {
        setLoading(false)
        }
    }

    const addItem = (key, item) =>{
        setFormData(prevFormData => ({...prevFormData, [key]:[...prevFormData[key], item]}))
    }

    const handleReusableInputChangeFunc = (key, index, event)=>{
        const {name, value} = event.target
        setFormData(prevFormData => {
            const updateItems = [...prevFormData[key]]

            updateItems[index][name] = value

            return{
                ...prevFormData,
                [key]: updateItems,
            }
        })
    }

    const deleteItem = (key, index) => {
        setFormData(prevFormData => ({...prevFormData, [key]:prevFormData[key].filter((_,i)=> i != index)}))
    }

    const addQualification = e=>{
        e.preventDefault()

        addItem('qualifications', {
            startingDate:'', endingDate: '', degree: 'Magister', university: 'Arab Open University'
        })
    }

    const handleQualificationChange = (event,index)=>{
        handleReusableInputChangeFunc('qualifications', index, event)
    }

    const deleteQualification = (e, index) => {
        e.preventDefault()
        deleteItem('qualifications', index)
    }



    const addExperience = e=>{
        e.preventDefault()

        addItem('experiences', {
            startingDate:'', endingDate: '', position: 'Senior Surgeon', hospital: 'Elsalam Hospital'
        })
    }

    const handleExperienceChange = (event,index)=>{
        handleReusableInputChangeFunc('experiences', index, event)
    }

    const deleteExperience = (e, index) => {
        e.preventDefault()
        deleteItem('experiences', index)
    }


    const addTimeSlot = e=>{
        e.preventDefault()

        addItem('timeSlots', {
            day:'sunday', startingTime: '10:00', endingTime: '09:00'
        })
    }

    const handleTimeSlotChange = (event,index)=>{
        handleReusableInputChangeFunc('timeSlots', index, event)
    }

    const deleteTimeSlot = (e, index) => {
        e.preventDefault()
        deleteItem('timeSlots', index)
    }

    return (
        <div>
            <h2 className="text-headingColor font-bold text-[24px] leading-9 mb-10">Profile Information</h2>

            <form>
                <div className="mb-5">
                    <p className="form__label">Name:</p>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Full Name" className="form__input" />
                </div>

                <div className="mb-5">
                    <p className="form__label">Email:</p>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email" className="form__input" readOnly aria-readonly disabled='true'/>
                </div>

                <div className="mb-5">
                    <p className="form__label">Phone:</p>
                    <input type="number" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Phone Number" className="form__input"/>
                </div>

                <div className="mb-5">
                    <p className="form__label">Bio:</p>
                    <input type="text" name="bio" value={formData.bio} onChange={handleInputChange} placeholder="Bio" className="form__input" maxLength={100}/>
                </div>

                <div className="mb-5">
                    <div className="grid grid-cols-3 gap-5 mb-[30px]">
                        <div>
                            <p className="form__label">Gender:</p>
                            <select className="form__input py-4" name="gender" value={formData.gender} onChange={handleInputChange}>
                                <option value="">Select</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                        </div>

                        <div>
                            <p className="form__label">Specialization:</p>
                            <select className="form__input py-4" name="specialization" value={formData.specialization} onChange={handleInputChange}>
                                <option value="">Select</option>
                                <option value="Surgeon">Surgeon</option>
                                <option value="Neurologist">Neurologist</option>
                                <option value="Dermatologist">Dermatologist</option>
                                <option value="Dentist">Dentist</option>
                            </select>
                        </div>

                        <div>
                            <p className="form__label">Ticket Price:</p>
                            <input className="form__input py-3.5" type="number" placeholder="100" name="ticketPrice" value={formData.ticketPrice} onChange={handleInputChange}/>
                        </div>

                        
                    </div>
                    
                </div>

                <div className="mb-5">
                    <p className="form__label">Qualifications:</p>
                    {formData.qualifications?.map((item, index) =>
                        <div key={index}>
                            <div>
                                <div className="grid grid-cols-2 gap-5">
                                    <div>
                                        <p className="form__label">Starting Date:</p>
                                        <input className="form__input" type="date" name="startingDate" value={item.startingDate} onChange={e => handleQualificationChange(e, index)}/>
                                    </div>

                                    <div>
                                        <p className="form__label">Ending Date:</p>
                                        <input className="form__input" type="date" name="endingDate" value={item.endingDate} onChange={e => handleQualificationChange(e, index)}/>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-5 mt-3">
                                    <div>
                                        <p className="form__label">Degree:</p>
                                        <input className="form__input" type="text" name="degree" value={item.degree} placeholder="Degree" onChange={e => handleQualificationChange(e, index)}/>
                                    </div>

                                    <div>
                                        <p className="form__label">University:</p>
                                        <input className="form__input" type="text" name="university" value={item.university} placeholder="University" onChange={e => handleQualificationChange(e, index)}/>
                                    </div>
                                </div>

                                <button onClick={e => deleteQualification(e, index)} className="bg-red-600 p-2 rounded-full text-white text-[18px] mt-2 mb-[30px] cursor-pointer"><AiOutlineDelete/></button>
                            </div>
                        </div>
                    )}
                    <button onClick={addQualification} className="bg-black py-2 px-5 rounded text-white h-fit cursor-pointer">Add Qualifications</button>
                </div>

                <div className="mb-5">
                    <p className="form__label">Experiences:</p>
                    {formData.experiences?.map((item, index) =>
                        <div key={index}>
                            <div>
                                <div className="grid grid-cols-2 gap-5">
                                    <div>
                                        <p className="form__label">Starting Date:</p>
                                        <input className="form__input" type="date" name="startingDate" value={item.startingDate} onChange={e => handleExperienceChange(e, index)}/>
                                    </div>

                                    <div>
                                        <p className="form__label">Ending Date:</p>
                                        <input className="form__input" type="date" name="endingDate" value={item.endingDate} onChange={e => handleExperienceChange(e, index)}/>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-5 mt-3">
                                    <div>
                                        <p className="form__label">Position:</p>
                                        <input className="form__input" type="text" name="position" value={item.position} placeholder="Position" onChange={e => handleExperienceChange(e, index)}/>
                                    </div>

                                    <div>
                                        <p className="form__label">Hospital:</p>
                                        <input className="form__input" type="text" name="hospital" value={item.hospital} placeholder="Hospital" onChange={e => handleExperienceChange(e, index)}/>
                                    </div>
                                </div>

                                <button onClick={e => deleteExperience(e, index)} className="bg-red-600 p-2 rounded-full text-white text-[18px] mt-2 mb-[30px] cursor-pointer"><AiOutlineDelete/></button>
                            </div>
                        </div>
                    )}
                    <button onClick={addExperience} className="bg-black py-2 px-5 rounded text-white h-fit cursor-pointer">Add Experiences</button>
                </div>

                <div className="mb-5">
                    <p className="form__label">Time Slots:</p>
                    {formData.timeSlots?.map((item, index) =>
                        <div key={index}>
                            <div>
                                <div className="grid grid-cols-2 md:grid-cols-4 mb-[30px] gap-5">
                                    <div>
                                        <p className="form__label">Day:</p>
                                        <select className="form__input py-4" name="day" value={item.day} onChange={e => handleTimeSlotChange(e, index)}>
                                            <option value="">Select</option>
                                            <option value="saturday">Saturday</option>
                                            <option value="sunday">Sunday</option>
                                            <option value="monday">Monday</option>
                                            <option value="tuesday">Tuesday</option>
                                            <option value="wednesday">Wednesday</option>
                                            <option value="thursday">Thursday</option>
                                            <option value="friday">Friday</option>
                                        </select>
                                    </div>

                                    <div>
                                        <p className="form__label">Starting Time:</p>
                                        <input className="form__input" type="time" name="startingTime" value={item.startingTime} onChange={e => handleTimeSlotChange(e, index)}/>
                                    </div>

                                    <div>
                                        <p className="form__label">Ending Time:</p>
                                        <input className="form__input" type="time" name="endingTime" value={item.endingTime} onChange={e => handleTimeSlotChange(e, index)}/>
                                    </div>

                                    <div className="flex items-center" onClick={e => deleteTimeSlot(e, index)}>
                                        <button className="bg-red-600 p-2 rounded-full text-white text-[18px] mt-10 cursor-pointer"><AiOutlineDelete/></button>
                                    </div>
                                </div>
  
                            </div>
                        </div>
                    )}
                    <button onClick={addTimeSlot} className="bg-black py-2 px-5 rounded text-white h-fit cursor-pointer">Add TimeSlot</button>
                </div>

                <div className="mb-5">
                    <p className="form__label">About:</p>
                    <textarea className="form__input" name="about" rows={5} value={formData.about} placeholder="Write about you" onChange={handleInputChange}></textarea>
                </div>

                <div className="mb-5 flex items-center gap-3">
                    {formData.photo && (
                        <figure className='w-[60px] h-[60px] rounded-full border-2 border-solid border-primaryColor flex items-center justify-center'>
                            <img src={formData.photo} alt='' className='w-full rounded-full' />
                        </figure>
                    )}

                    <div className='relative w-[130px] h-[50px]'>
                        <input
                            type='file'
                            name='photo'
                            id='customFile'
                            onChange={handleFileInputChange}
                            accept='.jpg,.png'
                            className='absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer' />
                        <label
                            htmlFor='customFile'
                            className='absolute top-0 left-0 w-full h-full flex items-center px-[0.75rem] py-[0.375rem] text-[15px] leading-6 overflow-hidden bg-[#0066ff46] text-headingColor font-semibold rounded-lg truncate cursor-pointer'>
                            Upload Photo
                        </label>
                    </div>
                </div>
                <div className="mt-7">
                    <button type="submit" onClick={updatePofileHandler} disabled={loading} className="bg-primaryColor text-white text-[18px] leading-[30px] w-full py-3 px-4 rounded-lg">
                        {loading ? <HashLoader size={25} color="#fff" /> : "Update Profile"}
                    </button>
                </div>
            </form>
        </div>
    )
}
export default Profile;