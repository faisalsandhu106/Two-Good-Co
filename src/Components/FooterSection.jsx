import React from 'react'
import { motion } from 'motion/react'
import { FaLongArrowAltRight } from "react-icons/fa";
import { RiCloseLargeLine } from "react-icons/ri";

const FooterSection = () => {
    const currrentYear = new Date().getFullYear();

    //* Motion JS Aniamtion
    const footerIconAnimation = {
        hidden: {
            opacity: 0,
            y: 6,
        },
        show: {
            opacity: 1,
            y: 0
        },
    };

    return (
        <footer className='flex flex-col xs:px-3 md:px-4 w-full h-auto overflow-hidden'>
            <div className='flex items-center justify-center xs:pt-12 md:pt-20 lg:pt-24 xl:pt-40 w-full'>
                <div className='flex items-center justify-between pb-1 w-full xs:text-[5.5vw] lg:text-[3.7vw] xl:text-[3.15vw] uppercase font-black leading-[1.3] text-gray-950 border-b-[2px] border-gray-300'>
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        viewport={{ once: true }}
                        className='w-[90%] animate-pulse'>Enter your email address for Good</motion.p>
                    <FaLongArrowAltRight className='animate-pulse' />
                </div>
            </div>
            <div className='grid xs:grid-cols-2 lg:grid-cols-4 w-full h-auto xs:pt-16 md:pt-20 lg:pt-28 xl:pt-40 xs:order-1 lg:order-1'>
                <div className='text-start xs:order-2 lg:order-1'>
                    <h1 className='mb-3 text-[0.96em] font-medium text-gray-700'>CONNECT WITH US</h1>
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        variants={footerIconAnimation}
                        viewport={{ once: true, }}
                        className='flex flex-col gap-y-1 text-[0.9em] font-medium text-gray-700'>
                        <motion.a transition={{ duration: 0.3, delay: 0 }} variants={footerIconAnimation} href='' className='inline-block hover:text-gray-400'>Facebook</motion.a>
                        <motion.a transition={{ duration: 0.3, delay: 0.1 }} variants={footerIconAnimation} href='' className='inline-block hover:text-gray-400'>Instagram</motion.a>
                        <motion.a transition={{ duration: 0.3, delay: 0.2 }} variants={footerIconAnimation} href='' className='inline-block hover:text-gray-400'>Twitter</motion.a>
                        <motion.a transition={{ duration: 0.3, delay: 0.3 }} variants={footerIconAnimation} href='' className='inline-block hover:text-gray-400'>LinkedIn</motion.a>
                        <motion.a transition={{ duration: 0.3, delay: 0.4 }} variants={footerIconAnimation} href='' className='inline-block hover:text-gray-400'>YouTube</motion.a>
                    </motion.div>
                </div>
                <div className='flex items-center xs:justify-start lg:justify-center col-span-2 xs:pb-14 lg:pb-0 w-full xs:order-1 lg:order-2'>
                    <div className='grid grid-cols-2 xs:gap-x-1 lg:xs:gap-x-0'>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.2, delay: 0.1 }}
                            viewport={{ amount: 0 }}
                            className='xs:w-[50px] xs:h-[50px] lg:w-[100px] lg:h-[100px] rounded-full bg-[#000000]'></motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.2, delay: 0.2 }}
                            viewport={{ amount: 0 }}
                            className='xs:w-[50px] xs:h-[50px] lg:w-[100px] lg:h-[100px] rounded-full bg-[#000000]'></motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 1.1, rotate: 7 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 0.4, delay: 0.4 }}>
                            <RiCloseLargeLine className='xs:w-[50px] xs:h-[50px] lg:w-[110px] lg:h-[110px]' />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 1.1, rotate: 7 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 0.4, delay: 0.6 }}>
                            <RiCloseLargeLine className='xs:w-[50px] xs:h-[50px] lg:w-[110px] lg:h-[110px]' />
                        </motion.div>
                    </div>
                </div>
                <div className='text-end xs:order-2 lg:order-3'>
                    <h1 className='mb-3 text-[0.96em] font-medium text-gray-700'>THE NITTY GRITTIES</h1>
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        variants={footerIconAnimation}
                        viewport={{ once: true, }}
                        className='flex flex-col gap-y-1 text-[0.9em] font-medium text-gray-700'>
                        <motion.a href='' transition={{ duration: 0.3, delay: 0 }} variants={footerIconAnimation} className='inline-block hover:text-gray-400'>Good Things FAQs</motion.a>
                        <motion.a href='' transition={{ duration: 0.3, delay: 0.1 }} variants={footerIconAnimation} className='inline-block hover:text-gray-400'>Good Food FAQs</motion.a>
                        <motion.a href='' transition={{ duration: 0.3, delay: 0.2 }} variants={footerIconAnimation} className='inline-block hover:text-gray-400'>Good Places</motion.a>
                        <motion.a href='' transition={{ duration: 0.3, delay: 0.3 }} variants={footerIconAnimation} className='inline-block hover:text-gray-400'>Careers</motion.a>
                        <motion.a href='' transition={{ duration: 0.3, delay: 0.4 }} variants={footerIconAnimation} className='inline-block hover:text-gray-400'>Pathways</motion.a>
                    </motion.div>
                </div>
            </div>
            <div className='flex items-center justify-center gap-x-6 xs:pt-5 lg:pt-14 pb-3 text-gray-600 xs:text-[0.8em] md:text-[0.9em] lg:text-[0.94em] text-center xs:order-3 lg:order-2'>
                <p>© Two Good Co. {currrentYear}</p>
                <a href=''>Terms of Use</a>
                <p>Code by Faisal</p>
            </div>
            <div className='flex text-center items-center justify-center w-full h-auto xs:pt-12 lg:pt-10 pb-4 text-[0.95em] leading-[1.6] text-gray-900 xs:order-2 lg:order-3 '>
                <p className=' xs:w-[98%] lg:w-[90%] xl:w-[70%] 2xl:w-[60%] '>
                    We are proud and privileged to have our home on this land, and to be able to continue the long tradition of community coming together around food, begun thousands of years ago by First Nations peoples. As we stand together on this unceded land, we acknowledge our First Nations people, are the original custodians of this land, and we recognise their deep connection to land, water, sky and community which continues today. We pay our deep respects to community elders, past, present and emerging, for they hold the memories, the traditions, the culture and hopes of Aboriginal and Torres Strait Islander peoples. Always was, always will be Aboriginal land.
                </p>
            </div>
        </footer>
    )
}

export default FooterSection