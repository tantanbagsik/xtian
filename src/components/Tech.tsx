import React from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';

const Tech = () => {
  const technologies = [
    {
      name: 'HTML 5',
      icon: '/src/assets/html.png',
    },
    {
      name: 'CSS 3',
      icon: '/src/assets/css.png',
    },
    {
      name: 'JavaScript',
      icon: '/src/assets/javascript.png',
    },
    {
      name: 'TypeScript',
      icon: '/src/assets/typescript.png',
    },
    {
      name: 'React JS',
      icon: '/src/assets/react.png',
    },
    {
      name: 'Three JS',
      icon: '/src/assets/threejs.svg',
    },
    {
      name: 'Tailwind CSS',
      icon: '/src/assets/tailwind.png',
    },
    {
      name: 'Node JS',
      icon: '/src/assets/nodejs.png',
    },
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <span className="hash-span" id="tech">
          &nbsp;
        </span>

        <div>
          <h2 className={styles.sectionHeadText}>Technologies</h2>
          <p className={`${styles.sectionSubText} mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]`}>
            I work with a variety of modern web technologies to build amazing
            applications.
          </p>

          <div className="mt-20 flex flex-row flex-wrap justify-center gap-10">
            {technologies.map((technology) => (
              <div className="w-28 h-28" key={technology.name}>
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-tertiary rounded-[20px] w-full h-full flex items-center justify-center"
                >
                  <img
                    src={technology.icon}
                    alt={technology.name}
                    className="w-1/2 h-1/2 object-contain"
                  />
                </motion.div>
                <p className="text-white text-center mt-3 text-[14px]">
                  {technology.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Tech;