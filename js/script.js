// Elementos HTML
const output = document.getElementById("output");
const stopBtn = document.getElementById("btn-stop");

// Cria o leitor de QR
const html5QrCode = Html5Qrcode("reader");

// Configurações de câmera
const config = {
  fps: 10, // frames por segundo
  qrbox: { width: 250, height: 250 }
};

// Inicia o scanner
Html5Qrcode.getCameras().then(cameras => {
  if (cameras && cameras.length) {
    const cameraId = cameras[1].id; // usa a câmera traseira
    html5QrCode.start(
      cameraId,
      config,
      qrCodeMessage => {
        output.textContent = qrCodeMessage;
        output.style.color = "blue";

        // Para parar a leitura automáticamente
        html5QrCode.stop().then(() => {
          console.log("Leitura encerrada.");
        });
      },
      errorMessage => {
        console.log("Erro na leitura:", errorMessage);
      }
    );
  }
}).catch(err => {
  console.error("Erro ao acessar câmeras:", err);
});

// Botão para parar manualmente
stopBtn.addEventListener("click", () => {
  html5QrCode.stop().then(() => {
    output.textContent = "Leitura parada manualmente.";
    output.style.color = "red";
  });
});