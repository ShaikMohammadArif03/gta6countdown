'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GtaCountdownFlipProps {
  value: number;
  label: string;
}

export default function GtaFlipUnit({ value, label }: GtaCountdownFlipProps) {
  const [prevValue, setPrevValue] = useState(value);

  useEffect(() => {
    if (value !== prevValue) {
      setPrevValue(value);
    }
  }, [value, prevValue]);

  return (
    <div className="flex flex-col items-center select-none w-1/5 perspective">
      {/* Flip animation container */}
      <div className="relative w-full">
        {/* Previous value top half */}
        <div className="overflow-hidden rounded-lg">
          <motion.div
            key={prevValue}
            initial={{ rotateX: 0 }}
            animate={{ rotateX: -90 }}
            exit={{ rotateX: -90 }}
            transition={{ duration: 0.3 }}
            className="bg-black text-white font-[Helvetica_Condensed_Bold] text-[15vw] sm:text-[12vw] md:text-[10vw] lg:text-[8vw] p-2"
          >
            {String(prevValue).padStart(2, '0')}
          </motion.div>
        </div>

        {/* Current value bottom half */}
        <div className="overflow-hidden -mt-[1px] rounded-lg">
          <AnimatePresence>
            <motion.div
              key={value}
              initial={{ rotateX: 90 }}
              animate={{ rotateX: 0 }}
              exit={{ rotateX: 90 }}
              transition={{ duration: 0.3 }}
              className="bg-black text-white font-[Helvetica_Condensed_Bold] text-[15vw] sm:text-[12vw] md:text-[10vw] lg:text-[8vw] p-2 absolute top-0 left-0 w-full"
            >
              {String(value).padStart(2, '0')}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-1 text-xs sm:text-sm md:text-base text-white/70 tracking-wider">
        {label}
      </p>
    </div>
  );
}
