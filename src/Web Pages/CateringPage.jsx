import React from 'react'
import { easeInOut, easeOut, motion } from 'motion/react'
import { GoArrowUpRight } from "react-icons/go";
import SEO from '../Components/SEO';

const CateringPage = () => {
  return (
    <>
      <SEO title="Catering | Two Good Co" desc="This is Catering Page | Our Website Two Good Co" />

      <section>
        <div className='flex flex-col w-full h-auto xs:px-3 md:px-4 xs:pt-32 md:pt-48 lg:pt-52 xl:pt-48 pb-1'>
          <div className='grid grid-cols-1 xs:py-3 md:py-4 lg:py-7 xs:pt-5 md:pt-10 lg:pt-14 w-full h-auto'>
            <div className='flex xs:gap-x-3 sm:gap-x-5 lg:gap-x-10 py-1 text-[16vw] font-black leading-[0.75] xs:tracking-[-1.8px] lg:tracking-[-6px] text-nowrap overflow-hidden'>
              <motion.h1
                initial={{ opacity: 0, y: 300 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.53, ease: easeOut, delay: 0.1 }}
                viewport={{ once: true }}
                className=''>
                GOOD
              </motion.h1>
              <motion.h1
                initial={{ opacity: 0, y: 300 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.53, ease: easeOut, delay: 0.3 }}
                viewport={{ once: true }}>
                FOOD.
              </motion.h1>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, }}
            animate={{ opacity: 1, }}
            transition={{ duration: 0.6, ease: easeInOut, delay: 0.6 }}
            className='flex flex-col items-center justify-center w-full h-auto'>
            <div className=' w-[100%] h-auto py-1 overflow-hidden'>
              <img className='w-full h-full object-cover' src="./img/USE-SGA_8170_LR.avif" alt="hero-bannar" />
            </div>
            <div className='flex flex-col items-center w-full h-auto xs:pt-10 md:pt-16 lg:pt-24 text-center'>
              <h1 className='xs:w-[95%] sm:w-[80%] md:w-[80%] lg:w-[70%] xl:w-[50%] xs:text-[1.5em] md:text-[2.1em] lg:text-[3em] font-black xs:leading-[1.05] md:leading-[1] xs:tracking-[-0.4px] md:tracking-[-0.5px] lg:tracking-[-1px]'>
                WE BELIEVE THAT GOOD FOOD, PREPARED WITH LOVE + CARE, CAN CHANGE THE COURSE OF SOMEONE'S LIFE.
              </h1>
              <a href='' className='inline-flex items-center gap-x-1 text-[0.85em] tracking-[0.5px] mt-7 underline underline-offset-8 cursor-pointer text-gray-700 hover:text-gray-400'>
                BOOK CATERING TODAY <GoArrowUpRight />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      <section>
        <div className='xs:px-3 md:px-4 w-full h-auto pb-2'>
          <div className='grid md:grid-cols-1 xl:grid-cols-3 w-full h-auto xs:pt-14 md:pt-20 lg:pt-20 xl:pt-40'>
            <div className='flex flex-col items-start gap-y-5 w-full h-auto xs:pr-0 xl:pr-16 xs:order-2 xl:order-1'>
              <h1 className='xs:text-[1.1em] md:text-[1.7em] lg:text-[1.4em] xl:text-[1.2em] leading-[1.23] font-black text-gray-900'>
                EVERY TWO GOOD MEAL IS INSPIRED BY TWO CORE BELIEFS:
              </h1>
              <ul className='px-8 xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                <li className=' list-decimal mb-1'>Food is more than food.</li>
                <li className=' list-decimal mb-1'>All are equal around our table.</li>
              </ul>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                We reach for sustainable ingredients, local suppliers, home-grown produce and holistic preparation methods. Between organic ingredients, wasteless cooking techniques and the art of presentation, we explore the space between simplicity and luxury. We sit together to share lunch every single day, knowing the power that food has to bring people together; as a grounding ritual, an act of generosity and a practise of gratitude.
              </p>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                Two Good Food honours the magic when good food not only fills the belly, but also fills the heart; whether it’s served to a CEO at a multi-million-dollar event, or to a woman taking refuge in a shelter, who had no idea where her next meal was coming from..
              </p>
              <a href='' className='inline-flex items-center gap-x-1 underline underline-offset-8 mt-4 text-[0.85em] tracking-[0.2px] text-gray-700 hover:text-gray-400 duration-200'>
                EXPLORE GOOD FOOD CATERING TODAY <GoArrowUpRight />
              </a>
            </div>
            <div className='flex items-start justify-center xs:gap-x-2 md:gap-x-4 lg:col-span-2 xs:py-10 xl:py-0 w-full xs:order-1 xl:order-2'>
              <div className='xs:w-[100%] md:w-[80%] xl:w-[46%] h-auto overflow-hidden'>
                <motion.img
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  data-scroll data-scroll-speed="0"
                  className='w-full h-auto object-cover' src="./img/1.avif" alt="" />
              </div>
              <div className='xs:w-[100%] md:w-[80%] xl:w-[46%] h-auto overflow-hidden'>
                <motion.img
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  data-scroll data-scroll-speed="0"
                  className='w-full h-auto object-cover' src="./img/TwoGood_JenShaw_Photo_KatieKarrs.avif" alt="" />
              </div>
            </div>
          </div>
          <div className='grid xs:grid-cols-1 md:grid-cols-2 xs:gap-y-6 md:gap-y-0  w-full h-auto xs:pt-16 md:pt-20 xl:pt-24'>
            <div className='xs:w-[100%] md:w-[70%] xl:w-[65%] h-auto overflow-hidden'>
              <motion.img
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className='w-full h-auto object-cover' src="./img/3 copy.avif" alt="" />
            </div>
            <div className='xs:w-[100%] md:w-[70%] xl:w-[65%] h-auto overflow-hidden'>
              <motion.img
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className='w-full h-auto object-cover' src="./img/5 copy.avif" alt="" />
            </div>
          </div>
          <div className='grid xs:grid-cols-1 md:grid-cols-3 xs:order-1 xl:order-2'>
            <div></div>
            <div className='md:col-span-2 xs:w-[100%] md:w-[100%] pt-6 h-auto overflow-hidden'>
              <motion.img
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className='w-full h-auto object-cover' src="./img/grid xsgrid-cols-1 mdgrid-cols-2.avif" alt="" />
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className='w-full h-auto xs:px-3 md:px-4 pb-1'>
          <div className='grid md:grid-cols-1 xl:grid-cols-3 w-full h-auto xs:pt-14 md:pt-20 lg:pt-20 xl:pt-40'>
            <div className='flex flex-col items-start gap-y-5 w-full h-auto xs:pr-0 xl:pr-20 xs:order-2 xl:order-1'>
              <h1 className='xs:text-[1.2em] md:text-[1.75em] lg:text-[1.5em] xl:text-[1.3em] leading-[1.23] font-black text-gray-900'>
                MADE WITH LOVE BY THE WOMEN OF OUR WORK WORK PROGRAM.
              </h1>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                Our Work Work employment pathways program is where we create the greatest impact. By hiring the vulnerable women from the shelters we serve in our very own kitchens, we can empower them to re-establish their self-belief and independence after domestic violence and homelessness, while bridging the ‘love and skills’ gap in their journey to re-entering the workforce after living in crisis.
              </p>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                Every catering order has been made with love and care, generating life-changing employment hours for women rebuiding their lives and finding their way home again.
              </p>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                If you can, learn their stories; let yourself fall into their words. We swear, it makes the food taste so much better.
              </p>
              <a href='' className='inline-flex items-center gap-x-1 underline underline-offset-8 mt-4 text-[0.85em] tracking-[0.2px] text-gray-700 hover:text-gray-400 duration-200'>
                READ THEIR STORIES <GoArrowUpRight />
              </a>
            </div>
            <div className='flex items-start justify-center xs:gap-x-2 md:gap-x-4 lg:col-span-2 xs:py-10 xl:py-0 w-full xs:order-1 xl:order-2'>
              <div className='xs:w-[100%] md:w-[80%] xl:w-[46%] h-auto overflow-hidden'>
                <motion.img
                  initial={{ scale: 1.05 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  data-scroll data-scroll-speed="0"
                  className='w-full h-auto object-cover' src="./img/Green-Tomato-Bush-Basil-Chutney-Two-Good-Co.avif" alt="" />
              </div>
              <div className='xs:w-[100%] md:w-[80%] xl:w-[46%] h-auto overflow-hidden'>
                <motion.img
                  initial={{ scale: 1.05 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  data-scroll data-scroll-speed="0"
                  className='w-full h-auto object-cover' src="./img/WWW_0061.avif" alt="" />
              </div>
            </div>
          </div>
          <div className='flex items-center justify-between xs:pt-20 md:pt-24 w-full lg:pt-28 xs:text-[0.7em] sm:text-[0.9em] border-b-[2px] border-gray-300 text-gray-700'>
            <p>FILLING BELLIES,</p>
            <p>FILLING HEARTS.</p>
          </div>
        </div>
      </section>
      <section>
        <div className='w-full h-auto xs:px-3 md:px-4 pb-5'>
          <div className='grid md:grid-cols-1 xl:grid-cols-3 w-full h-auto xs:pt-14 md:pt-20 lg:pt-20 xl:pt-40'>
            <div className='flex flex-col items-start gap-y-5 w-full h-auto xs:pr-0 xl:pr-20 xs:order-2 xl:order-1'>
              <h1 className='xs:text-[1.2em] md:text-[1.75em] lg:text-[1.5em] xl:text-[1.3em] leading-[1.23] font-black text-gray-900'>
                FROM DROP-BOX TO WAITERED SERVICE, OUR EVENT CATERING DOES IT ALL.
              </h1>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                "How many conferences have you been to where you're deliberating over the menu? Do you get the delicious baguette that comes with the best brownie you've ever had, or do you opt for the wrap and the goodness-filled bliss ball?
              </p>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                It was such a joy woking with Two Good again for Purpose Conference 2023. We were so impressed by the team's ability to feed 1,000 people in a totally professional manner, with such delicious and lovingly cooked meals. They do so with the calm and commitment that you can only dream of, all the while they're helping empower and employ women at risk of homelessness.
              </p>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                The feedback by our delegates about the food Two Good served across the entire two days of our event has been overwhelmingly positive - we can’t wait to work together again."
              </p>
              <a href='' className='inline-flex items-center gap-x-1 underline underline-offset-8 mt-4 text-[0.8em] tracking-[0.2px] text-gray-700 hover:text-gray-400 duration-200'>
                CHECK OUT OUR EVENT CATERING MENUS <GoArrowUpRight />
              </a>
              <a href='' className='inline-flex items-center gap-x-1 underline underline-offset-8 mt-4 text-[0.8em] tracking-[0.2px] text-gray-700 hover:text-gray-400 duration-200'>
                ENQUIRE ABOUT EVENT CATERING TODAY <GoArrowUpRight />
              </a>
            </div>
            <div className='flex items-start justify-center xs:gap-x-2 md:gap-x-4 lg:col-span-2 xs:py-10 xl:py-0 w-full xs:order-1 xl:order-2'>
              <div className='xs:w-[100%] md:w-[80%] xl:w-[47%] h-auto overflow-hidden'>
                <motion.img
                  initial={{ scale: 1.05 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  data-scroll data-scroll-speed="0"
                  className='w-full h-auto object-cover' src="./img/Purpose_Conference_2023_Elin_Bandmann-258.avif" alt="" />
              </div>
              <div className='xs:w-[100%] md:w-[80%] xl:w-[47%] h-auto overflow-hidden'>
                <motion.img
                  initial={{ scale: 1.05 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  data-scroll data-scroll-speed="0"
                  className='w-full h-auto object-cover' src="./img/230920-TwoGoodCo-Fundraiser-CarriageWorks-PatStevenson-108.avif" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className='w-full h-auto xs:px-3 md:px-4 xs:pt-14 md:pt-20 lg:pt-20 xl:pt-40 pb-5'>
          <div className='flex items-center justify-center xs:py-10 lg:py-20'>
            <h1 className='xs:w-[100%] sm:w-[80%] md:w-[80%] lg:w-[70%] xl:w-[45%] xs:text-[1.6em] md:text-[2.1em] lg:text-[3em] font-black xs:leading-[1.06] md:leading-[1] xs:tracking-[-0.4px] md:tracking-[-0.5px] lg:tracking-[-1px] text-center'>
              STAFF LUNCHES THAT NOURISH HEARTS + MINDS.
            </h1>
          </div>
          <div className='grid md:grid-cols-1 xl:grid-cols-3 w-full h-auto'>
            <div className='flex flex-col items-start gap-y-5 w-full h-auto xs:pr-0 xl:pr-20 xs:order-2 xl:order-1'>
              <h1 className='xs:text-[1.2em] md:text-[1.75em] lg:text-[1.5em] xl:text-[1.3em] leading-[1.23] font-black text-gray-900'>
                STAFF LUNCHES + OFFICE CATERING THAT SERVE UP SOME TEAM MORALE.
              </h1>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                “We have been relying on Two Good to provide lunches for our staff of 50 here at Vivcourt (we are a finance firm in Paddington). We aim to source all of our catering from social enterprises, and Two Good is one that is fulfilling beyond our stomachs.
              </p>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                The food provided by Two Good is always utterly fresh, with plenty of green, leafy healthy options, and catering to our different dietary requirements. All food items have been top quality.`
              </p>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                When it comes to the delivery of the food, it is always right on time (very helpful for our busy office), and the staff are kind and communicative around our orders. It's also always a pleasant few minutes in the day visiting with G or Two Good's other team members who deliver the food to our door. Another plus is the light cardboard, recyclable packaging of the food, with minimal plastic and tinfoil; this is much appreciated.
              </p>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                Overall, the front end of Two Good that we enjoy is delicious, professional, clean and kind. Our experience is nurtured by the back end, that we see less of, knowing the enormous and extraordinary changes in the lives of the women working at Two Good, who are working so hard.
              </p>
              <p className='xs:text-[1em] md:text-[1.5em] lg:text-[1.3em] xl:text-[1em] leading-[1.55] text-gray-800'>
                We are big fans!"
              </p>
              <h1 className='xs:text-[1em] md:text-[1.2em] lg:text-[1.1em] xl:text-[1.1em] leading-[1.25] font-black text-gray-900'>
                - Elizabeth McDougal, Office Manager, Vivcourt
              </h1>
              <a href='' className='inline-flex items-center gap-x-1 underline underline-offset-8 mt-2 text-[0.8em] tracking-[0.2px] text-gray-700 hover:text-gray-400 duration-200'>
                ORDER LUNCH FOR YOUR TEAM <GoArrowUpRight />
              </a>
            </div>
            <div className='flex items-start justify-center xs:gap-x-2 md:gap-x-4 lg:col-span-2 xs:py-10 xl:py-0 w-full xs:order-1 xl:order-2'>
              <div className='xs:w-[100%] md:w-[80%] xl:w-[49%] h-auto overflow-hidden'>
                <motion.img
                  initial={{ scale: 1.05 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  data-scroll data-scroll-speed="0"
                  className='w-full h-auto object-cover' src="./img/8.avif" alt="" />
              </div>
              <div className='xs:w-[100%] md:w-[80%] xl:w-[49%] h-auto overflow-hidden'>
                <motion.img
                  initial={{ scale: 1.05 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  data-scroll data-scroll-speed="0"
                  className='w-full h-auto object-cover' src="./img/7.avif" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default CateringPage