import React, { useState } from 'react'
import { easeOut, motion } from 'motion/react'
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import SEO from '../Components/SEO';

const productCard = [
  {
    id: 1,
    key: '1',
    bg_img: './img/Website Slider Slice Images (5).avif',
    showImg_1: './img/Two Hugs Candle Two Good Co.avif',
    showImg_2: './img/Two Kisses Candle Two Good Co.avif',
  },
  {
    id: 2,
    key: '2',
    bg_img: './img/Website Slider Slice Images (18).avif',
    showImg_1: './img/Love-Care-Pack-Expanded-Two-Good-Co.avif',
    showImg_2: './img/Donate-20-meals-womens-shelter-two-good-co.avif',
  },
  {
    id: 3,
    key: '3',
    bg_img: './img/3.avif',
    showImg_1: './img/Cleanse & Nourish Hand Wash Two Good Co.avif',
    showImg_2: './img/Cleanse & Nourish Hand Wash Two Good Co.avif',
  },
];

const stillQuestion1 = [
  {
    key: '1',
    img: <img className='w-[100%]' src='./img/83274b8415dd8c753dba803fdc0877bd64ae70cd-2000x1500 (1).png' />,
    description: 'Charter Hall',
  },
  {
    key: '2',
    img: <img className='w-[50%]' src='./img/90b017ac90e66cd07b17dd4518592a25a614ec2d-2000x1500 (1).png' />,
    description: 'Wolf Washroom',
  },
  {
    key: '3',
    img: <img className='w-[100%]' src='./img/70fdf8833d580a107fd3d948630369d6f1f7cb28-2000x1500 (1).png' />,
    description: 'Winc',
  },
  {
    key: '4',
    img: <img className='w-[60%]' src='./img/3a06e7831e6f04a3124b17d9981ad96497d5cfba-2000x1500 (1).png' />,
    description: 'International Interior Images',
  },
];

const stillQuestion2 = [
  {
    key: '1',
    img: <img className='w-[100%]' src='./img/279ded9bce953c1165f41a592f799f895416ff9c-410x100.jpg' />,
    description: 'BIC Consolidated',
  },
  {
    key: '2',
    img: <img className='w-[50%]' src='./img/eb6e59833407d34ae554536b3b0a1b6e92b83847-206x152 (1).png' />,
    description: 'Lendlease',
  },
  {
    key: '3',
    img: <img className='w-[100%]' src='./img/760ae18b571458a808d84c3738360dc94ba94974-2000x1500 (1).png' />,
    description: 'Dimeo',
  },
  {
    key: '4',
    img: <img className='w-[80%]' src='./img/392cdf4dc101a0e13f251d89937e017fb1bfce7f-2000x1500 (1).png' />,
    description: 'Canva',
  },
];


/*---------------------Animation Motion----------------------------*/
const headingAnimation = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
  },
};

const topDownAnimation = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  show: {
    opacity: 1,
    y: 0,
  },
};
/*---------------------Animation Motion----------------------------*/

const WholesalePage = () => {
  const [topDownarrow1, setTopdownArrow1] = useState(false);
  const [topDownarrow2, setTopdownArrow2] = useState(false);
  const [topDownarrow3, setTopdownArrow3] = useState(false);

  const topDownarrowAnimate1 = () => {
    setTopdownArrow1(!topDownarrow1)
  };
  const topDownarrowAnimate2 = () => {
    setTopdownArrow2(!topDownarrow2)
  };
  const topDownarrowAnimate3 = () => {
    setTopdownArrow3(!topDownarrow3)
  };

  return (
    <>
    <SEO title="WholeSale | Two Good Co"  desc="This is WholeSale Page | Our Website Two Good Co" />

      <section>
        <div className='flex flex-col w-full h-auto xs:px-3 md:px-4 xs:pt-36 md:pt-52 lg:pt-60 xl:pt-52 overflow-hidden'>
          <div data-scroll data-scroll-speed="0" className='grid grid-cols-1 w-full h-auto'>
            <div className='flex items-center justify-start xs:gap-4 md:gap-6 lg:gap-10 xl:gap-20 col-span-2 py-1 overflow-hidden'>
              <motion.h1
                initial={{ opacity: 0, y: 300 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easeOut, delay: 0.1 }}
                viewport={{ once: true }}
                className=' text-[16vw] font-black leading-[0.9] xs:tracking-[-1.8px] lg:tracking-[-6px] text-nowrap'>TWO</motion.h1>
              <motion.h1
                initial={{ opacity: 0, y: 300 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easeOut, delay: 0.3 }}
                viewport={{ once: true }}
                className=' text-[16vw] font-black leading-[0.9] xs:tracking-[-1.2px] lg:tracking-[-6px] text-nowrap'>GOOD</motion.h1>
            </div>
            <div className='col-span-1 py-1 overflow-hidden'>
              <motion.h1
                initial={{ opacity: 0, y: 300 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easeOut, delay: 0.41 }}
                viewport={{ once: true }}
                className='text-[17vw] font-black leading-[0.75] xs:tracking-[-1.2px] lg:tracking-[-6px] text-nowrap'>SOAPS</motion.h1>
            </div>
          </div>
          <div data-scroll data-scroll-speed="0" className='py-5 w-full h-auto overflow-hidden'>
            <img data-scroll data-scroll-speed="0" className='w-full h-auto object-cover' src="./img/Soaps.avif" alt="" />
          </div>
          <div className='flex justify-center xs:py-5 md:py-10 xs:text-[8vw] md:text-[3.5vw] lg:text-[3.3vw] font-black leading-[1] text-center'>
            <p>INTRODUCING: THE <br /> TWOMORROW <br /> COLLECTION.</p>
          </div>
        </div>
      </section>
      <section>
        <div className='xs:px-3 md:px-4'>
          <div className='grid md:grid-cols-1 xl:grid-cols-3 w-full h-auto  xs:pt-14 md:pt-20 lg:pt-20 xl:pt-40'>
            <div className='flex flex-col items-start gap-y-4 w-full h-auto lg:pr-0 xl:pr-16 xs:order-2 xl:order-1'>
              <div className='flex flex-col xs: lg: tracking-[-0.1px]'>
                <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[0.98em] leading-[1.55] text-gray-800'>
                  Our new Twomorrow Collection was designed to look at the whole picture, infusing environmental and social responsibility, for those who believe in creating a #BetterTwomorrow for people and planet alike.
                </p>
                <h1 className='py-5 xs:text-[1.1em] md:text-[1.7em] lg:text-[1.4em] xl:text-[1.2em] font-black text-gray-900'>
                  OUR TWOMORROW COLLECTION:
                </h1>
                <ul className='px-8 xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[0.98em] leading-[1.55] text-gray-800'>
                  <li className=' list-disc mb-1'>GECA Certified Liquid Hand + Body Wash 5L</li>
                  <li className=' list-disc mb-1'>GECA Certified Foam Hand Wash 5L</li>
                  <li className=' list-disc mb-1'>GECA Certified Anti-Bacterial Hand Wash 5L</li>
                </ul>
              </div>
              <div>
                <h1 className='py-5 xs:text-[1.1em] md:text-[1.7em] lg:text-[1.4em] xl:text-[1.2em] font-black text-gray-900'>
                  GECA CERTIFICATION:
                </h1>
                <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[0.98em] leading-[1.55] text-gray-800'>
                  GECA (Good Environmental Choice Australia) certification is an independent, not-for-profit ecolabelling program that assesses products and services for their environmental impact across their lifecycle, helping businesses to identify products and services that are better for the environment and human health.
                </p>
                <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[0.98em] leading-[1.55] text-gray-800'>
                  Many green building programs recognise GECA’s standards, including Green Star, the WELL Building Standard, the IS Rating Scheme and NABERS Indoor Environment (Office Buildings).
                </p>
                <a href='' className='inline-flex py-7  underline underline-offset-4 text-[0.8em] tracking-[0.2px] text-gray-700 hover:text-gray-400 duration-200'>
                  SEE TWO GOOD CO'S GECA LICENCE
                </a>
                <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[0.98em] leading-[1.55] text-gray-800'>
                  This is the first of many product innovations on the horizon; watch this space, as we recreate the landscape of wholesale soap offerings for a better, cleaner #Twomorrow.
                </p>
              </div>
            </div>
            <div className='flex items-start justify-center gap-x-2 lg:col-span-2 xs:py-10 xl:py-0 w-full xs:order-1 xl:order-2'>
              <div className='xs:w-[100%] md:w-[80%] xl:w-[45%] h-auto overflow-hidden'>
                <motion.img
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  data-scroll data-scroll-speed="0"
                  className='w-full h-auto object-cover' src="./img/KV_Vertical.avif" alt="" />
              </div>
              <div className='xs:w-[100%] md:w-[80%] xl:w-[45%] h-auto overflow-hidden'>
                <motion.img
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  data-scroll data-scroll-speed="0"
                  className='w-full h-auto object-cover' src="./img/Website Slider Slice Images (3).avif" alt="" />
              </div>
            </div>
          </div>
          <motion.div
            initial="hidden" whileInView="show" variants={headingAnimation} viewport={{ once: true, }}
            className='flex flex-col items-center justify-center gap-y-3 md:mt-10 xs:py-12 lg:py-16 xl:py-28 w-full border-b-[2px] text-center border-gray-300'>
            <motion.h1
              transition={{ duration: 0.6, delay: 0.2, ease: easeOut }}
              variants={headingAnimation}
              className='xs:text-[1.5em] md:text-[2.1em] lg:text-[2.2em] xl:text-[2.4em] font-black leading-[1.1] text-nowrap'>
              EXPLORE OUR RANGE <br /> TODAY.
            </motion.h1>
            <motion.p
              transition={{ duration: 0.6, delay: 0.4, ease: easeOut }}
              variants={headingAnimation}
              className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[0.98em] leading-[1.55] text-gray-900'>
              Browse our collections through our Wholesale Soap Portal, or request a Brochure below.
            </motion.p>
          </motion.div>
        </div>
      </section>
      <section>
        <div className='w-full h-auto xs:px-3 md:px-4'>
          <div className='grid xs:grid-cols-1 lg:grid-cols-3 lg:gap-x-5 gap-y-14 py-16 min-h-[20vh]'>
            {
              productCard.map((item, idx, id) => {
                return (
                  <div key={idx} className='relative h-auto overflow-hidden'>
                    <div className='w-full h-auto overflow-hidden'>
                      <img data-scroll data-scroll-speed="0.1" className='w-full h-auto object-cover opacity-[0.98]' src={item.bg_img} alt="" />
                    </div>
                    <div className='flex items-center justify-center absolute top-[0%] left-0 w-full h-full'>
                      <div id='hiddenProduct' className='flex flex-col items-center justify-between xs:w-[80%] md:w-[50%] lg:w-[70%] h-auto rounded-t-xl cursor-pointer text-white bg-[#4d4b4b]'>
                        <div className='flex items-center justify-between w-full h-12 xs:px-8 md:px-10'>
                          <div className='w-2 h-2 bg-white rounded-full'></div>
                          <div>
                            <p className='xs:text-[0.85em] md:text-[0.9em]'>SHOP</p>
                          </div>
                          <div>
                            <p className='xs:text-[0.85em] md:text-[0.9em] font-medium'>THINS</p>
                          </div >
                          <div className='xs:text-[0.85em] md:text-[0.9em] font-medium'>
                            <IoIosArrowForward className=' font-semibold' />
                          </div>
                        </div>
                        <motion.div
                          initial={{ y: -10 }}
                          whileInView={{ y: 0 }}
                          transition={{ duration: 0.6 }}
                          id='showProduct' className='grid grid-cols-2 px-3 py-5 absolute xs:w-[80%] md:w-[50%] lg:w-[70%] h-auto rounded-md bg-[#ebe6e4]'>
                          <div className='w-full h-auto pb-4 overflow-hidden'>
                            <img className='w-[100%] h-auto object-cover' src={item.showImg_1} alt="" />
                          </div>
                          <div className='w-full h-auto pb-4 overflow-hidden'>
                            <img className='w-[100%] h-auto object-cover' src={item.showImg_2} alt="" />
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                )
              })
            }
          </div>
        </div>
      </section>
      <section>
        <div className='w-full h-auto xs:px-3 md:px-5 overflow-hidden'>
          <div className='flex flex-col w-full h-auto'>
            <div className='py-7'>
              <h1 className='xs:text-[1.5em] md:text-[2em] lg:text-[2.2em] font-black leading-[1.1] text-nowrap'>
                REQUEST A BROCHURE.
              </h1>
            </div>
            <form action="https://formspree.io/f/xpwqvdya" method="POST" className=' py-14 xs:w-[100%] sm:w-[100%] md:w-[94%] xl:w-[60%] h-auto border-t-[2px] border-gray-400 overflow-hidden'>
              <div className='flex xs:flex-col sm:flex-row w-full h-auto py-4'>
                <label htmlFor="" className='xs:w-full sm:w-[30%] mb-2 text-[1em] font-medium tracking-[0.15px] text-gray-700'>
                  Name <span className='text-red-500'>*</span>
                </label>
                <div className='grid grid-cols-2 gap-x-0 w-full'>
                  <div className='flex flex-col gap-y-2 px-1'>
                    <input type="text"
                      autoComplete='off'
                      name='First Name'
                      id='First Name'
                      required
                      className='px-3 xs:py-[8px] md:py-[10px] hover:border-blue-300 focus:shadow-xl focus:outline-offset-4 focus:outline-blue-300 rounded-md border-[2px] border-gray-200 duration-100' />
                    <span className='pl-2 xs:text-[0.82em] md:text-[0.9em] font-normal text-gray-800'>First Name</span>
                  </div>
                  <div className='flex flex-col gap-y-2 px-1'>
                    <input type="text"
                      autoComplete='off'
                      name='Last Name'
                      id='Last Name'
                      required
                      className='px-3 xs:py-[8px] md:py-[10px] hover:border-blue-300 focus:shadow-xl focus:outline-offset-4 focus:outline-blue-300 rounded-md border-[2px] border-gray-200 duration-100' />
                    <span className='pl-2 xs:text-[0.82em] md:text-[0.9em] font-normal text-gray-800'>Last Name</span>
                  </div>
                </div>
              </div>
              <div className='flex xs:flex-col sm:flex-row w-full h-auto py-4'>
                <label htmlFor="" className='xs:w-full sm:w-[30%] mb-2 text-[1em] font-medium tracking-[0.15px] text-gray-700'>
                  Company <span className='text-red-500'>*</span>
                </label>
                <div className='grid grid-cols-1 gap-x-4 w-full'>
                  <div className='flex flex-col gap-y-2 px-1'>
                    <input type="text"
                      autoComplete='off'
                      name='Company'
                      id='Company'
                      required
                      className='px-3 xs:py-[8px] md:py-[10px] hover:border-blue-300 focus:shadow-xl focus:outline-offset-4 focus:outline-blue-300 rounded-md border-[2px] border-gray-200 duration-100' />
                    <span></span>
                  </div>
                </div>
              </div>
              <div className='flex xs:flex-col sm:flex-row w-full h-auto py-4'>
                <label htmlFor="" className='xs:w-full sm:w-[30%] mb-2 text-[1em] font-medium tracking-[0.15px] text-gray-700'>
                  Email Address <span className='text-red-500'>*</span>
                </label>
                <div className='grid grid-cols-1 gap-x-4 w-full'>
                  <div className='flex flex-col gap-y-2 px-1'>
                    <input type="email"
                      autoComplete='off'
                      name='Email Address'
                      id='Email Address'
                      required
                      className='px-3 xs:py-[8px] md:py-[10px] hover:border-blue-300 focus:shadow-xl focus:outline-offset-4 focus:outline-blue-300 rounded-md border-[2px] border-gray-200 duration-100' />
                    <span className='pl-2 xs:text-[0.82em] md:text-[0.9em] font-normal text-gray-800'>example@example.com</span>
                  </div>
                </div>
              </div>
              <div className='flex xs:flex-col sm:flex-row justify-between w-full h-auto py-4'>
                <label htmlFor="" className='xs:w-full sm:w-[30%] mb-2 text-[1em] text-nowrap font-medium tracking-[0.15px] text-gray-700'>
                  Contact Number
                </label>
                <div className='grid grid-cols-1 gap-x-4 w-full'>
                  <div className='flex flex-col gap-y-2 px-1'>
                    <input type="number"
                      placeholder='(000) 000 000'
                      autoComplete='off'
                      name='Contact Number'
                      id='Contact Number'
                      className='px-3 xs:py-[8px] md:py-[10px] hover:border-blue-300 focus:shadow-xl focus:outline-offset-4 focus:outline-blue-300 rounded-md border-[2px] border-gray-200 duration-100' />
                    <span className='pl-2 xs:text-[0.82em] md:text-[0.9em] font-normal text-gray-800'>
                      Please enter a valid phone number.
                    </span>
                  </div>
                </div>
              </div>
              <div className='flex items-center xs:justify-center md:justify-start w-full xs:py-6 sm:py-10'>
                <button type='submit' className=' animate-pulse w-full py-3 xs:text-[1em] sm:text-[1.05em] font-medium tracking-[0.6px] rounded-[4px] text-gray-100 bg-gray-950'>Submit</button>
              </div>
            </form>
          </div>
        </div>
      </section>
      <section>
        <div className='w-full h-auto xs:px-3 md:px-5 xs:py-10 lg:py-12 xl:py-16 overflow-hidden'>
          <details className='w-full h-auto border-t-[2px] border-b-[2px] border-gray-700 overflow-hidden'>
            <motion.div
              initial={"hidden"}
              whileInView={"show"}
              variants={topDownAnimation}
              transition={{ duration: 0.4, delay: 0.1, ease: easeOut }}
              className='grid xs:grid-cols-1 lg:grid-cols-2 xs:gap-y-5 lg:gap-y-0 w-full h-auto xs:py-7 md:py-10 lg:py-16 xl:py-24'>
              <div
                className=''>
                <h1 className='lg:px-5 xs:text-[4.7vw] sm:text-[4.3vw] md:text-[2.8vw] lg:text-[1.8vw] font-black uppercase leading-[1.2]'>
                  Two Good is a business for good and a verified social enterprise by the Social Traders Certification.
                </h1>
              </div>
              <motion.div
                initial={"hidden"}
                whileInView={"show"}
                variants={topDownAnimation}
                transition={{ duration: 0.5, delay: 0.2, ease: easeOut }}
                className='flex flex-col gap-y-7'>
                <div className='flex flex-col gap-y-5 xs:pr-5 sm:pr-8 md:pr-10 xl:pr-20 xs:text-[0.95em] md:text-[0.99em] lg:text-[1em] leading-[1.45] text-gray-900'>
                  <p>As an accredited social enterprise, we qualify as a social enterprise supplier for procurement mandates, with 50% of all profits are reinvested into supporting, empowering and employing women with lived experience of domestic violence and homelessness.</p>
                  <p>Through our Work Work program, we employ and empower vulnerable women to believe in themselves again, bridging a 'love and skills' gap in the workplace as they re-establish their self worth and independence. We currently employ around 58 women a year...but our goal is to employ 80 women a year, every year. And we need your help. The more soap we sell, the more women we can employ, and the more impact we can make in your local community.</p>
                  <p>But our impact doesn’t end when someone’s experience with Two Good ends; we’re looking to change the course of someone’s life in the long term. We partner with value-based organisations to employ the people who graduate from our Work Work program, with 85% of the people who graduate securing long-term employment.</p>
                  <p>By purchasing from Two Good Co, you can feel confident you are creating sustainable opportunities for someone to change their life and break free from the cycle of homelessness and disadvantage.</p>
                </div>
                <div className='w-full h-auto overflow-hidden'>
                  <img className='w-full h-auto object-cover' src="./img/USE-SGA_8170_LR.avif" alt="" />
                </div>
              </motion.div>
            </motion.div>
            <summary onClick={topDownarrowAnimate1} className='flex items-start justify-between w-full xs:py-5 md:py-7 lg:py-8 xl:py-9 xs:text-[6vw] md:text-[5vw] lg:text-[4.5vw] xl:text-[4vw] font-black leading-[1] tracking-[0.1px] cursor-pointer md:hover:text-gray-400 duration-100'>
              <span>01</span>
              <h1 className='w-[75%]'>GOOD FOR PEOPLE.</h1>
              {
                topDownarrow1 ?
                  <div> <IoIosArrowUp /></div>
                  :
                  <div><IoIosArrowDown /></div>
              }
            </summary>
          </details>
          <details className='w-full h-auto border-b-[2px] border-gray-700 overflow-hidden'>
            <motion.div
              initial={"hidden"}
              whileInView={"show"}
              variants={topDownAnimation}
              transition={{ duration: 0.4, delay: 0.1, ease: easeOut }}
              className='grid xs:grid-cols-1 lg:grid-cols-2 xs:gap-y-5 lg:gap-y-0 w-full h-auto xs:py-7 md:py-10 lg:py-16 xl:py-24'>
              <div
                className=''>
                <h1 className='lg:px-5 xs:text-[4.7vw] sm:text-[4.3vw] md:text-[2.8vw] lg:text-[1.8vw] font-black uppercase leading-[1.2]'>
                  We strive to create as much meaningful social impact as possible, with the least negative impact on our planet.
                </h1>
              </div>
              <motion.div
                initial={"hidden"}
                whileInView={"show"}
                variants={topDownAnimation}
                transition={{ duration: 0.5, delay: 0.2, ease: easeOut }}
                className='flex flex-col gap-y-7'>
                <div className='flex flex-col gap-y-5 xs:pr-5 sm:pr-8 md:pr-10 xl:pr-20 xs:text-[0.95em] md:text-[0.99em] lg:text-[1em] leading-[1.45] text-gray-900'>
                  <h1 className='xs:text-[5vw] sm:text-[2.2vw] lg:text-[1.3vw] font-black'>
                    GECA Certified Range:
                  </h1>
                  <p>
                    Our Everyday GECA range are certified by Good Environmental Choice Australia (GECA), Australia's leading environmental certification program. This includes the soap itself, as well as the packaging.
                  </p>
                  <p>
                    This range is eligible for procurement for projects aiming for WELL and/or Green Star certification.
                  </p>
                  <h1 className='xs:text-[5vw] sm:text-[2.2vw] lg:text-[1.3vw] font-black mt-2'>Premium Range:</h1>
                  <ul className='flex flex-col gap-y-1 pl-10'>
                    <li className='list-disc'>Paraben Free</li>
                    <li className='list-disc'>Biodegradable</li>
                    <li className='list-disc'>Not Tested On Animals</li>
                    <li className='list-disc'>Vegan Friendly</li>
                    <li className='list-disc'>Australian Owned & Made</li>
                  </ul>
                  <h1 className='xs:text-[5vw] sm:text-[2.2vw] lg:text-[1.3vw] font-black mt-2'>Plastic Bottle Containers:</h1>
                  <ul className='flex flex-col gap-y-1 pl-10'>
                    <li className='list-disc'>Made in NSW at a facility which is 100% carbon neutral.</li>
                    <li className='list-disc'>Composed of rPET, using kerbside (yellow bins) locally recycled plastic bottles.</li>
                    <li className='list-disc'>Packaged and shipped in paper and cardboard; the perfect balance of minimal waste, with a safe, secure delivery of your purchases.</li>
                    <li className='list-disc'>Vegan Friendly</li>
                    <li className='list-disc'>Refillable, using our 5L jerry cans.</li>
                  </ul>
                </div>
              </motion.div>
            </motion.div>
            <summary onClick={topDownarrowAnimate2} className='flex items-start justify-between w-full xs:py-5 md:py-7 lg:py-8 xl:py-8 xs:text-[6vw] md:text-[5vw] lg:text-[4.5vw] xl:text-[4vw] font-black leading-[1] tracking-[0.1px] cursor-pointer md:hover:text-gray-400 duration-100'>
              <span>02</span>
              <h1 className=' w-[75%]'>GOOD FOR THE PLANET.</h1>
              {
                topDownarrow2 ?
                  <div> <IoIosArrowUp /></div>
                  :
                  <div><IoIosArrowDown /></div>
              }
            </summary>
          </details>
          <details className='w-full h-auto border-b-[2px] border-gray-700 overflow-hidden'>
            <motion.div
              initial={"hidden"}
              whileInView={"show"}
              variants={topDownAnimation}
              transition={{ duration: 0.4, delay: 0.1, ease: easeOut }}
              className='grid xs:grid-cols-1 lg:grid-cols-2 xs:gap-y-5 lg:gap-y-0 w-full h-auto xs:py-7 md:py-10 lg:py-16 xl:py-24'>
              <div
                className=''>
                <h1 className='lg:px-5 xs:text-[4.7vw] sm:text-[4.3vw] md:text-[2.8vw] lg:text-[1.8vw] font-black uppercase leading-[1.2]'>
                  At Two Good, we believe in the power of authentic connection.
                </h1>
              </div>
              <motion.div
                initial={"hidden"}
                whileInView={"show"}
                variants={topDownAnimation}
                transition={{ duration: 0.5, delay: 0.2, ease: easeOut }}
                className='flex flex-col gap-y-7'>
                <div className='flex flex-col gap-y-6 xs:pr-5 sm:pr-8 md:pr-10 xl:pr-24 xs:text-[0.95em] md:text-[0.99em] lg:text-[1em] leading-[1.45] text-gray-900'>
                  <p>Explore our world of tenant engagement through our array of unique campaigns and experiences, designed to captivate your tenants and staff.</p>
                  <p>From onsite bathroom activations and storytelling campaigns, to inviting Good Teams to visit our kitchens and prepare our meal donations to shelters, to visiting your buildings to host hands-on experiences, like packing hundreds Love + Care Packs for women living in shelters, or Masterclasses that get people cooking and connecting over new, fresh experiences, your tenants will feel part of the Two Good narrative from day one.</p>
                  <p>We also collaborate with renowned brands like Gelato Messina to deliver unique tenant experiences - all with social impact at heart.</p>
                </div>
                <div className='w-full h-auto overflow-hidden'>
                  <img className='w-full h-auto object-cover' src="./img/Spr_Pl_EPIC_TWOGOOD_A039.avif" alt="" />
                </div>
              </motion.div>
            </motion.div>
            <summary onClick={topDownarrowAnimate3} className='flex items-start justify-between w-full xs:py-5 md:py-7 lg:py-8 xl:py-8 xs:text-[6vw] md:text-[5vw] lg:text-[4.5vw] xl:text-[4vw] font-black leading-[1] tracking-[0.1px] cursor-pointer md:hover:text-gray-400 duration-100'>
              <span>03</span>
              <h1 className='w-[75%]'>GOOD FOR YOUR COMMUNITY.</h1>
              {
                topDownarrow3 ?
                  <div> <IoIosArrowUp /></div>
                  :
                  <div><IoIosArrowDown /></div>
              }
            </summary>
          </details>
        </div>
      </section>
      <section>
        <div className='flex flex-col w-full h-auto xs:px-3 md:px-5 xs:py-10 lg:py-12 xl:py-16 overflow-hidden'>
          <div className='grid xs:grid-cols-1 lg:grid-cols-2 lg:gap-x-5 w-full h-auto'>
            <div className='flex flex-col border-t-[2px] border-gray-300'>
              {
                stillQuestion1.map((item, idx, id) => {
                  return (
                    <div key={idx} className='flex items-center justify-start w-full xs:h-[9vh] md:h-[9vh] lg:h-[7vh] xl:h-[12vh] border-b-[2px] border-gray-300'>
                      <div className='xs:w-[30%] lg:w-[20%]'>{item.img}</div>
                      <p className='xs:ml-10 sm:pl-20 xs:text-[0.85em] sm:text-[0.93em] uppercase font-medium text-gray-800'>
                        {item.description}
                      </p>
                    </div>
                  )
                })
              }
            </div>
            <div className='flex flex-col lg:border-t-[2px] border-gray-300'>
              {
                stillQuestion2.map((item, idx, id) => {
                  return (
                    <div key={idx} className='flex items-center justify-start w-full xs:h-[9vh] md:h-[9vh] lg:h-[7vh] xl:h-[12vh] border-b-[2px] border-gray-300'>
                      <div className='xs:w-[30%] lg:w-[20%]'>{item.img}</div>
                      <p className='xs:ml-10 sm:pl-20 xs:text-[0.85em] sm:text-[0.93em] uppercase font-medium text-gray-800'>
                        {item.description}
                      </p>
                    </div>
                  )
                })
              }
            </div>

          </div>
          <div className='flex flex-col items-center justify-center gap-y-6 xs:pt-16 md:pt-20 lg:pt-28'>
            <h1 className=' xs:text-[6vw] sm:text-[5vw] md:text-[3.1vw] xl:text-[2.1vw] font-black'>
              STILL HAVE QUESTIONS?
            </h1>
            <p className='px-4 mb-1 text-[1em] text-gray-900 text-center'>
              Learn more about the world of Two Good soaps through our Frequently Asked Questions, or get in touch with our team below.
            </p>
            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1, }}
              transition={{ duration: 0.4, ease: easeOut }}
              className='xs:px-8 xs:py-4 lg:px-14 lg:py-4 xs:text-[0.76em] md:text-[0.85em] lg:text-[0.9em] text-nowrap font-medium tracking-[0.2px] rounded-full text-gray-100 bg-gray-950 hover:text-gray-400 xs:hover:px-12 lg:hover:px-16 duration-200'>
              BROWSE OUR SOAPS FAQs
            </motion.button>
            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1, }}
              transition={{ duration: 0.4, ease: easeOut }}
              className='xs:px-8 xs:py-4 lg:px-14 lg:py-4 xs:text-[0.76em] md:text-[0.85em] lg:text-[0.9em] text-nowrap font-medium tracking-[0.2px] rounded-full text-gray-100 bg-gray-950 hover:text-gray-400 xs:hover:px-12 lg:hover:px-16 duration-200'>
              CONTACT OUR SALES TEAM
            </motion.button>
          </div>
        </div>
      </section>
    </>
  )
}

export default WholesalePage