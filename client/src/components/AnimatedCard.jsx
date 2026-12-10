import { motion } from 'framer-motion';
import { EASE_SMOOTH, hoverLift, staggerItem } from '../utils/animations';

export const AnimatedCard = ({
  children,
  className = '',
  interactive = true,
  stagger = false,
  delay = 0,
  onClick,
  ...props
}) => {
  const variants = stagger
    ? staggerItem
    : {
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.36, delay, ease: EASE_SMOOTH },
        },
      };

  return (
    <motion.div
      variants={variants}
      initial={stagger ? undefined : 'hidden'}
      animate={stagger ? undefined : 'visible'}
      whileHover={interactive ? hoverLift : undefined}
      onClick={onClick}
      className={`card ${
        interactive
          ? 'hover:border-indigo-200 hover:shadow-lg dark:hover:border-indigo-500/40'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
