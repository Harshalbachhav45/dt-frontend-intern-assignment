// JSON data (given in task)
const modules = [
  {
    title: "Critical Thinking",
    description: "Learn how to analyze problems logically.",
    status: "active"
  },
  {
    title: "Systems Thinking",
    description: "Understand how components interact in a system.",
    status: "inactive"
  },
  {
    title: "Design Thinking",
    description: "Human-centered approach to problem solving.",
    status: "active"
  }
];

const container = document.getElementById("card-container");

// Create dynamic cards
modules.forEach((module, index) => {
  const card = document.createElement("div");
  card.className = "card";

  const buttonText = module.status === "active" ? "Deactivate" : "Activate";
  const buttonClass = module.status === "active" ? "" : "inactive";

  card.innerHTML = `
    <h3>${module.title}</h3>
    <p>${module.description}</p>
    <button class="${buttonClass}" onclick="toggleStatus(${index})">
      ${buttonText}
    </button>
  `;

  container.appendChild(card);
});

// Toggle active/inactive state
function toggleStatus(index) {
  modules[index].status =
    modules[index].status === "active" ? "inactive" : "active";

  container.innerHTML = "";
  modules.forEach((_, i) => {
    container.innerHTML = "";
  });

  // Re-render cards
  modules.forEach((module, index) => {
    const card = document.createElement("div");
    card.className = "card";

    const buttonText = module.status === "active" ? "Deactivate" : "Activate";
    const buttonClass = module.status === "active" ? "" : "inactive";

    card.innerHTML = `
      <h3>${module.title}</h3>
      <p>${module.description}</p>
      <button class="${buttonClass}" onclick="toggleStatus(${index})">
        ${buttonText}
      </button>
    `;

    container.appendChild(card);
  });
}
