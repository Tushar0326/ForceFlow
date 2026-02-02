import { useState } from "react";
import ProjectInput from "../components/ProjectInput";
import { componentRegistry } from "../utils/componentRegistry";
import { getUIComponentsFromTambo } from "../utils/tamboclient";

export default function Dashboard() {
  const [activeComponents, setActiveComponents] = useState([]);

  const handleUserInput = (text) => {
    const response = getUIComponentsFromTambo(text);
    setActiveComponents(response.components);
    console.log("SETTING COMPONENTS:", response.components);
  };

  console.log("ACTIVE COMPONENTS STATE:", activeComponents);

  return (
    <div className="space-y-4">
      <ProjectInput onSubmit={handleUserInput} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {activeComponents.map((name) => {
          console.log("Trying to render:", name);

          const Component = componentRegistry[name];
          return Component ? <Component key={name} /> : null;
        })}
      </div>
    </div>
  );
}
