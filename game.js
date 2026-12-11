const niveis = [
  ["ENIGMA 1 — O CUMPRIMENTO", "Cifra de César (chave 1 — volte 1 letra):", "PMB", ["ola", "olá"], "Assassino: 'Olá, detetive! Vamos ver se sua fama é merecida.'", "Detetive: 'Ele deixou isso para testar meu tempo. Próximo envelope...'"],
  ["ENIGMA 2 — A PEÇA ESQUECIDA", "Desvende o anagrama do que ele usava na cabeça:", "P - A - C - H - E - U", ["chapeu", "chapéu"], "Assassino: 'Um chapéu para esconder o rosto das câmeras.'", "Detetive: 'Alguém de chapéu passou pelo jardim.'"],
  ["ENIGMA 3 — O ACESSO", "Leia de trás para frente para saber como ele entrou:", "E V A H C", ["chave"], "Assassino: 'Uma cópia perfeita da chave mestra.'", "Detetive: 'Só alguém próximo da família tinha essa chave.'"],
  ["ENIGMA 4 — O MOTIVO", "Posição das letras no alfabeto (A=1, B=2...). O que foi levado?", "4 - 15 - 19 - 19 - 9 - 5", ["dossie", "dossiê"], "Assassino: 'O dossiê com as transferências agora é meu!'", "Detetive: 'Ele veio queimar provas de um desvio financeiro.'"],
  ["ENIGMA 5 — A ROTA DE FUGA", "Troque os números por vogais (4=A, 3=E, 1=I, 0=O):", "C 4 1 S", ["cais"], "Assassino: 'A névoa no cais encobre qualquer rastro.'", "Detetive: 'O Cais Sul fica perto. Ainda dá tempo.'"],
  ["ENIGMA 6 — O HORÁRIO", "Cifra de César (chave 2 — volte 2 letras):", "P Q K V G", ["noite"], "Assassino: 'A noite é minha aliada. Último envelope...'", "Detetive: 'A assinatura dele está logo à frente.'"],
  ["ENIGMA 7 — O CULPADO", "Inverta a palavra e troque os números (4=A):", "R U H T R 4", ["arthur"], "Assassino: 'Droga... você descobriu!'", "Detetive: 'Acabou, Arthur. O Cais Sul está cercado.'"]
];

let ctx, tocando = false;

function iniciarAudio() {
  ctx = new AudioContext();

  // Grave tenso de terror/suspense (duas notas graves dissonantes)
  [55, 77.78].forEach((freq) => {
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.value = freq;
    g.gain.value = 0.02;
    osc.connect(g).connect(ctx.destination);
    osc.start();
  });

  // Chuva suave ao fundo
  const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const chuva = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  chuva.buffer = buf; chuva.loop = true;
  f.type = "lowpass"; f.frequency.value = 450; g.gain.value = 0.20;
  chuva.connect(f).connect(g).connect(ctx.destination);
  chuva.start();
}

function bipe(freq) {
  if (!ctx || !tocando) return;
  const osc = ctx.createOscillator(), g = ctx.createGain();
  osc.frequency.value = freq; g.gain.value = 0.15;
  osc.connect(g).connect(ctx.destination);
  osc.start(); osc.stop(ctx.currentTime + 0.2);
}

const btnSom = document.getElementById("btnSom");
btnSom.onclick = () => {
  if (!ctx) iniciarAudio();
  else tocando ? ctx.suspend() : ctx.resume();
  tocando = !tocando;
  btnSom.textContent = tocando ? "🔊 Som" : "🔇 Som";
};

document.getElementById("btnComecar").onclick = () => {
  if (!ctx) btnSom.click();
  document.getElementById("telaIntroducao").style.display = "none";
  criarFase(0);
};

function criarFase(i) {
  const [titulo, enigma, cifra, respostas, vilao, heroi] = niveis[i];
  document.getElementById("contadorProgresso").textContent = `Nível ${i + 1} de 7`;

  const div = document.createElement("div");
  div.className = "fase-box";
  div.innerHTML = `
    <span class="etiqueta-fase">${titulo}</span>
    <p class="paragrafoEnigma">${enigma}</p>
    <span class="cifra-destaque">${cifra}</span>
    <div class="area-resposta"><input type="text" placeholder="Sua resposta..."><button>Enviar</button></div>
    <p class="erro"></p>
    <div class="dialogo-pos-enigma" style="display:none"><p class="fala-assassino">${vilao}</p><p class="fala-detetive">${heroi}</p></div>
  `;
  document.getElementById("areaFases").appendChild(div);

  const [input, btn, erro, dialogo] = div.querySelectorAll("input, button, .erro, .dialogo-pos-enigma");
  input.focus();

  btn.onclick = () => {
    if (respostas.includes(input.value.trim().toLowerCase())) {
      bipe(520);
      erro.textContent = "";
      input.disabled = btn.disabled = true;
      dialogo.style.display = "block";
      setTimeout(() => {
        i < 6 ? criarFase(i + 1) : (document.getElementById("contadorProgresso").textContent = "Caso Solucionado!", document.getElementById("telaDesfecho").style.display = "block");
        window.scrollTo(0, document.body.scrollHeight);
      }, 900);
    } else {
      bipe(95);
      erro.textContent = "Resposta incorreta. Tente novamente.";
    }
  };

  input.onkeydown = (e) => e.key === "Enter" && btn.click();
}
