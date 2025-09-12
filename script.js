// Colores base oficiales
const baseColors = {
  left: [0, 128, 0],     // Verde
  center: [255, 255, 255], // Blanco
  right: [128, 0, 0]     // Rojo
};

// Referencias DOM
const left = document.getElementById("left");
const center = document.getElementById("center");
const right = document.getElementById("right");

const hexLeft = document.getElementById("hexLeft");
const hexCenter = document.getElementById("hexCenter");
const hexRight = document.getElementById("hexRight");

const sliderLeft = document.getElementById("sliderLeft");
const sliderCenter = document.getElementById("sliderCenter");
const sliderRight = document.getElementById("sliderRight");

const resetBtn = document.getElementById("reset");

// Función para convertir RGB a HEX
function rgbToHex(r,g,b){
  return "#" + [r,g,b].map(x=>x.toString(16).padStart(2,"0")).join("").toUpperCase();
}

// Aplicar brillo a un color
function applyBrightness(color, factor){
  return color.map(c => Math.min(255, Math.max(0, Math.round(c * factor))));
}

// Actualizar franja
function updateStripe(stripe, hexSpan, base, slider){
  const factor = slider.value / 100;
  const [r,g,b] = applyBrightness(base, factor);
  const hex = rgbToHex(r,g,b);

  // CORREGIDO: Usar comillas invertidas para la plantilla de cadena
  stripe.style.background = `rgb(${r},${g},${b})`;
  hexSpan.textContent = hex;
  stripe.style.color = (r+g+b)/3 < 128 ? "#fff" : "#000"; // contraste automático
}
// Eventos sliders
sliderLeft.addEventListener("input", () => updateStripe(left, hexLeft, baseColors.left, sliderLeft));
sliderCenter.addEventListener("input", () => updateStripe(center, hexCenter, baseColors.center, sliderCenter));
sliderRight.addEventListener("input", () => updateStripe(right, hexRight, baseColors.right, sliderRight));

// Botón restaurar
resetBtn.addEventListener("click", () => {
  sliderLeft.value = 100;
  sliderCenter.value = 100;
  sliderRight.value = 100;
  updateStripe(left, hexLeft, baseColors.left, sliderLeft);
  updateStripe(center, hexCenter, baseColors.center, sliderCenter);
  updateStripe(right, hexRight, baseColors.right, sliderRight);
});

// Inicializar
updateStripe(left, hexLeft, baseColors.left, sliderLeft);
updateStripe(center, hexCenter, baseColors.center, sliderCenter);
updateStripe(right, hexRight, baseColors.right, sliderRight);