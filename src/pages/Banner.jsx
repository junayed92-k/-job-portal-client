import React from 'react';
import { motion } from "motion/react"



const Banner = () => {
    return (
        <div className=''>
            <div className="hero bg-base-200 min-h-96 ">
  <div className="hero-content flex-col lg:flex-row-reverse gap-32">
    <div className='flex-1'>
        <motion.img
      src="/src/assets/team/team.jpg.jpg"
      animate={{y: [100, 150, 100]}}
      transition={{duration: 5, repeat: Infinity}}
      className="max-w-sm rounded-t-[40px] border-indigo-600 rounded-br-[40px] border-s-8 border-b-8 shadow-2xl"
    />
     <motion.img
      src="/src/assets/team/team2.png.jpg"
      animate={{x: [100, 150, 100]}}
      transition={{duration: 10, delay: 5, repeat: Infinity}}
      className="max-w-sm rounded-t-[40px] border-indigo-600 rounded-br-[40px] border-s-8 border-b-8 shadow-2xl"
    />
    </div>
    
    <div className='text-left flex-1'>
      {/* <motion.h1 
      animate={{
        rotate: 20,
        transition: {duration: 6}
      }}
      className="text-5xl font-bold">Latest Jobs For You!</motion.h1> */}
       <motion.h1
      initial={{scale: 0}} 
      animate={{
        scale: 1, transition: {duration: 4}
      }}
      className="text-5xl font-bold text-left">Latest   
      <motion.span
      animate={{
        color: ['#57F527', '#B027F5', '#F52727'],
        transition: {duration: 3, repeat: Infinity}
      }}
      > Jobs </motion.span> 
      For You!</motion.h1>
      <p className="py-6 text-left">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <button className="btn btn-primary ">Get Started</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Banner;