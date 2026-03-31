import { useState } from 'react';
import { motion } from 'framer-motion';
import dashboardImage from '../dashboard@3x.webp';

const MAX_OFFSET = 20;

function ProductPreview() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    const { currentTarget, clientX, clientY } = event;
    const rect = currentTarget.getBoundingClientRect();
    const xRatio = (clientX - rect.left) / rect.width - 0.5;
    const yRatio = (clientY - rect.top) / rect.height - 0.5;

    setOffset({
      x: xRatio * MAX_OFFSET * 2,
      y: yRatio * MAX_OFFSET * 2,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <section className="bg-white px-5 pb-8 transition-colors duration-300 dark:bg-black sm:pb-10 lg:px-8">
      <div className="mx-auto w-full max-w-[96rem] border-x border-borderSoft transition-colors duration-300 dark:border-white/10">
        <div
          className="relative overflow-hidden border border-black/5 bg-[#f8f6f2] px-6 py-5 shadow-[0_30px_90px_rgba(15,23,42,0.12)] transition-colors duration-300 dark:border-white/10 dark:bg-[#111111] sm:px-8"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.95),transparent_55%)] opacity-70 dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_55%)]" />

          <motion.div
            animate={{ x: offset.x, y: offset.y }}
            transition={{ type: 'spring', stiffness: 160, damping: 18, mass: 0.6 }}
            className="relative mx-auto w-[94%]"
          >
            <img
              src={dashboardImage}
              alt="Notus dashboard preview"
              className="w-full border border-black/[0.04] shadow-[0_20px_60px_rgba(15,23,42,0.18)] dark:border-white/[0.06]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ProductPreview;