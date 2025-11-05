const evolutionData = {
  labels: ["Semaine 1", "Semaine 2", "Semaine 3", "Semaine 4"],
  datasets: [
    {
      label: "Moyenne",
      data: [12, 14, 15, 16],
      backgroundColor: "rgba(75, 192, 192, 0.2)",
      borderColor: "rgba(75, 192, 192, 1)",
      borderWidth: 1,
    },
  ],
};

const repartitionData = {
  labels: ["Maths", "Physique", "Français", "Histoire"],
  datasets: [
    {
      data: [30, 20, 25, 25],
      backgroundColor: [
        "rgba(255, 99, 132, 0.7)",
        "rgba(54, 162, 235, 0.7)",
        "rgba(255, 206, 86, 0.7)",
        "rgba(75, 192, 192, 0.7)",
      ],
    },
  ],
};

window.onload = function () {
  const evolutionCtx = document
    .getElementById("evolutionChart")
    .getContext("2d");
  new Chart(evolutionCtx, {
    type: "line",
    data: evolutionData,
    options: { responsive: true },
  });

  const repartitionCtx = document
    .getElementById("repartitionChart")
    .getContext("2d");
  new Chart(repartitionCtx, {
    type: "doughnut",
    data: repartitionData,
    options: { responsive: true },
  });
};
