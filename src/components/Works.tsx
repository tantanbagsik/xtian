import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';

const Works = () => {
  const projects = [
    {
      name: '3D Portfolio Website',
      description:
        'A stunning 3D portfolio website built with React Three Fiber and featuring smooth animations.',
      tags: [
        {
          name: 'React',
          color: 'blue-text-gradient',
        },
        {
          name: 'Three.js',
          color: 'green-text-gradient',
        },
        {
          name: 'TypeScript',
          color: 'pink-text-gradient',
        },
      ],
      image: '/src/assets/project1.png',
      source_code_link: 'https://github.com',
    },
    {
      name: 'E-Commerce Platform',
      description:
        'A full-stack e-commerce platform with product management, cart functionality, and payment integration.',
      tags: [
        {
          name: 'React',
          color: 'blue-text-gradient',
        },
        {
          name: 'Node.js',
          color: 'green-text-gradient',
        },
        {
          name: 'MongoDB',
          color: 'pink-text-gradient',
        },
      ],
      image: '/src/assets/project2.png',
      source_code_link: 'https://github.com',
    },
    {
      name: 'Real-time Chat App',
      description:
        'A real-time chat application with WebSocket support, user authentication, and message encryption.',
      tags: [
        {
          name: 'React',
          color: 'blue-text-gradient',
        },
        {
          name: 'Socket.io',
          color: 'green-text-gradient',
        },
        {
          name: 'Express',
          color: 'pink-text-gradient',
        },
      ],
      image: '/src/assets/project3.png',
      source_code_link: 'https://github.com',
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
        <span className="hash-span" id="work">
          &nbsp;
        </span>

        <div>
          <h2 className={styles.sectionHeadText}>Projects</h2>
          <p className={`${styles.sectionSubText} mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]`}>
            Following projects showcase my skills and experience through
            real-world examples of my work. Each project is briefly described
            with links to code repositories and live demos.
          </p>

          <div className="mt-20 flex flex-wrap gap-7">
            {projects.map((project, index) => (
              <div
                key={`project-${index}`}
                className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full"
              >
                <div className="relative w-full h-[230px]">
                  <img
                    src={project.image}
                    alt="project_image"
                    className="w-full h-full object-cover rounded-2xl"
                  />

                  <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
                    <div
                      onClick={() => window.open(project.source_code_link, '_blank')}
                      className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
                    >
                      <img
                        src="/src/assets/github.png"
                        alt="source code"
                        className="w-1/2 h-1/2 object-contain"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="text-white font-bold text-[24px]">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-secondary text-[14px]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <p
                      key={`${tag.name}-${index}`}
                      className={`text-[14px] ${tag.color}`}
                    >
                      #{tag.name}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Works;