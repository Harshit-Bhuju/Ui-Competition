import { motion } from "framer-motion";
import { TRANSITIONS } from "../../utils/animations";

const PageTransition = ({ children }) => {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={TRANSITIONS.page}
      className="min-h-screen w-full">
      {children}
    </motion.div>
  );
};

export default PageTransition;
