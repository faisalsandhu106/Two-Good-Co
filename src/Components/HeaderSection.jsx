import React, { useState } from 'react'
import { easeOut, motion } from 'motion/react';
import { NavLink } from 'react-router-dom'
import { HiOutlineMenuAlt4 } from "react-icons/hi";
import { RiCloseLargeFill } from "react-icons/ri";
import { RiCloseLargeLine } from "react-icons/ri";
import { BsCart2 } from "react-icons/bs";

//* Motion JS Animation
const downToupAnimate = {
  hidden: {
    opacity: 0,
    y: 100,
  },
  show: {
    opacity: 1,
    y: 0
  },
};

const HeaderSection = () => {
  const [isDonate, setIsdonate] = useState(false);
  const openDonate = () => {
    setIsdonate((curr) => !curr);
  };

  const [isMenu, setIsMenu] = useState(false);
  const openMenu = () => {
    setIsMenu((curr) => !curr);
  };

  const [isCart, setIscart] = useState(false);
  const openCart = () => {
    setIscart((curr) => !curr);
  };

  return (
    <header className='fixed top-0 z-[20] w-full h-auto backdrop-blur-2xl'>
      <div className='flex items-start justify-between xs:px-5 md:px-8 lg:px-10 xs:py-2 md:py-3 h-auto'>
        {/* Site Logo */}
          <NavLink to={'./'}>
            <img className='xs:w-[60px] sm:w-[75px] lg:w-[80px]' src="./img/TwoGood_Logo_Stacked_RGB_Mono.webp" alt="site-logo" />
          </NavLink>

        {/* DeskTop Navlinks */}
        <nav className='flex items-center justify-center w-auto h-auto pt-2'>
          <ul className='flex items-center justify-center gap-12 pt-3 text-[14px] uppercase xs:hidden lg:inline-flex'>
            <NavLink to={'./ShopPage'} className="navlink-animation">
              <li>
                Shop
              </li>
            </NavLink>
            <NavLink to={'./WholesalePage'} className="navlink-animation">
              <li>
                Wholesale
              </li>
            </NavLink>
            <NavLink to={'./CateringPage'} className="navlink-animation">
              <li>
                Catering
              </li>
            </NavLink>

            <li onClick={openDonate} className='navlink-animation cursor-pointer'>
              Donate
            </li>
          </ul>
          <div className='flex items-center justify-center gap-10 ml-16 mt-1'>
            <li>
              <HiOutlineMenuAlt4 onClick={openMenu} className='text-[22px] mt-1 cursor-pointer hover:text-gray-400' />
            </li>
            <li>
              <BsCart2 onClick={openCart} className='text-[22px] cursor-pointer hover:text-gray-400' />
            </li>
          </div>
        </nav>
      </div>

      {/* Donate Section- */}
      {
        isDonate && (
          <div className='w-full h-auto overflow-hidden'>
            <motion.div
              initial={{ y: '-100vh' }}
              animate={{ y: '0' }}
              exit={{ y: '100vh' }}
              transition={{ duration: 0.8, ease: [0.2, 0.99, 0.2, 0.99] }}
              className='fixed top-0 left-0 grid xs:grid-cols-1 xl:grid-cols-3 xs:gap-y-10 sm:gap-y-0 xs:px-3 sm:px-5 md:px-7 xl:px-8 w-full min-h-[100vh] text-white bg-black overflow-hidden'>
              <div className='flex xs:items-start xl:items-end xs:col-span-1 lg:col-span-2 w-full h-auto xs:order-2 xl:order-1 xl:pb-3'>
                <div className='grid xs:grid-cols-2 sm:grid-cols-3 xs:gap-y-10 xl:pr-20 w-[100%] h-auto '>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}>
                    <h1 className='mb-3 text-[0.96em] font-medium text-gray-300'>
                      CONNECT WITH US
                    </h1>
                    <div className='flex flex-col gap-y-1 text-[0.9em] font-medium'>
                      {["Facebook", "Instagram", "Twitter", "LinkedIn", "YouTube"].map((item, idx) => {
                        return (
                          <p key={idx} onClick={openDonate} href='' className='inline-block hover:text-gray-400'>{item}</p>
                        )
                      })}
                    </div>
                  </motion.div>
                  <div className='flex items-start justify-center gap-x-2 pt-2'>
                    <div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.2, delay: 0.4 }}
                        className='xs:w-[50px] xs:h-[50px] sm:w-[60px] sm:h-[60px] lg:w-[80px] lg:h-[80px] rounded-full bg-[#ffff]'></motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 1.1, rotate: 7 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.4, delay: 0.55 }}>
                        <RiCloseLargeLine className='xs:w-[50px] xs:h-[50px] sm:w-[60px] sm:h-[60px] lg:w-[80px] lg:h-[80px]' />
                      </motion.div>
                    </div>
                    <div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.2, delay: 0.65 }}
                        className='xs:w-[50px] xs:h-[50px] sm:w-[60px] sm:h-[60px] lg:w-[80px] lg:h-[80px] rounded-full bg-[#ffff]'>

                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 1.1, rotate: 7 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.4, delay: 0.75 }}>
                        <RiCloseLargeLine className='xs:w-[50px] xs:h-[50px] sm:w-[60px] sm:h-[60px] lg:w-[80px] lg:h-[80px]' />
                      </motion.div>
                    </div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    className='sm:flex flex-col items-end '>
                    <h1 className='mb-3 text-[0.96em] font-medium text-gray-300'>
                      THE NITTY GRITTIES
                    </h1>
                    <div className='flex flex-col gap-y-1 text-[0.9em] font-medium'>
                      {["Good Things FAQs", "Good Food FAQs", "Good Places", "Careers", "Pathways"].map((item, idx) => {
                        return (
                          <p key={idx} onClick={openDonate} href='' className='inline-block hover:text-gray-400'>{item}</p>
                        )
                      })}
                    </div>
                  </motion.div>
                </div>
              </div>
              <motion.div
                initial={'hidden'}
                animate={'show'}
                variants={downToupAnimate}
                className='flex flex-col items-center justify-start w-full h-auto xs:order-1 xl:order-2'>
                <div className='flex justify-end w-full h-auto xs:py-10 md:py-14'>
                  <li>
                    <RiCloseLargeFill onClick={openDonate} className='text-[1.7em] font-black cursor-pointer' />
                  </li>
                </div>
                <motion.div>
                  <div className='flex xs:text-[8vw] sm:text-[4vw] lg:text-[3vw] xl:text-[2.7vw] font-black uppercase leading-[1.05] xs:tracking-[-0.5px] md:tracking-[-1px] overflow-hidden'>
                    <motion.h1
                      variants={downToupAnimate}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className='xs:w-full md:w-[60%] lg:w-[50%] xl:w-full'>
                      Thank you for donating to the Two Good Foundation. You are helping to change the course of a woman's life for good.
                    </motion.h1>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        )
      }

      {/* Responsinve Navbar */}
      {
        isMenu && (
          <div className='w-full h-auto overflow-hidden'>
            <motion.div
              initial={{ y: '-100vh' }}
              animate={{ y: '0' }}
              transition={{ duration: 0.8, ease: [0.2, 0.99, 0.2, 0.99] }}
              className='fixed top-0 left-0 grid xs:grid-cols-1 xl:grid-cols-3 xs:px-3 sm:px-5 md:px-8 w-full min-h-[100vh] text-white bg-black overflow-hidden'>
              <div className='flex xs:items-start xl:items-end xs:col-span-1 lg:col-span-2 w-full h-auto xs:order-2 xl:order-1 xl:pb-3'>
                <div className='grid xs:grid-cols-2 sm:grid-cols-3 xs:gap-y-10 w-full h-auto'>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}>
                    <h1 className='mb-3 text-[0.96em] font-medium text-gray-300'>
                      CONNECT WITH US
                    </h1>
                    <div className='flex flex-col gap-y-1 text-[0.9em] font-medium'>
                      {["Facebook", "Instagram", "Twitter", "LinkedIn", "YouTube"].map((item, idx) => {
                        return (
                          <p key={idx} onClick={openMenu} href='' className='inline-block hover:text-gray-400'>{item}</p>
                        )
                      })}
                    </div>
                  </motion.div>
                  <div className='flex items-start justify-center gap-x-2 pt-2'>
                    <div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.2, delay: 0.4 }}
                        className='xs:w-[50px] xs:h-[50px] sm:w-[60px] sm:h-[60px] lg:w-[80px] lg:h-[80px] rounded-full bg-[#ffff]'></motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 1.1, rotate: 7 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.4, delay: 0.55 }}>
                        <RiCloseLargeLine className='xs:w-[50px] xs:h-[50px] sm:w-[60px] sm:h-[60px] lg:w-[80px] lg:h-[80px]' />
                      </motion.div>
                    </div>
                    <div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.2, delay: 0.65 }}
                        className='xs:w-[50px] xs:h-[50px] sm:w-[60px] sm:h-[60px] lg:w-[80px] lg:h-[80px] rounded-full bg-[#ffff]'>

                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 1.1, rotate: 7 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.4, delay: 0.75 }}>
                        <RiCloseLargeLine className='xs:w-[50px] xs:h-[50px] sm:w-[60px] sm:h-[60px] lg:w-[80px] lg:h-[80px]' />
                      </motion.div>
                    </div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    className='sm:flex flex-col items-end '>
                    <h1 className='mb-3 text-[0.96em] font-medium text-gray-300'>
                      THE NITTY GRITTIES
                    </h1>
                    <div className='flex flex-col gap-y-1 text-[0.9em] font-medium'>
                      {["Good Things FAQs", "Good Food FAQs", "Good Places", "Careers", "Pathways"].map((item, idx) => {
                        return (
                          <p key={idx} onClick={openMenu} href='' className='inline-block hover:text-gray-400'>{item}</p>
                        )
                      })}
                    </div>
                  </motion.div>
                </div>
              </div>
              <motion.nav
                initial={'hidden'}
                animate={'show'}
                variants={downToupAnimate}
                className='flex flex-col items-center justify-start xs:pb-10 w-full h-auto xs:order-1 xl:order-2'>
                <div className='flex justify-end w-full h-auto xs:py-10 md:py-14'>
                  <li>
                    <RiCloseLargeFill onClick={openMenu} className='text-[1.7em] font-black cursor-pointer' />
                  </li>
                </div>
                <div className='w-full h-auto xs:mt-5 xl:mt-3'>
                  <ul className='flex flex-col xs:text-[10.2vw] sm:text-[9vw] lg:text-[7vw] xl:text-[4.5vw] font-black uppercase leading-[1.05] xs:tracking-[-0.5px] md:tracking-[-1px] xs:text-start xl:text-end '>
                    <NavLink className='overflow-hidden' to={'./'}>
                      <motion.li
                        variants={downToupAnimate}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        onClick={openMenu}>
                        Home
                      </motion.li>
                    </NavLink>
                    <NavLink className='overflow-hidden' to={'./ShopPage'}>
                      <motion.li
                        variants={downToupAnimate}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        onClick={openMenu}>
                        Shop
                      </motion.li>
                    </NavLink>
                    <NavLink className='overflow-hidden' to={'./WholesalePage'}>
                      <motion.li
                        variants={downToupAnimate}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        onClick={openMenu}>
                        Wholesale
                      </motion.li>
                    </NavLink>
                    <NavLink className='overflow-hidden' to={'./CateringPage'}>
                      <motion.li
                        variants={downToupAnimate}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        onClick={openMenu}>
                        Catering
                      </motion.li>
                    </NavLink>
                    <div onClick={openMenu} className='overflow-hidden cursor-pointer'>
                      <motion.li
                        variants={downToupAnimate}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        onClick={openDonate}>
                        Donate
                      </motion.li>
                    </div>
                  </ul>
                </div>
              </motion.nav>
            </motion.div>
          </div>
        )
      }

      {/* Cart Section */}
      {
        isCart && (
          <div className='w-full h-screen overflow-hidden'>
            <motion.div
              initial={{ y: '-100vh' }}
              animate={{ y: '0' }}
              exit={{ y: '100vh' }}
              transition={{ duration: 0.8, ease: [0.2, 0.99, 0.2, 0.99] }}
              className='fixed z-[1] top-0 left-0 pb-10 w-full min-h-[10vh] text-gray-100 bg-black overflow-hidden'>
              <div className='flex justify-end w-full h-auto py-8 xs:px-4 sm:px-5 md:px-8'>
                <li>
                  <RiCloseLargeFill onClick={openCart} className='text-[1.7em] font-black cursor-pointer' />
                </li>
              </div>
              <div className='flex flex-col items-center justify-center gap-y-4 mt-10 overflow-hidden'>
                <motion.p
                  initial={{ opacity: 0, }}
                  whileInView={{ opacity: 1, }}
                  transition={{ duration: 0.4, delay: 0.15, ease: easeOut }}
                  className='px-4 mb-1 xs:text-[1.1em] md:text-[1.2em] lg:text-[1.3em] font-medium text-center'>
                  Your cart is empty.
                </motion.p>
                <NavLink to={"./ShopPage"}>
                  <motion.button
                    initial={{ opacity: 0, }}
                    whileInView={{ opacity: 1, }}
                    transition={{ duration: 0.4, delay: 0.25, ease: easeOut }}
                    onClick={openCart}
                    className='xs:px-8 xs:py-4 lg:px-14 lg:py-4 xs:text-[0.8em] md:text-[0.9em] lg:text-[1em] text-nowrap font-medium tracking-[0.2px] rounded-full border-2 border-gray-200 hover:text-gray-800 xs:hover:px-12 lg:hover:px-16 duration-200'>
                    SEE ALL GOOD THINGS
                  </motion.button>
                </NavLink>
              </div>
              <div className='mt-10 py-1 w-full h-auto xs:text-[10vw] md:text-[8vw] lg:text-[7vw] font-black border-t-[2px] border-b-[2px] border-gray-10'>
                <div id='cart-marquee-right' className='flex xs:gap-x-10 md:gap-x-20 lg:gap-x-20 w-full h-auto'>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                  <p>CAET</p>
                </div>
              </div>
              <div className='mt-5 py-1 w-full h-auto xs:text-[10vw] md:text-[8vw] lg:text-[7vw] font-black border-t-[2px] border-b-[2px] border-gray-10'>
                <div id='cart-marquee-left' className='flex xs:gap-x-10 md:gap-x-20 lg:gap-x-20 w-full h-auto'>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                  <p>EMPTY</p>
                </div>
              </div>
            </motion.div>
          </div>
        )
      }

    </header>
  )
}

export default HeaderSection