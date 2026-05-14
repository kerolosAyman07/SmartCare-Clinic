import aboutImg from '../../assets/images/about.jpg'
import aboutCardImg from '../../assets/images/about-card.png'
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";

const About = () => {
    return (
        <section className='bg-[#ebf3fc]'>
            <div className="container">
                <div className='flex justify-between gap-[50px] lg:gap-[130px] xl:gap-0 flex-col lg:flex-row '>

                    {/* about image */}
                    <motion.div
                        className='relative w-3/4 lg:w-1/2 xl:w-[770px] z-10 order-2 lg:order-1'
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}>
                        <img src={aboutImg} alt="" className='rounded-2xl'/>

                        <motion.div
                            className="absolute z-20 bottom-4 w-[200px] md:w-[300px] right-[-30%] md:right-[-7%] lg:right-[22%]"
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            viewport={{ once: true }}>
                            <img src={aboutCardImg} alt="" className='rounded-xl'/>
                        </motion.div>
                    </motion.div>

                    {/* about content */}
                    <motion.div
                        className="w-full lg:w-1/2 xl:w-[670px] order-1 lg:order-2"
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}>
                        <motion.h2
                            className='heading'
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            viewport={{ once: true }}>
                            Proud to be one of the nationa best
                        </motion.h2>

                        <motion.p
                            className='text__para'
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            viewport={{ once: true }}>
                            For 30 years in a row, U.S. News & World Report has recognized us as one of the best publics hospitals in the Nation and recognized us Texas.
                        </motion.p>

                        <motion.p
                            className='text__para mt-[30px]'
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            viewport={{ once: true }}>
                            For 30 years in a row, U.S. News & World Report has recognized us as one of the best publics hospitals in the Nation and recognized us Texas.
                        </motion.p>

                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            viewport={{ once: true }}>
                            <Link to='/'>
                                <button className="btn">Learn More</button>
                            </Link>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

export default About;