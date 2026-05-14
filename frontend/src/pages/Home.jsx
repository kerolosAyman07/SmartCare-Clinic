import heroImg01 from '../assets/images/hero-img01.png';
import heroImg02 from '../assets/images/hero-img02.png';
import heroImg03 from '../assets/images/hero-img03.png';
import icon01 from '../assets/images/icon01.png';
import icon02 from '../assets/images/icon02.png';
import icon03 from '../assets/images/icon03.png';
import featureImg from '../assets/images/feature-img.jpg';
import avatarIcon from '../assets/images/avatar-icon.png';
import faqImg from '../assets/images/faq-img.jpg';
import { Link } from "react-router-dom";
import { BsArrowRight } from "react-icons/bs";
import About from '../components/About/About';
import ServiceList from '../components/Services/ServiceList';
import DoctorList from '../components/Doctors/DoctorList';
import FaqList from '../components/Faq/FaqList';
import Testimonial from '../components/Testimonial/Testimonial';
import { motion } from "framer-motion";
import { HiVideoCamera } from "react-icons/hi";

const Home = () => {
  return <>
    {/*             home section             */}
    <>
      <section className='hero__section pt-[60px] 2xl:h-[800px]'>
        <div className='container'>
          <div className='flex flex-col lg:flex-row gap-[90px] items-center justify-between'>
            {/*             home right content             */}
            <div>
              <div className='lg:w-[570px]'>
                <motion.h1
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className='text-[36px] leading-[46px] text-headingColor font-[800] md:text-[60px] md:leading-[70px]'
                >
                  We help patients live a healthy, longer life.
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className='text__para'>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt sequi necessitatibus possimus fugit illum, minima repellendus. Incidunt sequi necessitatibus possimus fugit illum, minima.
                </motion.p>
                <Link to="/doctors">
                  <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className='btn'>
                    Request an Appointment
                  </motion.button>
                </Link>
              </div>

              {/*             home counter             */}
              <div className='mt-[30px] lg:mt-[70px] flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-[30px]'>
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}>
                  <h2 className='text-[36px] leading-[56px] lg:text-[44px] lg:leading-[54px] font-[700] text-headingColor'>30+</h2>
                  <span className='w-[100px] h-2 bg-yellowColor rounded-full block mt-[-14px]'></span>
                  <p className='text__para'>Years of Experience</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}>
                  <h2 className='text-[36px] leading-[56px] lg:text-[44px] lg:leading-[54px] font-[700] text-headingColor'>15+</h2>
                  <span className='w-[100px] h-2 bg-purpleColor rounded-full block mt-[-14px]'></span>
                  <p className='text__para'>Clinic Location</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}>
                  <h2 className='text-[36px] leading-[56px] lg:text-[44px] lg:leading-[54px] font-[700] text-headingColor'>100+</h2>
                  <span className='w-[100px] h-2 bg-irisBlueColor rounded-full block mt-[-14px]'></span>
                  <p className='text__para'>Patient Satisfaction</p>
                </motion.div>

              </div>
            </div>

            {/*             home left images             */}
            <div className='flex gap-[30px] justify-end'>
              <div>
                <motion.img
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className='w-full'
                  src={heroImg01}
                  alt=""
                />
              </div>

              <div className='mt-[30px]'>
                <motion.img
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className='w-full mb-[30px]'
                  src={heroImg02}
                  alt=""
                />

                <motion.img
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className='w-full'
                  src={heroImg03}
                  alt=""
                />
              </div>
            </div>

          </div>
        </div>
      </section>


      {/*             home section end            */}
      <section>
        <div className="container">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className='lg:w-[470px] mx-auto'>
            <h2 className='heading text-center'>Providing the best medical services</h2>
            <p className='text__para text-center'>
              World-class care for everyone. Our health System offers unmatched, expert health care.
            </p>
          </motion.div>

          <div className='flex flex-wrap items-center justify-between flex-col md:flex-row gap-5 lg:gap-[30px] mt-[30px] lg:mt-[55px]'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-[30px] mt-[30px] lg:mt-[55px]'>
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                viewport={{ once: true }}
                className='py-[30px] px-5 border border-solid hover:shadow-xl rounded-lg transition-all duration-300 ease-in-out'>
                <div className='flex items-center justify-center'>
                  <img src={icon01} alt="" />
                </div>
                <div className='mt-[30px]'>
                  <h2 className='text-[26px] leading-9 text-headingColor font-[700] text-center'>Find a Doctor</h2>
                  <p className='text-[16px] leading-7 text-textColor font-[400] mt-4 text-center'>
                    World-class care for everyone. Our health System offers unmatched, expert health care.
                  </p>
                  <Link to='/doctors' className='w-[44px] h-[44px] rounded-full border border-solid border-[#181A1E] mt-[30px] mx-auto flex items-center justify-center group hover:bg-primaryColor hover:border-none'>
                    <BsArrowRight className='h-5 w-6 group-hover:text-white' />
                  </Link>
                </div>
              </motion.div>


              <motion.div
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                viewport={{ once: true }}
                className='py-[30px] px-5 border border-solid hover:shadow-xl rounded-lg transition-all duration-300 ease-in-out'>
                <div className='flex items-center justify-center'>
                  <img src={icon02} alt="" />
                </div>
                <div className='mt-[30px]'>
                  <h2 className='text-[26px] leading-9 text-headingColor font-[700] text-center'>Find a Location</h2>
                  <p className='text-[16px] leading-7 text-textColor font-[400] mt-4 text-center'>
                    World-class care for everyone. Our health System offers unmatched, expert health care.
                  </p>
                  <Link to='/doctors' className='w-[44px] h-[44px] rounded-full border border-solid border-[#181A1E] mt-[30px] mx-auto flex items-center justify-center group hover:bg-primaryColor hover:border-none'>
                    <BsArrowRight className='h-5 w-6 group-hover:text-white' />
                  </Link>
                </div>
              </motion.div>


              <motion.div
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                viewport={{ once: true }}
                className='py-[30px] px-5 border border-solid hover:shadow-xl rounded-lg transition-all duration-300 ease-in-out'>
                <div className='flex items-center justify-center'>
                  <img src={icon03} alt="" />
                </div>
                <div className='mt-[30px]'>
                  <h2 className='text-[26px] leading-9 text-headingColor font-[700] text-center'>Book Appointment</h2>
                  <p className='text-[16px] leading-7 text-textColor font-[400] mt-4 text-center'>
                    World-class care for everyone. Our health System offers unmatched, expert health care.
                  </p>
                  <Link to='/doctors' className='w-[44px] h-[44px] rounded-full border border-solid border-[#181A1E] mt-[30px] mx-auto flex items-center justify-center group hover:bg-primaryColor hover:border-none'>
                    <BsArrowRight className='h-5 w-6 group-hover:text-white' />
                  </Link>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/*             about section             */}
      <About />

      {/*             services section              */}
      <section>
        <div className="container">
          <motion.div
            className='xl:w-[470px] mx-auto'
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}>
            <motion.h2
              className='heading text-center'
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}>
              Our medical services
            </motion.h2>

            <motion.p
              className='text__para text-center'
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}>
              World-class care for everyone. Our health System offers unmatched, expert health care.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}>
            <ServiceList />
          </motion.div>

        </div>
      </section>

      {/*             feature section              */}
      <section className='bg-[#ebf3fc]'>
        <div className="container">
          <div className="flex items-center justify-between flex-col lg:flex-row">

            {/* feature content */}
            <motion.div
              className="xl:w-[670px]"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}>
              <motion.h2
                className='heading'
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}>
                Get virtual treatment <br /> anytime.
              </motion.h2>

              <motion.ul
                className="pl-4"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}>
                <li className='text__para'>1. Schedule the appointment directly.</li>
                <li className='text__para'>2. Search for your physician here, and contact their office.</li>
                <li className='text__para'>3. View our physicians who are accepting new patients.</li>
              </motion.ul>

              <motion.div
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}>
                <Link to='/'><button className='btn'>Learn More</button></Link>
              </motion.div>
            </motion.div>

            {/* feature img */}
            <motion.div
              className="relative z-10 xl:w-[770px] flex items-end mt-[50px] lg:mt-0"
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }} >
              <img src={featureImg} className='rounded-2xl' alt="" />

              {/* card */}
              <motion.div
                className="w-[150px] lg:w-[248px] bg-white absolute bottom-[50px] left-0 md:bottom-[100px] md:left-5 z-20 p-2 pb-3 lg:pt-4 lg:px-4 lg:pb-[26px] rounded-[10px]"
                initial={{ scale: 0.7, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                viewport={{ once: true }}>
                <div className="flex items-center justify-between">
                  <div className='flex items-center gap-[6px] lg:gap-3'>
                    <p className='text-[10px] lg:text-[14px] text-headingColor font-[600]'>Tue, 24</p>
                    <p className='text-[10px] lg:text-[14px] text-textColor'>10:00AM</p>
                  </div>
                  <span className='w-5 h-5 lg:w-[34px] lg:h-[34px] flex items-center justify-center bg-yellowColor rounded-lg'>
                     <HiVideoCamera className="text-white w-4 h-4 lg:w-6 lg:h-6" />
                  </span>
                </div>

                <div className='flex items-center gap-[6px] lg:gap-[10px] mt-2'>
                  <img src={avatarIcon} alt="" />
                  <h4 className='text-[10px] lg:text-[16px] font-[700] text-headingColor'>
                    Ayman Elsaadny
                  </h4>
                </div>
                <div className='w-[65px] lg:w-[96px] bg-[#CCF0F3] py-1 px-2 text-[8px] lg:text-[12px] text-irisBlueColor rounded-full font-[500] mt-2'>
                  Consultation
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/*             doctors section              */}
      <section>
        <div className="container">
          {/* title */}
          <motion.div
            className='xl:w-[470px] mx-auto'
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}>
            <motion.h2
              className='heading text-center'
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}>
              Our doctors
            </motion.h2>

            <motion.p
              className='text__para text-center'
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}>
              World-class care for everyone. Our health System offers unmatched, expert health care.
            </motion.p>
          </motion.div>

          {/* doctors list */}
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}>
            <DoctorList />
          </motion.div>
        </div>
      </section>

      {/*             faq section              */}
      <section className='bg-[#ebf3fc]'>
        <div className="container">
          <div className="flex justify-between gap-[50px] lg:gap-0">

            {/* image */}
            <motion.div
              className='w-1/2 hidden md:block'
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}>
              <img src={faqImg} alt="" className='rounded-2xl'/>
            </motion.div>

            {/* content */}
            <motion.div
              className='w-full md:w-1/2'
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}>
              <motion.h2
                className='heading'
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}>
                Most questions by our beloved patients
              </motion.h2>

              <motion.div
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}>
                <FaqList />
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/*             testimonial section              */}
      <section>
        <div className="container">

          {/* title */}
          <motion.div
            className='xl:w-[470px] mx-auto'
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}>
            <motion.h2
              className='heading text-center'
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}>
              What our patient say
            </motion.h2>

            <motion.p
              className='text__para text-center'
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}>
              World-class care for everyone. Our health System offers unmatched, expert health care.
            </motion.p>
          </motion.div>

          {/* testimonial */}
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}>
            <Testimonial />
          </motion.div>
        </div>
      </section>
    </>
  </>
}
export default Home;