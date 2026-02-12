import React from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';

const About = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <span className="hash-span" id="about">
          &nbsp;
        </span>

        <div>
          <h2 className={styles.sectionHeadText}>Overview</h2>
          <p className={`${styles.sectionSubText} mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]`}>
            I'm a skilled web developer with experience in TypeScript and
            JavaScript, and expertise in frameworks like React, Node.js, and
            Three.js. I'm a quick learner and collaborate closely with clients to
            create efficient, scalable, and user-friendly solutions that solve
            real-world problems. Let's work together to bring your ideas to life!
          </p>
        </div>
      </motion.div>
    </>
  );
};

export default About;