// Variables del llampec
let x, y;
let vx, vy;
let amplada = 110;
let altura = 110;
let colorC;
let parpadeig = false; // Per controlar el parpelleig
let color1, color2;

// Barra central
let barraX;
let barraW = 40;
let barraH;
let colorBarra, colorBarra2; // colors per la barra

// Canvas
let canvas;

function setup() {
  canvas = createCanvas(600, 450);
  canvas.parent("canvas");
  frameRate(60);

  // Posición inicial
  x = width / 2;
  y = height / 2;
  vx = 3;
  vy = 2;

  // Colors del llampec
  color1 = color(255, 250, 0); // groc
  color2 = color(255, 255, 255); // blanc
  colorC = color1;

  // Colors de la barra
  colorBarra = color(30, 144, 255, 120); // blau elèctric
  colorBarra2 = color(255, 140, 0, 180); // taronja quan parpelleja

  // Barra central
  barraX = width / 2;
  barraH = height * 0.4;

  rectMode(CENTER);
  ellipseMode(CENTER);
}

function draw() {
  // Fondo amb traza
  background(20, 25, 60, 90);

  // --- Movimiento ---
  x += vx;
  y += vy;

  // --- Colisiones con los bordes ---
  if (x > width - amplada/2 || x < amplada/2) {
    vx *= -1;
    mutarForma();
    parpadeig = true;
  }
  if (y > height - altura/2 || y < altura/2) {
    vy *= -1;
    mutarForma();
    parpadeig = true;
  }

  // --- Barra central ---
  noStroke();
  if(parpadeig) {
    if(frameCount % 10 < 5){
      fill(colorBarra2);
    } else {
      fill(colorBarra);
    }
  } else {
    fill(colorBarra);
  }
  rect(barraX, height / 2, barraW, barraH, 10);

  // Detectar colisión criatura-barra
  let arribaBarra = height / 2 - barraH/2;
  let abajoBarra = height / 2 + barraH/2;
  let izquierdaBarra = barraX - barraW/2;
  let derechaBarra = barraX + barraW/2;

  let dentroVertical = y + altura/2 > arribaBarra && y - altura/2 < abajoBarra;
  let dentroHorizontal = x + amplada/2 > izquierdaBarra && x - amplada/2 < derechaBarra;

  if (dentroVertical && dentroHorizontal) {
    vx *= -1;
    mutarForma();
    parpadeig = true;
  }

  // --- Dibujar llampec ---
  dibujarLlampec(x, y);

  // --- Control del parpadeig ---
  if (parpadeig) {
    if (frameCount % 10 < 5) {
      colorC = color2;
    } else {
      colorC = color1;
    }
    // Quan acabi el parpadeig
    if (frameCount % 10 === 0) {
      parpadeig = false;
      colorC = color1;
    }
  }
}

// --- Dibujar llampec ---
function dibujarLlampec(x, y) {
  noStroke();
  fill(colorC);

  beginShape();
  vertex(x, y - altura * 0.5);
  vertex(x + amplada * 0.15, y - altura * 0.1);
  vertex(x + amplada * 0.4, y - altura * 0.1);
  vertex(x - amplada * 0.05, y + altura * 0.45);
  vertex(x - amplada * 0.15, y + altura * 0.1);
  vertex(x - amplada * 0.4, y + altura * 0.1);
  endShape(CLOSE);
}

// --- Cambiar forma al colisionar ---
function mutarForma() {
  amplada = random(80, 120);
  altura = random(80, 150);
}
