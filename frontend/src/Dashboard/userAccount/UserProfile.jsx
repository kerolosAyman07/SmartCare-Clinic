/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState, useContext } from 'react';
import uploadImageCloudinary from '../../utils/uploadCloudinary';
import { BASE_URL } from '../../config';
import { toast } from 'react-toastify';
import { HashLoader } from 'react-spinners';
import { authContext } from '../../context/AuthContext';


const Profile = ({ user }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    photo: null,
    gender: '',
    bloodType: '',
  });

  const navigate = useNavigate();
  const { dispatch } = useContext(authContext);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        password: '',
        photo: user.photo || '',
        gender: user.gender || '',
        bloodType: user.bloodType || '',
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileInputChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const data = await uploadImageCloudinary(file);

      setSelectedFile(data.url);

      setFormData({
        ...formData,
        photo: data.url,
      });

    } catch (err) {
      toast.error('Failed to upload image');
    }
  };

  const submitHandler = async (event) => {
    event.preventDefault();

    if (!user?._id) {
      toast.error("User data not loaded yet");
      return;
    }

    setLoading(true);

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${BASE_URL}/users/${user._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message);
      }

      toast.success(result.message);
      localStorage.setItem("user", JSON.stringify(result.data));

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: {
          user: result.data,
          token: localStorage.getItem("token"),
          role: result.data.role,
        },
      });
      navigate('/users/profile/me');

    } catch (err) {
      toast.error(err.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='mt-10'>
      <form onSubmit={submitHandler}>

        <div className='mb-5'>
          <input
            type='text'
            placeholder='Full Name'
            name='name'
            value={formData.name}
            onChange={handleInputChange}
            className='w-full pr-4 py-3 border-b border-solid border-[#0066ff61] focus:outline-none focus:border-b-primaryColor text-[19px] leading-7 text-headingColor rounded-md cursor-pointer'
            required/>
        </div>

        <div className='mb-5'>
          <input
            type='email'
            placeholder='Enter your email'
            name='email'
            value={formData.email}
            onChange={handleInputChange}
            className='w-full pr-4 py-3 border-b border-solid border-[#0066ff61] focus:outline-none focus:border-b-primaryColor text-[19px] leading-7 text-headingColor rounded-md cursor-pointer'
            required/>
        </div>

        <div className='mb-5'>
          <input
            type='password'
            placeholder='Password'
            name='password'
            value={formData.password}
            onChange={handleInputChange}
            className='w-full pr-4 py-3 border-b border-solid border-[#0066ff61] focus:outline-none focus:border-b-primaryColor text-[19px] leading-7 text-headingColor rounded-md cursor-pointer'/>
        </div>

        <div className='mb-5'>
          <input
            type='text'
            placeholder='Blood Type'
            name='bloodType'
            value={formData.bloodType}
            onChange={handleInputChange}
            className='w-full pr-4 py-3 border-b border-solid border-[#0066ff61] focus:outline-none focus:border-b-primaryColor text-[19px] leading-7 text-headingColor rounded-md cursor-pointer'
            required/>
        </div>

        <div className='mb-5 flex items-center gap-3'>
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
              className='absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer'/>

            <label
              htmlFor='customFile'
              className='absolute top-0 left-0 w-full h-full flex items-center px-[0.75rem] py-[0.375rem] text-[15px] leading-6 bg-[#0066ff46] text-headingColor font-semibold rounded-lg cursor-pointer'>
              Upload Photo
            </label>
          </div>
        </div>

        <div className='mt-7'>
          <button
            disabled={loading}
            type='submit'
            className='w-full bg-primaryColor text-white text-[18px] leading-[30px] rounded-lg px-4 py-3'>
            {loading ? <HashLoader size={35} color='#ffffff' /> : 'Update'}
          </button>
        </div>
        <div className='mt-5'>
          <Link to='/medical-records'>
            <button
              type='button'
              className='w-full text-[18px] leading-[30px] rounded-lg px-4 py-3 bg-transparent text-black border border-black mt-4 hover:bg-primaryColor hover:border-primaryColor hover:text-white'
            >
              My Medical Records
            </button>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Profile;