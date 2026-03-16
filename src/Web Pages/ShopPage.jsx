import React, { useState } from 'react'
import { motion } from 'motion/react';
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import SEO from '../Components/SEO';

const productCard = [
  {
    key: '1',
    img: './img/Website Products (5).avif',
    description: 'Two Good Co. Hoodie',
    price: '$140',
  },
  {
    key: '2',
    img: './img/Cleanse & Nourish Hand Wash Two Good Co.avif',
    description: 'Nourish & Soothe Body Lotion',
    price: '$38',
  },
  {
    key: '3',
    img: './img/Donate-a-meal-to-womens-shelter-two-good-co.avif',
    description: 'Donate a Meal To A Womens Shelter',
    price: '$10',
  },
  {
    key: '4',
    img: './img/Donate-10-meals-to-womens-shelter-two-good-co.avif',
    description: 'Donate 10 meals To A Womens Shelter',
    price: '$100',
  },
  {
    key: '5',
    img: './img/',
    description: <div className='xs:text-[1em] md:text-[1.15em] lg:text-[1.3em] font-black'>With every single purchase, you have the potential to change the course of someone’s life.</div>,
  },
  {
    key: '6',
    img: './img/Donate-20-meals-womens-shelter-two-good-co.avif',
    description: 'Donate 20 Meals To A Womens Shelter',
    price: '$200',
  },
  {
    key: '7',
    img: './img/Love-Care-Pack-Expanded-Two-Good-Co.avif',
    description: 'The Love + Care Pack',
    price: '$50',
  },
  {
    key: '8',
    img: './img/Mulberry-Silk-Pillowcase-Two-Good-Co.avif',
    description: 'Two Good Co. Silk Pillowcase',
    price: '$85',
  },
  {
    key: '9',
    img: './img/Change the Course Apron Two Good Co.avif',
    description: 'Change the Course Apron',
    price: '$60',
  },
  {
    key: '10',
    img: './img/Cleanse & Nourish Hand Wash Two Good Co.avif',
    description: 'Repair & Shine Conditioner',
    price: '$38',
  },
  {
    key: '11',
    img: './img/',
    description: <div className='xs:text-[1em] md:text-[1.15em] lg:text-[1.3em] font-black'>"When people think of domestic violence, they think about the abuse I suffered, but rarely what was missing; love, affection and care."</div>,
  },
  {
    key: '12',
    img: './img/Cleanse & Nourish Hand Wash Two Good Co.avif',
    description: 'Repair & Shine Conditioner',
    price: '$38',
  },
  {
    key: '13',
    img: './img/Two Hugs Room Spray Two Good Co.avif',
    description: 'Two Hugs Room Spray',
    price: '$49',
  },
  {
    key: '14',
    img: './img/',
    description: <div className='xs:text-[1em] md:text-[1.15em] lg:text-[1.3em] font-black'>50% of all profits are reinvested into rebuilding the self worth and independence of vulnerable women currently experiencing, or at risk of, homelessness.</div>,
  },
  {
    key: '15',
    img: './img/Website Products (14).avif',
    description: 'GIFT MESSAGE',
    price: '$5',
  },
  {
    key: '16',
    img: './img/Cleanse & Hydrate Shampoo 5L Two Good Co (1).avif',
    description: 'Cleanse & Hydrate Shampoo 5L',
    price: '$170',
  },
  {
    key: '17',
    img: './img/Cleanse & Nourish Body Wash 5L Two Good Co.avif',
    description: 'Cleanse & Nourish Body Wash 5L',
    price: '$140',
  },
  {
    key: '18',
    img: './img/Repair & Shine Conditioner 5L Two Good Co.avif',
    description: 'Repair & Shine Conditioner 5L',
    price: '$120',
  },
]

//* Animation Motion
const downToupAnimation = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
  },
};

const ShopPage = () => {
  const [isHidden, setisShow] = useState(true)
  const getGoodthingsAnimation = () => {
    setisShow(!isHidden)
  };

  return (
    <>
      <SEO title="Shop | Two Good Co" desc="This is Shop Page | Our Website Two Good Co" />

      <section>
        <div className='relative grid xs:grid-cols-1 lg:grid-cols-3 w-full h-auto xs:px-3 md:px-4 xs:pt-32 md:pt-48 lg:pt-52 xl:pt-48 xs:pb-10 lg:pb-14 xl:pb-20'>
          <div className=' flex flex-col w-full h-auto xs:col-span-1 lg:col-span-2 xs:pl-3 md:pl-4 lg:pl-10 xs:text-[12vw] md:text-[7vw] uppercase font-black leading-[0.93] xs:tracking-[-1px] lg:tracking-[-2.5px]'>
            <motion.h1
              initial="hidden"
              animate="show"
              variants={downToupAnimation}
              transition={{ duration: 0.3, delay: 0.2 }}
              viewport={{ once: true }}
              onClick={getGoodthingsAnimation} className='cursor-pointer overflow-hidden'>Good</motion.h1>
            <motion.h1
              variants={downToupAnimation}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.3, delay: 0.4 }}
              viewport={{ once: true }}
              onClick={getGoodthingsAnimation} className='flex xs:gap-x-1 lg:gap-x-5 cursor-pointer overflow-hidden'>things <IoIosArrowDown /></motion.h1>
            {
              isHidden ?
                ''
                :
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: 0.1, }}
                  viewport={{ once: true }}
                  className='absolute top-0 left-0 z-[10] xs:pt-28 md:pt-44 lg:pt-48 xl:pt-44 xs:pb-10 lg:pb-14 xl:pb-20 xs:pl-6 md:pl-8 lg:pl-14 w-full h-auto flex flex-col justify-start lg:col-span-2 xs:text-[12vw] md:text-[7vw] uppercase font-black leading-[1.1] xs:tracking-[-1px] lg:tracking-[-2.5px] backdrop-blur-3xl'>
                  <h1 onClick={getGoodthingsAnimation} className=' cursor-pointer'>Good</h1>
                  <h1 onClick={getGoodthingsAnimation} className='flex xs:gap-x-1 lg:gap-x-5 cursor-pointer'>things <IoIosArrowUp /></h1>
                  <h1>bath</h1>
                  <h1>panter</h1>
                  <h1>pre-sale</h1>
                  <h1>donationns</h1>
                  <h1>home</h1>
                  <h1>gift packs</h1>
                </motion.div>
            }
          </div>
          <div className='w-full h-full xs:py-4 md:py-5 lg:py-0 lg:pr-5 xs:px-1 md:px-5 xs:text-[0.95em] md:text-[0.99em] lg:text-[1em] leading-[1.53]'>
            <p>We create high quality, sustainable, luxurious products - toiletries, apparel, blankets, candles. Basically, things that feel like home. The best part? With every single purchase, you have the potential to change the course of someone’s life.</p>
          </div>
        </div>
      </section>
      <section>
        <div className='grid xs:grid-cols-1 lg:grid-cols-3 xs:gap-y-12 md:gap-y-20 lg:gap-y-28 w-full h-auto xs:py-8 md:py-14 lg:py-24 xs:pb-10 lg:pb-5 overflow-hidden'>
          <motion.div
            initial={"hidden"}
            whileInView={"show"}
            variants={downToupAnimation}
            viewport={{ once: true }}
            className='flex xs:grid-cols-1 col-span-3 w-full'>
            <motion.div
              variants={downToupAnimation}
              transition={{ duration: 0.5, delay: 0.1 }}
              className='flex flex-col items-center justify-start gap-10 w-full h-auto overflow-hidden'>
              <img className='xs:w-[90%] md:w-[80%] lg:w-[65%] min-h-10 object-cover' src="./img/68.avif" alt="" />
              <div className='flex flex-col items-center justify-start gap-y-1 px-3 w-full text-center xs:text-[0.8em] md:text-[0.95em] lg:text-[0.92em] leading-[1.4] font-normal'>
                <p>Strawberry Gum Leaf, Coriander, Basil + Mint Candle</p>
                <span>$55</span>
              </div>
            </motion.div>
            <motion.div
              variants={downToupAnimation}
              transition={{ duration: 0.5, delay: 0.3 }}
              className='flex flex-col items-center justify-start gap-10 w-full h-auto overflow-hidden'>
              <img className='xs:w-[90%] md:w-[80%] lg:w-[65%] h-auto object-cover' src="./img/Mulberry-Silk-Eye-Mask-Two-Good-Co.avif" alt="" />
              <div className='flex flex-col items-center justify-start gap-y-1 px-3 w-full text-center xs:text-[0.8em] md:text-[0.95em] lg:text-[0.92em] leading-[1.4] font-normal'>
                <p>Two Good Co. Silk Eye Mask</p>
                <span>$49</span>
              </div>
            </motion.div>
          </motion.div>
          {
            productCard.map((item, idx, id) => {
              return (
                <motion.div
                  initial="hidden"
                  whileInView="show"
                  variants={downToupAnimation}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                  key={idx} className='flex flex-col items-center justify-start xs:gap-7 md:gap-12 lg:gap-20 w-full h-auto overflow-hidden'>
                  <img className='w-[70%] min-h-10 object-cover' src={item.img} alt="" />
                  <div className='flex flex-col items-center justify-center gap-y-1 px-3 w-full text-center xs:text-[0.8em] md:text-[0.95em] lg:text-[0.92em] leading-[1.4] font-normal'>
                    <div>{item.description}</div>
                    <span>{item.price}</span>
                  </div>
                </motion.div>
              )
            })
          }
        </div>

      </section>
    </>
  )
}

export default ShopPage