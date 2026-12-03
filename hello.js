
console.log("PlantPal is growing!");

const plants = ["Rose", "Sunflower", "Tulip"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Peace Lily", moisture: 18 },
  { name: "Spider Plant", moisture: 45 },
  { name: "Aloe Vera", moisture: 30 },
];

function needsWater(list) {
  // Exactly 30 does NOT need water; only below 30 does.
  return list.filter((p) => p.moisture < 30);
}

console.log(
  "Water these:",
  needsWater(readings).map((p) => p.name)
);
