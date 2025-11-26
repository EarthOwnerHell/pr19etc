function ProgressHeader() {
  const technologies = [
    {
      id: 1,
      title: "React Components",
      description: "Изучение базовых компонентов",
      status: "completed",
    },
    {
      id: 2,
      title: "JSX Syntax",
      description: "Освоение синтаксиса JSX",
      status: "in-progress",
    },
    {
      id: 3,
      title: "State Management",
      description: "Работа с состоянием компонентов",
      status: "not-started",
    },
  ];

  function countCompleted(techArray) {
    return techArray.filter((tech) => tech.status === "completed").length;
  }

  const completedCount = countCompleted(technologies);
  const totalCount = technologies.length;
  const progressPercentage = (completedCount / totalCount) * 100;

  return (
    <div className="progressHeader">
      <h1 className="progress__h1">Статистика</h1>
      <h2 className="progressFull">
        Общее количество технологий: {totalCount}
      </h2>
      <h3 className="progressCompleted">
        Количество изученных технологий: {completedCount}
      </h3>

      {/* Progress Bar */}
      <div className="progress-bar-container">
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <span className="progress-text">
          {Math.round(progressPercentage)}% выполнено
        </span>
      </div>
    </div>
  );
}

export default ProgressHeader;
