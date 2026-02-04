import { motion } from 'framer-motion';

/**
 * Reusable Card component with animations
 * @param {Object} props - Component props
 */
const Card = ({ children, className = '', hover = true, ...props }) => {
  return (
    <motion.div
      className={`bg-white rounded-lg sm:rounded-xl shadow-card p-4 sm:p-5 md:p-6 transition-shadow duration-200 ${hover ? 'hover:shadow-card-hover' : ''
        } ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
