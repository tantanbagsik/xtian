import React from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';

const Feedbacks = () => {
  const testimonials = [
    {
      testimonial:
        "Ray is an exceptional developer who consistently delivers high-quality work. His attention to detail and problem-solving skills are impressive.",
      name: "John Smith",
      designation: "CEO at Tech Company",
      company: "Tech Company",
      image: "/src/assets/avatar1.png",
    },
    {
      testimonial:
        "Working with Ray was a fantastic experience. He brings creativity and technical expertise to every project.",
      name: "Jane Doe",
      designation: "Product Manager",
      company: "Digital Agency",
      image: "/src/assets/avatar2.png",
    },
    {
      testimonial:
        "Ray's ability to understand client requirements and translate them into elegant solutions is remarkable. Highly recommended!",
      name: "Mike Johnson",
      designation: "CTO",
      company: "StartupXYZ",
      image: "/src/assets/avatar3.png",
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
        <span className="hash-span" id="feedbacks">
          &nbsp;
        </span>

        <div>
          <h2 className={styles.sectionHeadText}>Testimonials</h2>
          <p className={`${styles.sectionSubText} mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]`}>
            What others say about my work and collaboration.
          </p>

          <div className="mt-20 flex flex-wrap gap-7">
            {testimonials.map((testimonial, index) => (
              <div
                key={`testimonial-${index}`}
                className="bg-black-200 p-10 rounded-3xl xs:w-[320px] w-full"
              >
                <p className="text-white font-black text-[48px]">"</p>

                <div className="mt-1">
                  <p className="text-secondary text-[18px] tracking-wider">
                    {testimonial.testimonial}
                  </p>

                  <div className="mt-7 flex justify-between items-center gap-1">
                    <div className="flex-1 flex flex-col">
                      <p className="text-white font-medium text-[16px]">
                        <span className="blue-text-gradient">@</span>{' '}
                        {testimonial.name}
                      </p>
                      <p className="text-secondary text-[12px]">
                        {testimonial.designation} of {testimonial.company}
                      </p>
                    </div>

                    <img
                      src={testimonial.image}
                      alt={`feedback_by-${testimonial.name}`}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Feedbacks;