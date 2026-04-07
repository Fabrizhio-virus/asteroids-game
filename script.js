const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let x = 400;
let y = 300;

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") y -= 10;
  if (e.key === "ArrowDown") y += 10;
  if (e.key === "ArrowLeft") x -= 10;
  if (e.key === "ArrowRight") x += 10;
});

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // nave (triángulo)
  ctx.beginPath();
  ctx.moveTo(x, y - 10);
  ctx.lineTo(x - 10, y + 10);
  ctx.lineTo(x + 10, y + 10);
  ctx.closePath();
  ctx.stroke();

  requestAnimationFrame(draw);
}

draw();