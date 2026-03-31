import { AnimatePresence, motion } from 'framer-motion';

const textVariants = {
  initial: { y: '100%' },
  animate: { y: '0%' },
  exit: { y: '-100%' },
};

function CompanyCard({ name }) {
  return (
    <div className="group relative flex h-32 items-center justify-center overflow-hidden border border-borderSoft bg-white px-5 transition-colors duration-300 dark:border-white/10 dark:bg-black">
      <div className="pointer-events-none absolute left-1/2 h-11 w-[72%] -translate-x-1/2 overflow-hidden rounded-[4px] bg-white dark:bg-black" />

      <div className="relative z-10 h-11 min-w-[10rem] overflow-hidden px-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={name}
            variants={textVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="absolute inset-x-0 flex h-11 items-center justify-center whitespace-nowrap text-center text-[1.35rem] font-medium tracking-[-0.04em] text-[#1d1d1d] dark:text-white"
          >
            {name}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default CompanyCard;