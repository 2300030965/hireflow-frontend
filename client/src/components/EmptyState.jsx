import { LottieSvg } from 'lottie-react';
import { motion } from 'framer-motion';
import { Inbox } from 'lucide-react';
import emptyOrbitData from '../assets/lottie/emptyOrbit.json';
import { scaleIn } from '../utils/animations';

export const EmptyState = ({ icon: Icon = Inbox, title, description, action = null }) => {
  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900/70"
    >
      <div className="relative mb-2 flex h-24 w-24 items-center justify-center">
        <LottieSvg src={emptyOrbitData} autoplay loop={2} className="h-24 w-24" aria-hidden="true" />
        <div className="absolute flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-[#5145CD] shadow-sm dark:bg-indigo-500/20 dark:text-indigo-300">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <h3 className="text-base font-semibold text-[#111827] dark:text-white">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </motion.div>
  );
};
