import React from "react";
import Title from "../layouts/Title";
import { project1, project2 } from "../../assets/index";
import ProjectsCard from "./ProjectsCard";

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full py-20 border-b-[1px] border-b-black"
    >
      <div className="flex justify-center items-center text-center">
        <Title
          title="Discover and explore these projects on my profile."
          des="Projects"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6 xl:gap-14">
        <ProjectsCard
          title="Projectile Predictor"
          tagline="Enter a speed and angle, get physics-grade predictions."
          description="I trained a compact neural net to estimate range, max height, and flight time from launch parameters. The pipeline handles scaling, early stopping, best-checkpoint saving, and metric tracking. A Flask API serves the model, and a React UI lets you make and compare predictions with analytical formulas, add noise to observations, and view learning curves."
          features={[
            "Adjust velocity and angle inputs",
            "Compare predictions vs. physics baseline",
            "Review model performance and learning curves",
          ]}
          stack={[
            "React",
            "Vite",
            "Flask",
            "PyTorch",
            "scikit-learn",
            "Docker",
          ]}
          src={project1}
          githubLink="https://github.com/Kmate2/Physics_System_Predictor_NeuralNet"
        />

        <ProjectsCard
          title="Employee Manager"
          tagline="HR operations, streamlined."
          description="A full-stack system for HR teams to manage employees: onboard, update details, set roles and admin rights, or deactivate—protected with role-based access. The UI is TypeScript + React + MUI; the API is Spring Boot; data is stored in PostgreSQL with search, filters, and pagination for larger teams."
          features={[
            "Create, edit, and delete employees",
            "Assign permissions and admin roles",
            "Reset access and audit changes",
          ]}
          stack={[
            "React",
            "TypeScript",
            "Spring Boot",
            "PostgreSQL",
            "MUI",
            "Docker",
          ]}
          src={project2}
          githubLink="https://github.com/Kmate2/EmployeeManagerApplication"
        />
      </div>
    </section>
  );
};

export default Projects;
