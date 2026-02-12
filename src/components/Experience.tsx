import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';

const Experience = () => {
  const experiences = [
    {
      title: 'Web Developer',
      company_name: 'Tech Company',
      icon: '/src/assets/experience.png',
      iconBg: '#383E56',
      date: 'March 2020 - Present',
      points: [
        'Developing and maintaining web applications using React and TypeScript.',
        'Collaborating with cross-functional teams to define, design, and ship new features.',
        'Implementing responsive design and ensuring cross-browser compatibility.',
      ],
    },
    {
      title: 'Frontend Developer',
      company_name: 'Digital Agency',
      icon: '/src/assets/experience.png',
      iconBg: '#E6DEDD',
      date: 'Jan 2019 - March 2020',
      points: [
        'Creating responsive and interactive user interfaces using HTML, CSS, and JavaScript.',
        'Working with designers to implement UI/UX designs.',
        'Optimizing application performance and implementing best practices.',
      ],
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
        <span className="hash-span" id="experience">
          &nbsp;
        </span>

        <div>
          <h2 className={styles.sectionHeadText}>Work Experience</h2>
          
          <div className="mt-20 flex flex-col">
            <div className="relative">
              {experiences.map((experience, index) => (
                <div key={index} className="relative flex items-center mb-20">
                  <div className="w-3/4 ml-20">
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="bg-black-200 p-8 rounded-2xl shadow-card"
                    >
                      <div>
                        <h3 className="text-white text-[24px] font-bold">
                          {experience.title}
                        </h3>
                        <p
                          className="text-secondary text-[16px] font-semibold"
                          style={{ margin: 0 }}
                        >
                          {experience.company_name}
                        </p>
                        <p className="text-secondary text-[14px]">
                          {experience.date}
                        </p>
                      </div>

                      <ul className="mt-5 list-disc ml-5 space-y-2">
                        {experience.points.map((point, index) => (
                          <li
                            key={`experience-point-${index}`}
                            className="text-white-100 text-[14px] pl-1 tracking-wider"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  <div className="absolute left-0 flex items-center justify-center w-16 h-16">
                    <img
                      src={experience.icon}
                      alt={experience.company_name}
                      className="w-[60%] h-[60%] object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Experience;