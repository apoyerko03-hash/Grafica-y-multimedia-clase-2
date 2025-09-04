const inputLimite = document.getElementById("limite");
const botonGenerar = document.getElementById("generar");
const salida = document.getElementById("salida");

function crearWorker(fn) {
  const blob = new Blob(["onmessage = " + fn.toString()], { type: "application/javascript" });
  const url = URL.createObjectURL(blob);
  return new Worker(url);
}


function workerPares(e) {
  const limite = e.data;
  let pares = [];
  let paresNum = 2;
  for (let i = 0; i < limite; i++) {
    pares.push(paresNum);
    paresNum += 2;
  }
  postMessage(pares.join(", "));
}


function workerImpares(e) {
  const limite = e.data;
  let impares = [];
  let imparesNum = 1;
  for (let i = 0; i < limite; i++) {
    impares.push(imparesNum);
    imparesNum += 2;
  }
  postMessage(impares.join(", "));
}


function workerPrimos(e) {
  const limite = e.data;
  let primos = [];

  let esPrimo = new Array(limite + 1).fill(true);
  esPrimo[0] = esPrimo[1] = false;

  for (let i = 2; i * i <= limite; i++) {
    if (esPrimo[i]) {
      for (let j = i * i; j <= limite; j += i) {
        esPrimo[j] = false;
      }
    }
  }

  for (let i = 2; i <= limite; i++) {
    if (esPrimo[i]) primos.push(i);
  }

  postMessage(primos.join(", "));
}

botonGenerar.addEventListener("click", () => {
  salida.textContent = "Calculando...\n";

  const limite = parseInt(inputLimite.value);
  const wPares = crearWorker(workerPares);
  const wImpares = crearWorker(workerImpares);
  const wPrimos = crearWorker(workerPrimos);

  wPares.onmessage = (e) => salida.textContent += `Pares: ${e.data}\n`;
  wImpares.onmessage = (e) => salida.textContent += `Impares: ${e.data}\n`;
  wPrimos.onmessage = (e) => salida.textContent += `Primos: ${e.data}\n`;

  wPares.postMessage(limite);
  wImpares.postMessage(limite);
  wPrimos.postMessage(limite);
});


function busquedaBinaria(array, palabra) {
  let inicio = 0;
  let fin = array.length - 1;

  while (inicio <= fin) {
    let medio = Math.floor((inicio + fin) / 2);
    if (array[medio] === palabra) {
      return true;
    } else if (array[medio] < palabra) {
      inicio = medio + 1;
    } else {
      fin = medio - 1;
    }
  }
  return false;
}


function buscarPalabra() {
  const parrafo = document.getElementById("parrafo").value.trim();
  const palabra = document.getElementById("palabra").value.trim().toLowerCase();
  const resultado = document.getElementById("resultado");

  if (!parrafo || !palabra) {
    resultado.textContent = "Por favor escribe un párrafo y una palabra.";
    return;
  }

  let palabras = parrafo
    .toLowerCase()
    .replace(/[.,;:!?]/g, "") 
    .split(/\s+/) 
    .sort();

  if (busquedaBinaria(palabras, palabra)) {
    resultado.textContent = `La palabra "${palabra}" SÍ está en el párrafo.`;
  } else {
    resultado.textContent = `La palabra "${palabra}" NO se encontró en el párrafo.`;
  }
}
