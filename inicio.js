let ctx, tocando = false;

function iniciarChuva() {
  ctx = new AudioContext();
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const dados = buffer.getChannelData(0);
  for (let i = 0; i < dados.length; i++) dados[i] = Math.random() * 2 - 1;

  const chuva = ctx.createBufferSource();
  chuva.buffer = buffer;
  chuva.loop = true;

  const filtro = ctx.createBiquadFilter();
  filtro.type = "lowpass";
  filtro.frequency.value = 550;

  const ganho = ctx.createGain();
  ganho.gain.value = 0.22; // Volume aumentado na medida certa

  chuva.connect(filtro).connect(ganho).connect(ctx.destination);
  chuva.start();
}

document.getElementById("btnSom").onclick = function () {
  if (!ctx) {
    iniciarChuva();
    tocando = true;
    this.textContent = "🔊 Som";
  } else if (tocando) {
    ctx.suspend();
    tocando = false;
    this.textContent = "🔇 Som";
  } else {
    ctx.resume();
    tocando = true;
    this.textContent = "🔊 Som";
  }
};

document.getElementById("btnIniciar").onclick = () => {
  window.location.href = "game.html";
};