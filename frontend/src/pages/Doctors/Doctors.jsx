import DoctorCard from './../../components/Doctors/DoctorCard';
import { BASE_URL } from '../../config';
import userFetchData from '../../hooks/userFetchData';
import Loader from '../../components/Loader/Loading';
import Error from '../../components/Error/Error';
import { useEffect, useState } from 'react';

const Doctors = () => {
  const [query, setQuery] = useState('')
  const [debounceQuery, setDebounceQuery] = useState('')

  useEffect(() => {
    const timeout = setTimeout(()=>{
      setDebounceQuery(query)
    },700)

    return () => clearTimeout(timeout)

  },[query])

  const handleSearch = () =>{
    setQuery(query.trim())
    console.log('handle Search')
  }

  const { data: doctors, loading, error } = userFetchData(`${BASE_URL}/doctors?query=${debounceQuery}`);
  console.log(doctors)

  return (
    <>
      <section className='bg-[#ebf3fc]'>
        <div className="container text-center">
          <h2 className='heading'>Find a Doctor</h2>
          <div className='max-w-[570px] mt-[30px] mx-auto bg-slate-200 rounded-md flex items-center justify-between'>
            <input type="search"
                   className='py-4 pl-4 pr-2 bg-transparent w-full focus:outline-none cursor-pointer text-textColor'
                   placeholder='Search doctor by name or specification'
                   value={query}
                   onChange={e => setQuery(e.target.value)}/>
            <button className='btn mt-0 rounded-none rounded-r-md' onClick={handleSearch}>Search</button>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          {loading && <Loader />}
          {error && <Error />}
          {!loading && !error && (
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
              {doctors?.length > 0 ? (
                doctors.map((doctor) => (<DoctorCard key={doctor._id} doctor={doctor} />))) : (<p>No doctors found</p>)
              }
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Doctors;