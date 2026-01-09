'use client';
import { motion, useReducedMotion } from 'framer-motion';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  const slideUpVariants = {
    hidden: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : 20 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    }
  };

  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  return (
    <motion.section 
      className="min-h-screen bg-rhubarb-black flex items-center px-6 md:px-12 lg:px-20 py-20"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
        
        {/* Left Column - Main Message */}
        <div className="lg:col-span-3 flex flex-col justify-center space-y-6">
          
          {/* Main Headline */}
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-rhubarb-cream leading-tight"
            variants={slideUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
          >
            We make businesses{' '}
            <span className="block mt-2">
              harder to ignore.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            className="text-lg md:text-xl lg:text-2xl text-rhubarb-cream/80 font-light max-w-2xl"
            variants={fadeInVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
          >
            Precise communication to convey brand essence
          </motion.p>

        </div>

        {/* Right Column - Brand Identity */}
        <div className="lg:col-span-2 flex flex-col justify-center space-y-8">
          
          {/* Brand Name with Stylized Layout */}
          <motion.div
            className="space-y-2"
            variants={slideUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.6 }}
          >
            <div className="text-rhubarb-cream font-bold">
              <div className="text-3xl md:text-4xl lg:text-5xl leading-none">
                Rh<span className="inline-block -ml-1">ub</span>
              </div>
              <div className="text-3xl md:text-4xl lg:text-5xl leading-none -mt-1">
                arb
              </div>
            </div>
            <div className="text-xs md:text-sm text-rhubarb-cream tracking-widest uppercase">
              Collective
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.div
            className="space-y-1"
            variants={fadeInVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.8 }}
          >
            <div className="text-base md:text-lg text-rhubarb-cream font-semibold tracking-wide">
              CREATIVE AGENCY
            </div>
          </motion.div>

          {/* Emphasized Text */}
          <motion.div
            variants={fadeInVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.0 }}
          >
            <div className="text-2xl md:text-3xl lg:text-4xl text-rhubarb-cream font-black tracking-tight">
              SIMPLIFIED.
            </div>
          </motion.div>

        </div>

      </div>
    </motion.section>
  );
}