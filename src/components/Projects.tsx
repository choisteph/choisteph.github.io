import "../styles/projects.css";
import Project from "./Project"
import { type ProjectProps } from "./Project";
import teoknImg from "../assets/teokn.png";
import covidmappingImg from "../assets/covidmapping.png";
import sosImg from "../assets/sosdash.png";
import { motion } from "motion/react";
import { type RouteTransitionProps } from "../App";

export type AllProjects = ProjectProps[];

export const featuredProjectList: AllProjects = [
  {
    projectName: "COVID-19 Mapping",
    projectDetails:
      "Capturing the Evolving Impact of COVID-19 through New Feature Development",
      projectYear: new Date(2023, 0),
      projectSummary:
      "As a frontend engineer collaborating with a team of epidemiologists, I helped transform their research and data insights into engaging frontend data visualizations and learning experiences. I improved upon the existing dashboard design by leveraging my user experience design background, directly implementing new designs with HTML/CSS/JS. My work reached the eyes of other epidemiologists across Michigan as well as the general public.",
    projectCompetencies: [
      "new feature development",
      "data visualization",
      "frontend development",
      "complex data dashboards",
    ],
    projectDeckLink: "https://pitch.com/v/covid-19-mapping-ukjy96",
    projectImg: covidmappingImg,
    isDeck: true
  },
  {
    projectName: "TEOKN - Transportation Open Knowledge Network",
    projectDetails: "Bridging Vision and Product through Rapid Prototyping",
    projectYear: new Date(2019, 0),
    projectSummary:
      "As part of a multidisciplinary team, I helped transform a loosely defined product vision into a tangible prototype that secured internal funding. I led the design exploration by translating stakeholder goals and user needs into wireframes, user flows, and a mid-fidelity interactive prototype. My contributions helped clarify product scope, enabling the team to move forward with engineering. The design I created was ultimately used as the foundation for a high-fidelity prototype.",
    projectCompetencies: [
      "end-to-end",
      "research & design",
      "rapid prototyping",
      "project scoping",
    ],
    projectDeckLink:
      "https://pitch.com/v/teokn-transportation-open-knowledge-network-6dktyz",
    projectImg: teoknImg,
    isDeck: true
  },
  {
    projectName: "SOS - System for Opioid Overdose Surveillance",
    projectDetails:
      "Designing and Implementing Michigan's First Opioid Overdose Data Dashboard",
    projectYear: new Date(2019, 0),
      projectSummary:
      "As the sole designer and as a frontend engineer working with a multidisciplinary team, I helped define the key functionalities and look-and-feel of a product that was the first of its kind for Michigan. I led the design process from end-to-end, conducting comparison matrix studies, analyzing user interviews, and ideating on optimal data layouts through sketches and wireframes to create both a mid-fidelity design prototype and a high-fidelity prototype with HTML/CSS/JS. Ultimately, my work was used as the foundation for the final product design.",
    projectCompetencies: [
      "end-to-end",
      "research & design",
      "prototyping",
      "frontend development",
    ],
    projectDeckLink:
      "https://pitch.com/v/sos-system-for-opioid-overdose-surveillance-3zwf25",
    projectImg: sosImg,
    isDeck: true
  },
];

export const allProjects: AllProjects = featuredProjectList.concat(
  [
    {
      projectName: "COVID-19 Learning Modules",
      projectDetails:
        "",
      projectYear: new Date(2022, 0),
      projectSummary:
        "",
      projectCompetencies: [
        "vector animation",
        "frontend development",
      ],
      projectDeckLink: "https://zeeelab.Github.io/NIH-Modules/",
      isDeck: false,
    },    
    {
      projectName: "DataEpi",
      projectDetails:
        "",
      projectYear: new Date(2022, 0),
      projectSummary:
        "",
      projectCompetencies: [
        "front-end development",
        "R-based dashboard",
      ],
      projectDeckLink: "https://dataepi.org/",
      isDeck: false,        
    },      
    {
      projectName: "Hello Japan! Visual Novel",
      projectDetails:
        "",
      projectYear: new Date(2017, 0),
      projectSummary:
        "",
      projectCompetencies: [
        "asset illustration",
        "research",
        "360 and 180-degree filmography"
      ],
      projectDeckLink: "https://hello-japan-vn.com/",
      isDeck: false,
    },  
    {
      projectName: "Untranslatable",
      projectDetails:
        "",
      projectYear: new Date(2017, 0),
      projectSummary:
        "",
      projectCompetencies: [
        "asset illustration",
        "research",
      ],
      projectDeckLink: "https://docs.google.com/presentation/d/1rPxRMcdii4hAqrFb0VtPBY28iINRrn1iyLYgcoZfEYs/edit?slide=id.p#slide=id.p",
      isDeck: false,
    },  
  ]
)

export default function Projects({
  initial,
  exit,
  animate,
  ...props
}: RouteTransitionProps) {
  const dateOrganizedProjects = allProjects.sort((a,b) => {
    return +b.projectYear - +a.projectYear
  });
  return (
    <motion.div
      initial={initial}
      animate={animate}
      exit={exit}
      {...props}
      className="projects page-fade-in"
    >
      <p className="tagline">A curated selection of work.</p>
      <h1>Projects</h1>
      <div className="projects--project-container">
        {allProjects.map((proj, idx) => (
          <Project
            key={idx}
            projectName={proj.projectName}
            projectYear={proj.projectYear}
            projectDeckLink={proj.projectDeckLink}
            isDeck={proj.isDeck}
          />
        ))}
      </div>
      {/* <div className="projects--project-container">
        {projectList.map((proj, idx) => (
          <CaseStudy
            key={idx}
            projectName={proj.projectName}
            projectCompetencies={proj.projectCompetencies}
            projectDetails={proj.projectDetails}
            projectSummary={proj.projectSummary}
            projectDeckLink={proj.projectDeckLink}
            projectImg={proj.projectImg}
          />
        ))}
      </div> */}
    </motion.div>
  );
}
