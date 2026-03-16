import { easeInOut, easeOut, motion, } from 'motion/react'
import { IoIosArrowForward } from "react-icons/io";
import SEO from '../Components/SEO';

//* product Card Arry
const productCard = [
  {
    id: 1,
    key: '1',
    bg_img: './img/DSC0079_Dexter Kim.avif',
    showImg_1: './img/Two Hugs Candle Two Good Co.avif',
    showImg_2: './img/Two Kisses Candle Two Good Co.avif',
  },
  {
    id: 2,
    key: '2',
    bg_img: './img/Screenshot 2025-06-18 at 4.26.53 PM.avif',
    showImg_1: './img/Love-Care-Pack-Expanded-Two-Good-Co.avif',
    showImg_2: './img/Donate-20-meals-womens-shelter-two-good-co.avif',
  },
  {
    id: 3,
    key: '3',
    bg_img: './img/Website Slider Slice Images (18).avif',
    showImg_1: './img/Cleanse & Nourish Hand Wash Two Good Co.avif',
    showImg_2: './img/Cleanse & Nourish Hand Wash Two Good Co.avif',
  },
];

//* Animation Motion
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

const HomePage = () => {
  return (
    <>
    <SEO title="Home | Two Good Co"  desc="This is Home Page | Our Website Two Good Co" />
    
      <section>
        <div className='flex flex-col w-full h-auto xs:px-3 md:px-4 xs:pt-32 md:pt-48 lg:pt-52 xl:pt-48 pb-1'>
          <div className='grid grid-cols-1 xs:pt-5 md:pt-10 lg:pt-14 w-full h-auto'>
            <div className='col-span-1 py-1 overflow-hidden'>
              <motion.h1
                initial={{ opacity: 0, y: 300 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easeOut, delay: 0.1 }}
                viewport={{ once: true }}
                className='text-[16vw] font-black leading-[0.75] xs:tracking-[-1.8px] lg:tracking-[-6px] text-nowrap'>CHANGE</motion.h1>
            </div>
            <div className='flex items-center justify-start xs:gap-4 md:gap-6 lg:gap-10 xl:gap-20 col-span-2 py-1 text-[16vw] font-black leading-[0.9] xs:tracking-[-1.8px] lg:tracking-[-6px] text-nowrap overflow-hidden'>
              <motion.h1
                initial={{ opacity: 0, y: 300 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easeOut, delay: 0.3 }}
                viewport={{ once: true }}>
                THE
              </motion.h1>
              <motion.h1
                initial={{ opacity: 0, y: 300 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easeOut, delay: 0.41 }}
                viewport={{ once: true }}>
                COURSE
              </motion.h1>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, }}
            animate={{ opacity: 1, }}
            transition={{ duration: 0.6, ease: easeInOut, delay: 0.6 }}
            className='flex flex-col items-center justify-center w-full h-auto'>
            <div className=' w-[100%] h-auto py-1 overflow-hidden'>
              <img className='w-full h-full object-cover' src="./img/DexterKim.avif" alt="hero-bannar" />
            </div>
            <div className='flex flex-col items-center w-full h-auto py-10'>
              <h1 className='xs:text-[1.8em] md:text-[2.1em] lg:text-[2.7em] font-black text-gray-950'>
                TAKE THE PLEDGE.
              </h1>
              <p className='mt-1 xs:text-[0.95em] md:text-[0.99em] lg:text-[1em] leading-[1.38] text-center text-gray-900'>
                Support and empower women experiencing domestic violence, every day of the year.
              </p>
              <p className='text-[0.8em] tracking-[0.5px] mt-7 underline underline-offset-4 cursor-pointer text-gray-700 hover:text-gray-400'>
                LEARN MORE TODAY.
              </p>
            </div>
            <div className='flex items-center justify-between pt-12 w-full xs:text-[0.7em] sm:text-[0.9em] border-b-[2px] border-gray-300 text-gray-700'>
              <p>BUY GOOD</p>
              <p>BUY GOOD</p>
            </div>
          </motion.div>
        </div>
      </section>
      <section>
        <div className='grid xs:grid-cols-1 lg:grid-cols-3 lg:gap-x-3 gap-y-1 py-5 w-full h-auto overflow-hidden'>
          {
            productCard.map((item, idx, id) => {
              return (
                <div key={idx} className='relative min-h-[10vh] overflow-hidden'>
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
                        transition={{ duration: 0.5, delay: 0.1 }}
                        id='showProduct' className='grid grid-cols-2 px-3 py-5 absolute xs:w-[80%] md:w-[50%] lg:w-[70%] h-auto rounded-md bg-[#ebe6e4]'>
                        <div className='w-full h-auto pb-4 overflow-hidden'>
                          <img className='w-full h-auto object-cover' src={item.showImg_1} alt="" />
                        </div>
                        <div className='w-full h-auto pb-4 overflow-hidden'>
                          <img className='w-full h-auto object-cover' src={item.showImg_2} alt="" />
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              )
            })
          }
        </div>
      </section>
      <section>
        <div className='grid xs:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 xs:px-3 md:px-4 w-full h-auto xs:pb-12 lg:pb-10 lg:py-20'>
          <motion.div
            initial="hidden" whileInView="show" variants={headingAnimation} viewport={{ once: true }}
            className='flex flex-col xs:items-center lg:items-start xs:justify-center lg:justify-start xs:py-6 md:py-5 lg:py-0 xs:pl-0 lg:pl-6 xl:pl-10 w-full xl:col-span-2 text-nowrap uppercase xs:text-[8vw] md:text-[3vw] lg:text-[2.6vw] font-black leading-[1.08]'>
            <motion.p
              transition={{ duration: 0.6, delay: 0.2, ease: easeOut }}
              variants={headingAnimation}>
              We believe in people,
            </motion.p>
            <motion.p
              transition={{ duration: 0.6, delay: 0.4, ease: easeOut }}
              variants={headingAnimation}
            >
              until they believe in
            </motion.p>
            <motion.p
              transition={{ duration: 0.6, delay: 0.6, ease: easeOut }}
              variants={headingAnimation}>
              themselves again.
            </motion.p>
          </motion.div>
          <div className='flex flex-col xs:items-center lg:items-start justify-center gap-y-4 xs:px-1 md:px-10 lg:px-0 lg:pr-2 xl:pr-16 w-full xs:text-[0.9em] md:text-[1em] lg:text-[1em] font-normal leading-[1.6] xs:text-center lg:text-start'>
            <p>
              Everything we do is designed to rebuild self worth and independence, in order to break free from the cycle of disadvantage.
            </p>
            <p>
              With every purchase you make with us, you're helping to change the course of someone's life; you're walking alongside vulnerable women as they find their way home again.
            </p>
            <a href='' className='inline-flex mt-5 text-[0.8em] tracking-[0.5px] text-gray-700 hover:text-gray-400 uppercase font-normal underline underline-offset-4'>
              shop to Support
            </a>
          </div>
        </div>
      </section>
      <section>
        <div className='grid grid-cols-2 xs:gap-y-16 md:gap-y-28 xl:gap-y-36 w-full h-auto xs:px-2 md:px-4 xs:py-10 md:py-16 lg:py-20 xl:py-28'>
          <div className='flex flex-col items-center justify-start gap-10 w-full h-auto overflow-hidden'>
            <img className='xs:w-[90%] md:w-[80%] lg:w-[65%] min-h-10 object-cover' src="./img/Hugs-Kisses-Pack-Two-Good-Co.avif" alt="" />
            <div className='flex flex-col items-center justify-start gap-y-1 w-full text-center xs:text-[0.8em] md:text-[0.95em] lg:text-[0.92em] leading-[1.4] font-normal'>
              <p>Two Kisses & Two Hugs Candles & Spray Pack</p>
              <span>$169</span>
            </div>
          </div>
          <div className='flex flex-col items-center justify-start gap-10 w-full h-auto overflow-hidden'>
            <img className='xs:w-[90%] md:w-[80%] lg:w-[65%] h-auto object-cover' src="./img/68.avif" alt="" />
            <div className='flex flex-col items-center justify-start gap-y-1 w-full text-center xs:text-[0.8em] md:text-[0.95em] lg:text-[0.92em] leading-[1.4] font-normal'>
              <p >Strawberry Gum Leaf, Coriander, Basil + Mint Candle</p>
              <span>$59</span>
            </div>
          </div>
          <div className='flex flex-col items-center justify-start gap-20 w-full h-auto overflow-hidden'>
            <img className='xs:w-[90%] md:w-[80%] lg:w-[65%] min-h-10 object-cover' src="./img/Donate-20-meals-womens-shelter-two-good-co (1).avif" alt="" />
            <div className='flex flex-col items-center justify-start gap-y-1 w-full text-center xs:text-[0.8em] md:text-[0.95em] lg:text-[0.92em] leading-[1.4] font-normal'>
              <p>Donate 20 Meals To A Women's Shelter</p>
              <span>$200</span>
            </div>
          </div>
          <div className='flex flex-col items-center justify-start gap-20 w-full h-auto overflow-hidden'>
            <img className='xs:w-[90%] md:w-[80%] lg:w-[65%] h-auto object-cover' src="./img/Website Products (5).avif" alt="" />
            <div className='flex flex-col items-center justify-start gap-y-1 w-full text-center xs:text-[0.8em] md:text-[0.95em] lg:text-[0.92em] leading-[1.4] font-normal'>
              <p>Two Good Co. Hoodie</p>
              <p>$140</p>
            </div>
          </div>
        </div>
        <div className='flex items-center justify-center xs:px-3 md:px-4 xs:pt-0 lg:pt-8 w-full'>
          <div className='flex items-center justify-between pt-12 w-full xs:text-[0.7em] sm:text-[0.9em] uppercase border-b-[2px] border-gray-300 text-gray-800'>
            <p>Words of Goodness</p>
            <p>Messages of Love & Support</p>
          </div>
        </div>
      </section>
      <section>
        <div className='flex flex-col items-center justify-start xs:gap-y-10 md:gap-y-14 lg:gap-y-16 xl:gap-y-20 w-full h-auto text-center xs:py-12 md:py-20 lg:py-24 '>
          <div className='xs:w-[95%] md:w-[80%] lg:w-[75%] xl:w-[70%] xs:text-[8vw] md:text-[6vw] lg:text-[4vw] font-black uppercase xs:tracking-[-1px] md:tracking-[-2px] leading-[0.95] text-gray-950'>
            <h1>
              Best Shampoo + Conditioner - very happy!
            </h1>
          </div>
          <motion.div
            initial="hidden" whileInView="show" variants={headingAnimation} viewport={{ once: true }}
            className='flex flex-col gap-y-4'>
            <motion.button
              transition={{ duration: 0.6, delay: 0.2, ease: easeOut }}
              variants={headingAnimation}
              className='xs:px-8 xs:py-4 lg:px-14 lg:py-4 xs:text-[0.76em] md:text-[0.9em] lg:text-[0.85em] text-nowrap font-medium uppercase tracking-[0.2px] rounded-full text-gray-100 bg-gray-950 hover:text-gray-400 xs:hover:px-12 lg:hover:px-16 duration-200'>
              send your own message
            </motion.button>
            <motion.p
              transition={{ duration: 0.6, delay: 0.4, ease: easeOut }}
              variants={headingAnimation}
              className='xs:text-[0.9em] md:text-[0.95em] lg:text-[0.96em] leading-[1.35] text-nowrap'>
              Sometimes it’s the smallest actions <br /> that can make the biggest impact.
            </motion.p>
          </motion.div>
        </div>
      </section>
      <section>
        <div className='grid md:grid-cols-1 lg:grid-cols-3 w-full h-auto xs:px-3 md:px-4 xs:pt-12 md:pt-10 lg:pt-20 xl:pt-36'>
          <div className='flex flex-col xs:items-center lg:items-start gap-y-4 w-full h-auto xs:text-center xl:text-start xl:pr-16'>
            <h1 className='xs:text-[1.7em] md:text-[1.92em] lg:text-[1.7em] font-black text-gray-900'>
              OUR IMPACT.
            </h1>
            <div className='flex flex-col xs:gap-y-2 lg:gap-y-5 xs:px-1 xl:px-0 xs:text-[0.95em] md:text-[0.97em] lg:text-[1em] xl:text-[0.95em] leading-[1.55] text-gray-900'>
              <p>The thing is, we don't save anyone.</p>
              <p>What we do is provide a safe space for women to change the course of their own lives.</p>
              <p>After many years of living in crisis, abuse and complex trauma, restoring self-worth is foundational for independence. We believe that through experiences that promote love and respect, we can spark and nurture a sense of self-worth for those on the path of healing.</p>
            </div>
            <a href='' className='inline-flex text-gray-600 hover:text-gray-400 text-[0.8em] tracking-[0.5px] underline underline-offset-4 xs:mb-10 lg:mb-0 xs:mt-4 lg:mt-7 duration-200'>
              HERE'S HOW WE DO IT
            </a>
          </div>
          <div className='flex items-center justify-center gap-x-2 lg:col-span-2 w-full'>
            <div className='xs:w-[100%] md:w-[80%] xl:w-[45%] h-auto overflow-hidden'>
              <motion.img
                initial={{ scale: 1.07 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className='w-full h-auto object-cover' src="./img/Christina-Maria-Jes-Lindsay-9143.avif" alt="" />
            </div>
            <div className='xs:w-[100%] md:w-[80%] xl:w-[45%] h-auto overflow-hidden'>
              <motion.img
                initial={{ scale: 1.07 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className='w-full h-auto object-cover' src="./img/Patricia-Work-Work-Good-Stories-Two-Good-Co.avif" alt="" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage