import { BiMenu } from 'react-icons/bi';
import { authContext } from '../../context/AuthContext';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { BASE_URL, token } from '../../config';

const Tabs = ({ tab, setTab }) => {

  const {dispatch, user} = useContext(authContext)
  const navigate = useNavigate()
  

  const handleLogout = () => {
    localStorage.clear()
    dispatch({type:'LOGOUT'})
    navigate('/')
  }

   const handleDelete = async () => {
       const token = localStorage.getItem("token");
        try {
            if (!window.confirm("Are you sure?")) return;
            const res = await fetch(`${BASE_URL}/doctors/${user._id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }
            
            toast.success("Account deleted");

            localStorage.removeItem("token");
            window.location.href = "/";
        } catch (err) {
            toast.error(err.message);
        }
    };

  
  return (
    <div>
      <span className='lg:hidden'>
        <BiMenu className="w-6 h-6 cursor-pointer"/>
      </span>

      <div className="hidden lg:flex flex-col p-[30px] bg-white shadow-md border border-solid items-center h-max rounded-lg gap-3">
        
        <button
          onClick={() => setTab('overview')}
          className={`${tab === 'overview' ? 'text-primaryColor bg-indigo-100 border-none' : 'text-headingColor bg-transparent'} w-full btn mt-0 rounded-md`}>
          Overview
        </button>

        <button
          onClick={() => setTab('appointments')}
          className={`${tab === 'appointments' ? 'text-primaryColor bg-indigo-100 border-none' : 'text-headingColor bg-transparent'} w-full btn mt-0 rounded-md`}>
          Appointments
        </button>

        <button
          onClick={() => setTab('settings')}
          className={`${tab === 'settings' ? 'text-primaryColor bg-indigo-100 border-none' : 'text-headingColor bg-transparent'} w-full btn mt-0 rounded-md`}>
          Profile
        </button>

        <div className="mt-[100px] w-full">
          <button className="w-full bg-black text-white p-[16px] leading-7 rounded-md" onClick={handleLogout}>Logout</button>
          <button className="w-full bg-red-500 text-white mt-4 p-[16px] leading-7 rounded-md" onClick={handleDelete}>Delete Account</button>
        </div>

      </div>
    </div>
  );
};

export default Tabs;