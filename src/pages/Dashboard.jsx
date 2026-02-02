import { componentRegistry } from "../utils/componentRegistry";

export default function Dashboard() {
  const activeComponents = [
    "ProjectOverview",
    "TimelineView",
    "KanbanBoard",
  ];

  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      {activeComponents.map((name) => {
        const Component = componentRegistry[name];
        return Component ? <Component key={name} /> : null;
      })}
    </div>
  );
}
