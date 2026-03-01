import SkillBar from "./SkillBar";

function Skills() {
  const SkillData = [
    { skill: "PHP", percentage: 90 },
    { skill: "Laravel", percentage: 85 },
    { skill: "JavaScript", percentage: 70 },
    { skill: "ReactJS", percentage: 60 },
  ];

  return (
    <section className="skills">
      <h2>My Skills</h2>

      <div className="skills-container">
        {SkillData.map((item, index) => (
          <SkillBar
            key={index}
            skill={item.skill}
            percentage={item.percentage}
          />
        ))}
      </div>
    </section>
  );
}

export default Skills;
