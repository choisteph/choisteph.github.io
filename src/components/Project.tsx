// import SkillPill from "./SkillPill";
import "../styles/project.css";
import { Link } from "react-router-dom";

export type ProjectProps = {
  projectName: string;
  projectDetails?: string;
  projectSummary?: string;
  projectYear?: Date;
  projectDeckLink: string;
  projectCompetencies?: string[];
  projectImg?: string;
  isDeck?: boolean;
};

export default function Project({
  projectName,
  projectDeckLink,
  projectYear,
  isDeck
}: ProjectProps) {
  const dateString = projectYear.getFullYear().toString();
  return (
    <div className="project">
      <div className="project-decorator">
        <p>{dateString}</p>
      </div>
      <div className="project-label">
        <Link
          to={projectDeckLink}
          target="_blank"
          className="project-link"
        >
          {projectName}
        </Link>      
      </div>
      {isDeck && <span>(deck)</span>}
    </div>
  );
}
