const form = document.getElementById("calculator-form");
const result = document.getElementById("result");

const power = document.getElementById("power");
const time = document.getElementById("time");
const days = document.getElementById("days");

const clearButton = document.getElementById("clear");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const watts = Number(power.value);
  const hours = Number(time.value);
  const totalDays = Number(days.value);

  // Validação
  if (
    power.value === "" ||
    time.value === "" ||
    days.value === "" ||
    watts <= 0 ||
    hours <= 0 ||
    totalDays <= 0
  ) {
    result.className = "";
    result.innerHTML = "Preencha todos os campos corretamente.";
    return;
  }

  // Cálculo
  const consumption = (watts * hours * totalDays) / 1000;

  let classification = "";
  let cssClass = "";

  if (consumption <= 30) {
    classification = "Consumo Baixo";
    cssClass = "baixo";
  } else if (consumption <= 100) {
    classification = "Consumo Moderado";
    cssClass = "moderado";
  } else if (consumption <= 200) {
    classification = "Consumo Alto";
    cssClass = "alto";
  } else {
    classification = "Consumo Muito Alto";
    cssClass = "muito-alto";
  }

  result.className = cssClass;

  result.innerHTML = `
        <p>Consumo mensal: <strong>${consumption.toFixed(2)} kWh</strong></p>
        <p>Classificação: <strong>${classification}</strong></p>
    `;
});

clearButton.addEventListener("click", function () {
  form.reset();

  result.innerHTML = "";

  result.className = "";
});
