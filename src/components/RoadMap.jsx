import TechnologyCard from "./TechnologyCard";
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
function RoadMap() {
  return (
    <div className="roadmap">
      <h1>Текущее состояние задач</h1>
      {technologies.map((technology) => (
        <div key={technology.id}>
          <TechnologyCard
            title={technology.title}
            description={technology.description}
            status={technology.status}
          />
        </div>
      ))}
    </div>
  );
}

export default RoadMap;
