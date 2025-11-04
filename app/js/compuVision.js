// Las credenciales ahora se cargan desde config.js
const endpoint = CONFIG.computerVision.endpoint;
const key = CONFIG.computerVision.key;

async function analizarImagen() {
  const fileInput = document.getElementById("imageUpload");
  const resultado = document.getElementById("resultado");
  
  if (!fileInput.files || !fileInput.files[0]) {
    alert("Por favor, selecciona una imagen primero.");
    return;
  }
  
  const file = fileInput.files[0];
  resultado.value = "Analizando... por favor espera.";

  const url = `${endpoint}vision/v3.2/ocr?language=es&detectOrientation=true`;

  try {
    // Leer el archivo como ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();
    
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": key,
        "Content-Type": "application/octet-stream"
      },
      body: arrayBuffer
    });

    const data = await response.json();
    console.log(data);

    if (data.regions && data.regions.length > 0) {
      let textoDetectado = "";

      data.regions.forEach(region => {
        region.lines.forEach(line => {
          const lineaTexto = line.words.map(word => word.text).join(" ");
          textoDetectado += lineaTexto + "\n";
        });
      });

      resultado.value = textoDetectado.trim();
    } else {
      resultado.value = "No se detectó texto en la imagen.";
    }
  } catch (error) {
    console.error(error);
    resultado.value = "Error al analizar la imagen: " + error.message;
  }
}