export function getUIComponentsFromTambo(prompt) {
  const text = prompt.toLowerCase();

  console.log("PROMPT TEXT:", text);

  const components = new Set();
  const reasons = [];

  // Project Overview
  components.add("ProjectOverview");
  reasons.push("A project overview helps understand the scope at a glance.");

  // Timeline
  if (
    text.includes("deadline") ||
    text.includes("deadlines") ||
    text.includes("timeline") ||
    text.includes("schedule") ||
    text.includes("time")
  ) {
    components.add("TimelineView");
    reasons.push("Deadlines were mentioned, so a timeline is important.");
  }

  // Kanban
  if (
    text.includes("task") ||
    text.includes("tasks") ||
    text.includes("sprint") ||
    text.includes("sprints") ||
    text.includes("backlog")
  ) {
    components.add("KanbanBoard");
    reasons.push("Tasks and sprints require a Kanban workflow.");
  }

  // Team workload
  if (
    text.includes("team") ||
    text.includes("developer") ||
    text.includes("developers") ||
    text.includes("engineer") ||
    text.includes("engineers")
  ) {
    components.add("TeamWorkload");
    reasons.push("You mentioned developers, so team workload matters.");
  }

  // Risk analysis
  if (
    text.includes("risk") ||
    text.includes("risks") ||
    text.includes("tight") ||
    text.includes("strict") ||
    text.includes("deadline") ||
    text.includes("deadlines") ||
    text.includes("constraint") ||
    text.includes("constraints")
  ) {
    components.add("RiskAnalysis");
    reasons.push("Strict timelines or constraints indicate potential risks.");
  }

  // Metrics
  if (
    text.includes("metric") ||
    text.includes("metrics") ||
    text.includes("performance") ||
    text.includes("kpi") ||
    text.includes("analytics")
  ) {
    components.add("MetricsDashboard");
    reasons.push("Performance and KPIs suggest the need for analytics.");
  }

  const result = {
    components: Array.from(components),
    reasons,
  };

  console.log("DECIDED COMPONENTS:", result.components);

  return result;
}
