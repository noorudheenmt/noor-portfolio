"use client";

import { FaNodeJs, FaReact } from "react-icons/fa";
import { SiExpress, SiMongodb } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "NODE JS", icon: <FaNodeJs size={24} />, percent: 95, barClass: "skills__html" },
    { name: "EXPRESS JS", icon: <SiExpress size={24} />, percent: 85, barClass: "skills__css" },
    { name: "REACT JS", icon: <FaReact size={24} />, percent: 65, barClass: "skills__js" },
    { name: "MONGODB", icon: <SiMongodb size={24} />, percent: 85, barClass: "skills__ux" },
  ];

  return (
    <section className="skills section" id="skills">
      <h2 className="section-title">Skills</h2>

      <div className="skills__container bd-grid">
        <div>
          <h2 className="skills__subtitle">Professional Skills</h2>
          <p className="skills__text">
            MCA student proficient in Node.js, JavaScript, Express.js, MongoDB, React, and SQL. Possesses a solid foundation in problem-solving and algorithms, enabling the creation of robust and effective software solutions.
          </p>

          {skills.map((skill) => (
            <div className="skills__data" key={skill.name}>
              <div className="skills__names">
                <span className="skills__icon">{skill.icon}</span>
                <span className="skills__name">{skill.name}</span>
              </div>
              <div className={`skills__bar ${skill.barClass}`} />
              <div>
                <span className="skills__percentage">{skill.percent}%</span>
              </div>
            </div>
          ))}
        </div>

        <div>
          <img src="/img/code.jpg" alt="Code" className="skills__img" />
        </div>
      </div>
    </section>
  );
}
