import React from "react";
import { motion } from "framer-motion";
import { container, item, panel } from "../../../../data/animation";
import { usePrefixedDocumentTitle } from "../../../../common/UsePrefixedDocumentTitle";
import "react-accessible-accordion/dist/fancy-example.css";

interface Props {}

function JobsPage(props: Props) {
  usePrefixedDocumentTitle("Jobs");

  const jobItems = [
    {
      title: "Software Engineer",
      description:
        "Responsible for developing software applications and solutions.",
      skills: [
        "Proficient in programming languages like JavaScript, Python, or Java.",
        "Experience with frameworks like React, Angular, or Django.",
        "Knowledge of databases such as MySQL or MongoDB.",
        "Strong problem-solving and debugging skills.",
      ],
    },
    {
      title: "UX Designer",
      description:
        "Responsible for creating intuitive and user-friendly interfaces.",
      skills: [
        "Proficient in design tools like Sketch or Figma.",
        "Understanding of user research and user experience (UX) principles.",
        "Knowledge of prototyping tools such as InVision or Adobe XD.",
        "Ability to collaborate with cross-functional teams.",
      ],
    },
    {
      title: "Data Scientist",
      description:
        "Responsible for analyzing complex data sets and deriving insights.",
      skills: [
        "Strong knowledge of statistical analysis and machine learning algorithms.",
        "Proficiency in programming languages such as Python or R.",
        "Experience with data visualization tools like Tableau or matplotlib.",
        "Understanding of data manipulation and cleaning techniques.",
      ],
    },
    {
      title: "Digital Marketing Specialist",
      description:
        "Responsible for developing and executing digital marketing strategies.",
      skills: [
        "Knowledge of various digital marketing channels such as SEO, SEM, and social media marketing.",
        "Proficiency in tools like Google Analytics and Google AdWords.",
        "Strong analytical and data-driven mindset.",
        "Excellent written and verbal communication skills.",
      ],
    },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <div className="container pt-5 pb-5 px-md-4 px-lg-5 px-xl-3">
        <div className="d-flex flex-column">
          <motion.h1 className=" fw-bold text-center" variants={item}>
            We're Hiring
          </motion.h1>
          <motion.h5
            className="opacity-75 text-center px-4 px-lg-0"
            variants={item}
          >
            We're looking for talented people to join our team.
          </motion.h5>
        </div>
      </div>

      <motion.div className="container-panel pb-5" variants={panel}>
        <div className="panel p-3 py-4 p-md-4 text-center">
          <div>
            <div>
              <h2 className="fw-bold mb-3">Open Job Roles</h2>
              <p className="px-lg-5 mx-lg-5">
                If you're a driven individual with a passion for AI, we want to
                hear from you. Below are some of our open job positions. To
                apply, please send your CV and samples of your work to:
              </p>
              <h3 className="mt-4 btn-link">
                <a className="fw-medium" href="mailto:jobs@storyteller.ai">
                  <u>jobs@storyteller.ai</u>
                </a>
              </h3>
            </div>

            <hr className="my-5" />

            <div className="d-flex flex-column gap-5">
              {jobItems.map((job) => (
                <div className="text-start" key={job.title}>
                  <h3 className="fw-bold mb-3">{job.title}</h3>
                  <p className="mb-3">{job.description}</p>
                  <strong>Skill Requirements:</strong>
                  <ul>
                    {job.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export { JobsPage };
