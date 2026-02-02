export async function getUIComponentsFromTambo(prompt) {
  const response = await fetch("https://api.tambo.co/v1/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_TAMBO_API_KEY}`,
    },
    body: JSON.stringify({
      model: "tambo-generative-ui",
      messages: [
        {
          role: "system",
          content: `
You decide which UI components to render.

Available components:
- ProjectOverview
- TimelineView
- KanbanBoard
- TeamWorkload
- RiskAnalysis
- MetricsDashboard

Return ONLY valid JSON:
{ "components": ["ComponentName"] }
          `,
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    }),
  });

  const data = await response.json();

  return data.choices[0].message.content;
}
