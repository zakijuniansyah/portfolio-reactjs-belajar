function SkillBar({ skill, percentage }) {
  return (
    <div className="skill">
      <div className="skill-info">
        <span>{skill}</span>
        <span>{percentage}%</span>
      </div>

      <div className="skill-bar">
        <div
          className="skill-progress"
          style={{ width: percentage + "%" }}
        ></div>
      </div>
    </div>
  );
}

export default SkillBar;
