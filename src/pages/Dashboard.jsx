import { useState } from "react";
import ProjectInput from "../components/ProjectInput";
import { componentRegistry } from "../utils/componentRegistry";
import { getUIComponentsFromTambo } from "../utils/tamboclient";

export default function Dashboard() {
  const [activeComponents, setActiveComponents] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleUserInput = async (text) => {
    setLoading(true);

    try {
      const response = await getUIComponentsFromTambo(text);

      let parsed;
      try {
        parsed = JSON.parse(response);
      } catch {
        parsed = { components: ["ProjectOverview"] };
      }

      setActiveComponents(parsed.components);
    } catch (err) {
      console.error(err);
      setActiveComponents(["ProjectOverview"]);
    }

    setLoading(false);
  };

  return (
    <div className="space-y-4">
      <ProjectInput onSubmit={handleUserInput} />

      {loading && (
        <div className="card animate-pulse">
          🧠 AI is designing your interface...
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {activeComponents.map((name) => {
          const Component = componentRegistry[name];
          return Component ? <Component key={name} /> : null;
        })}
      </div>
    </div>
  );
}
