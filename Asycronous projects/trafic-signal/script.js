const btn = document.getElementById("btn");

const red = document.getElementById("red");
const yellow = document.getElementById("yellow");
const green = document.getElementById("green");

const delay = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

// Turns all lights off and one light on
const changeLight = (light, color) => {
  red.style.backgroundColor = "gray";
  yellow.style.backgroundColor = "gray";
  green.style.backgroundColor = "gray";

  light.style.backgroundColor = color;
};

const traffic = async () => {
  btn.disabled = true;
  btn.textContent = "Running...";

  changeLight(red, "red");
  console.log("🔴 Stop");
  await delay(3000);

  changeLight(yellow, "gold");
  console.log("🟡 Ready");
  await delay(2000);

  changeLight(green, "green");
  console.log("🟢 Go");
  await delay(4000);

  // Turn everything off
  changeLight(red, "gray");

  btn.disabled = false;
  btn.textContent = "Start Traffic Signal";
};

btn.addEventListener("click", traffic);
