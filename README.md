# Cripto-detetive: O Caso da Mansão Blackwood

*Serious Game* web de investigação policial desenvolvido para a disciplina de **Resolução Discreta de Problemas** (Curso de Ciência da Computação — CESUPA), sob orientação do Prof. Pedro Girotto.

**Desenvolvido por:** Breno Kaue Cardoso Magalhaes

## Sobre o Jogo
Durante uma madrugada chuvosa, o detetive é chamado à Mansão Blackwood após o desaparecimento de Victor Vance. No escritório, o invasor deixou sete envelopes lacrados com mensagens cifradas. Para solucionar o caso, o jogador precisa quebrar cada código aplicando conceitos fundamentais de criptografia clássica, reconstruindo as pistas até identificar o culpado.

## Conceitos de Criptografia Trabalhados
* **Nível 1 — Cifra de César ($k = 1$):** Substituição monoalfabética por deslocamento simples (`PMB` → `OLA`).
* **Nível 2 — Anagrama (Permutação):** Transposição por embaralhamento de caracteres (`P - A - C - H - E - U` → `CHAPEU`).
* **Nível 3 — Inversão de Cadeia:** Leitura reversa de string (`E V A H C` → `CHAVE`).
* **Nível 4 — Código Alfabético (A1Z26):** Mapeamento bijetor entre letras e posições numéricas (`4 - 15 - 19 - 19 - 9 - 5` → `DOSSIE`).
* **Nível 5 — Substituição Simbólica (*Leetspeak*):** Substituição de vogais por dígitos (`C 4 1 S` → `CAIS`).
* **Nível 6 — Cifra de César ($k = 2$):** Deslocamento modular maior no alfabeto (`P Q K V G` → `NOITE`).
* **Nível 7 — Cifra Híbrida:** Composição sequencial de inversão de string e substituição numérica (`R U H T R 4` → `ARTHUR`).

## Tecnologias Utilizadas
* **HTML5 e CSS3:** Estrutura e estilização temática *Noir*.
* **JavaScript (ES6+):** Lógica dos 7 níveis, manipulação dinâmica do DOM e validação normalizada de respostas.
* **Web Audio API:** Trilha sonora procedural sintetizada no navegador (som de chuva, drone grave de suspense e efeitos sonoros de feedback).

## Como Jogar
1. Baixe ou clone este repositório.
2. Abra o arquivo `inicio.html` em qualquer navegador web.
3. Clique em **Desvendar** e decifre os 7 envelopes para encerrar o caso.
