import { motion } from 'framer-motion';
import {
  fadeIn,
  fadeUp,
  fadeDown,
  slideLeft,
  slideRight,
  scaleIn,
  staggerContainer,
} from '../utils/animations';

const VARIANT_MAP = {
  fadeIn,
  fadeUp,
  fadeDown,
  slideLeft,
  slideRight,
  scaleIn,
  stagger: staggerContainer,
};

export const SectionReveal = ({
  children,
  variant = 'fadeUp',
  className = '',
  delay = 0,
  amount = 0.15,
  as = 'div',
}) => {
  const MotionTag = motion[as] || motion.div;
  const chosen = VARIANT_MAP[variant] || fadeUp;

  const variants = delay
    ? {
        hidden: chosen.hidden,
        visible: {
          ...chosen.visible,
          transition: {
            ...(chosen.visible?.transition || {}),
            delay,
          },
        },
      }
    : chosen;

  return (
    <MotionTag
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      className={className}
    >
      {children}
    </MotionTag>
  );
};
