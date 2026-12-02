/* ========== Partiu PUCRS MED: 3 listas (conteúdos da 1ª, 2ª e 3ª série), 30 questões inéditas ==========
   Formato da PUCRS Medicina: 4 alternativas, contexto de saúde, lacunas e afirmativas I, II e III.
   Usa ajudantes de ufrgs.js (figC, chao, itens, AZ, LJ, VD, VM) e de enem.js (erros). */

/* ===================================================================== */
/* ============ LISTA 1 · 1ª SÉRIE: MECÂNICA E HIDROSTÁTICA ============ */
/* ===================================================================== */
const TOOLS_P1 = [
  ['Movimento', `v<sub>m</sub> = ${f('Δs','Δt')}<br>gráfico v × t: área = deslocamento`],
  ['Forças e equilíbrio', `P = m · g ; F<sub>at</sub> = μ · N<br>em equilíbrio: soma das forças = 0`],
  ['Pressão e hidrostática', `p = ${f('F','A')} ; p = p<sub>0</sub> + ρ · g · h<br>E = ρ<sub>líq</sub> · V<sub>sub</sub> · g`],
  ['Energia e potência', `E<sub>p</sub> = m · g · h ; P = ${f('E','Δt')}`],
  ['Impulso', `I = F · Δt (gráfico F × t: área)<br>I = m · Δv`],
  ['Conversões', `1 m/s = 3,6 km/h ; 1 cm² = 10<sup>−4</sup> m²<br>1 h = 60 min ; 1 min = 60 s`]
];

const FIG_P1_SERINGA = (() => {
  const [d, mk] = seta(VM);
  return figC('0 0 340 140', 'Esquema de uma seringa deitada, com a agulha à direita. Uma seta vermelha à esquerda indica a força de 6,0 newtons que o polegar faz no êmbolo; a área do êmbolo, 0,50 centímetro quadrado, está indicada no corpo da seringa.',
  `${d}<rect x="80" y="50" width="170" height="40" rx="4" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
   <rect x="160" y="54" width="86" height="32" fill="${AZ}" opacity=".25"/>
   <rect x="96" y="52" width="10" height="36" fill="var(--ink)"/><line x1="101" y1="70" x2="56" y2="70" stroke="var(--ink)" stroke-width="5"/><rect x="48" y="52" width="8" height="36" fill="var(--ink)"/>
   <path d="M250 62 L266 66 L266 74 L250 78 Z" fill="var(--ink)"/><line x1="266" y1="70" x2="322" y2="70" stroke="var(--ink)" stroke-width="2"/>
   <line x1="6" y1="70" x2="42" y2="70" stroke="${VM}" stroke-width="3" marker-end="${mk}"/><text x="4" y="40" class="pt pt-strong" style="fill:${VM}">F = 6,0 N</text>
   <text x="165" y="112" text-anchor="middle" class="pt pt-strong">êmbolo: A = 0,50 cm²</text><text x="200" y="40" text-anchor="middle" class="pt">medicamento</text>`, 380, 'Esquema simplificado, fora de escala.');
})();

const FIG_P1_TRACAO = (() => {
  const [d, mk] = seta(VM);
  return figC('0 0 340 210', 'Esquema de tração ortopédica: o paciente está deitado na cama, com a perna esticada para a direita. Uma polia presa ao pé recebe dois trechos horizontais da mesma corda: o de cima vai até um gancho fixo na estrutura da cama, e o de baixo passa por uma polia fixa e desce até um corpo pendurado de massa m.',
  `${d}<rect x="10" y="120" width="250" height="16" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
   <rect x="40" y="100" width="130" height="20" rx="8" fill="var(--muted)" opacity=".45"/><text x="105" y="94" text-anchor="middle" class="pt">perna</text>
   <rect x="170" y="92" width="16" height="28" rx="3" fill="var(--muted)" opacity=".7"/>
   <circle cx="200" cy="96" r="10" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><line x1="186" y1="96" x2="190" y2="96" stroke="var(--ink)" stroke-width="3"/>
   <line x1="292" y1="40" x2="292" y2="200" stroke="var(--ink)" stroke-width="4"/>
   <line x1="200" y1="86" x2="292" y2="86" stroke="var(--ink)" stroke-width="2"/><circle cx="292" cy="86" r="3" fill="var(--ink)"/><text x="300" y="80" class="pt">gancho</text>
   <line x1="200" y1="106" x2="300" y2="106" stroke="var(--ink)" stroke-width="2"/>
   <circle cx="300" cy="114" r="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
   <line x1="308" y1="114" x2="308" y2="160" stroke="var(--ink)" stroke-width="2"/>
   <rect x="296" y="160" width="24" height="24" fill="${AZ}" stroke="var(--ink)" stroke-width="1.5"/><text x="308" y="177" text-anchor="middle" class="pt pt-strong" style="fill:#fff">m</text>
   <line x1="160" y1="60" x2="226" y2="60" stroke="${VM}" stroke-width="3" marker-end="${mk}"/><text x="150" y="48" class="pt pt-strong" style="fill:${VM}">força sobre o pé</text>`, 380, 'Esquema simplificado, fora de escala.');
})();

const GRAF_P1_ESTEIRA = plot({aria:'Velocidade da esteira, em metros por segundo, em função do tempo, em segundos. De 0 a 40 segundos, a velocidade sobe em linha reta de 1 para 3 metros por segundo; de 40 a 160 segundos, fica constante em 3; de 160 a 200 segundos, cai em linha reta até zero.',
  xmin:0, xmax:200, ymin:0, ymax:3.5, xt:[0,40,80,120,160,200], yt:[0,1,2,3], xl:'t (s)', yl:'v (m/s)', l:40,
  L:[{p:[[0,1],[40,3],[160,3],[200,0]], c:AZ}]});

const FIG_P1_SORO = (() => {
  const [d, mk] = seta('var(--ink)');
  return figC('0 0 340 220', 'Esquema: uma bolsa de soro pendurada num suporte, ligada por um tubo fino a uma agulha no braço do paciente. Uma cota vertical indica a altura h entre o nível do soro na bolsa e a agulha.',
  `${d}<line x1="60" y1="10" x2="60" y2="210" stroke="var(--ink)" stroke-width="3"/><line x1="60" y1="16" x2="110" y2="16" stroke="var(--ink)" stroke-width="3"/>
   <path d="M92 24 h36 v48 q0 10 -18 14 q-18 -4 -18 -14 Z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
   <rect x="94" y="44" width="32" height="28" fill="${AZ}" opacity=".35"/><line x1="92" y1="44" x2="128" y2="44" stroke="${AZ}" stroke-width="2"/>
   <text x="138" y="38" class="pt">bolsa de soro</text>
   <path d="M110 86 C110 140 170 150 230 170" fill="none" stroke="var(--ink)" stroke-width="2"/>
   <rect x="180" y="166" width="150" height="26" rx="12" fill="var(--muted)" opacity=".45"/><text x="300" y="210" text-anchor="middle" class="pt">braço</text>
   <circle cx="230" cy="172" r="3" fill="var(--ink)"/><text x="196" y="210" text-anchor="middle" class="pt">agulha</text>
   <line x1="140" y1="44" x2="240" y2="44" stroke="var(--muted)" stroke-dasharray="4 4"/><line x1="232" y1="172" x2="262" y2="172" stroke="var(--muted)" stroke-dasharray="4 4"/>
   <line x1="252" y1="46" x2="252" y2="170" stroke="var(--ink)" stroke-width="1.4" marker-start="${mk}" marker-end="${mk}"/><text x="260" y="112" class="pt pt-strong">h</text>`, 380, 'Esquema simplificado, fora de escala.');
})();

const GRAF_P1_IMPULSO = plot({aria:'Força resultante sobre o atleta, em newtons, em função do tempo, em segundos, durante a aterrissagem. A força sobe em linha reta de zero a 2 400 newtons entre 0 e 0,05 segundo, fica constante em 2 400 newtons até 0,15 segundo e cai em linha reta até zero em 0,20 segundo.',
  xmin:0, xmax:0.2, ymin:0, ymax:2700, xt:[0,0.05,0.1,0.15,0.2], yt:[0,600,1200,1800,2400], xl:'t (s)', yl:'F (N)', l:50,
  L:[{p:[[0,0],[0.05,2400],[0.15,2400],[0.2,0]], c:VM}]});

const FIG_P1_PESAGEM = (() => {
  return figC('0 0 340 220', 'Esquema da pesagem hidrostática: um tanque com água; uma pessoa, sentada numa cadeira presa a uma balança suspensa, está totalmente submersa, depois de soltar o ar dos pulmões. O mostrador da balança indica o peso aparente.',
  `<line x1="170" y1="6" x2="170" y2="22" stroke="var(--ink)" stroke-width="2"/>
   <rect x="140" y="22" width="60" height="30" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><text x="170" y="42" text-anchor="middle" class="pt pt-strong">balança</text>
   <line x1="170" y1="52" x2="170" y2="96" stroke="var(--ink)" stroke-width="2"/>
   <rect x="40" y="76" width="260" height="134" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
   <rect x="42" y="84" width="256" height="124" fill="${AZ}" opacity=".22"/><line x1="42" y1="84" x2="298" y2="84" stroke="${AZ}" stroke-width="2"/>
   <path d="M140 96 h60 M140 96 v60 h40 v30 M200 96 v60" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
   <circle cx="160" cy="112" r="9" fill="var(--muted)"/><path d="M160 122 v26 h26 v28" fill="none" stroke="var(--muted)" stroke-width="7" stroke-linecap="round"/>
   <text x="250" y="200" class="pt">água</text>`, 380, 'Esquema simplificado, fora de escala.');
})();

const FIG_P1_SALTO = (() => {
  const [d, mk] = seta(AZ);
  let par = 'M50 170'; for (let k = 1; k <= 40; k++){ const x = 50 + k * 6.5, u = k / 40; par += ` L${x.toFixed(1)} ${(170 - 4 * 60 * u * (1 - u)).toFixed(1)}`; }
  return figC('0 0 340 200', 'Esquema: o atleta deixa o chão, à esquerda, com velocidade de 10 metros por segundo numa direção que forma 30 graus com a horizontal. Uma linha tracejada mostra a trajetória do centro de massa até a caixa de areia, no mesmo nível da saída.',
  `${d}<path d="${par}" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="5 5"/>
   <line x1="50" y1="170" x2="128" y2="125" stroke="${AZ}" stroke-width="3" marker-end="${mk}"/><text x="78" y="118" text-anchor="end" class="pt pt-strong" style="fill:${AZ}">10 m/s</text>
   <path d="M96 170 A46 46 0 0 0 90 147" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="102" y="160" class="pt pt-strong">30°</text>
   <circle cx="50" cy="166" r="5" fill="var(--ink)"/>
   <line x1="10" y1="172" x2="250" y2="172" stroke="var(--ink)" stroke-width="2.5"/><rect x="250" y="168" width="84" height="8" fill="${LJ}"/><text x="292" y="194" text-anchor="middle" class="pt">areia</text>`, 380, 'Esquema fora de escala; o atleta é tratado como um ponto (o centro de massa).');
})();

const Q_P1 = [
{ src: 'Inédita', nivel: 'básico',
  mod: 'Inédita. Velocidade média com dois trechos (média ponderada pelo tempo).',
  text: `<p>Uma ambulância do SAMU atende a um chamado em dois trechos. A tabela mostra a distância e a velocidade média em cada um.</p>${tabela(['Trecho','Distância','Velocidade média'], [['Avenida','10 km','60 km/h'],['Ruas do bairro','2 km','24 km/h']])}<p>A velocidade escalar média da ambulância no trajeto completo é</p>`,
  opts: ['42 km/h.','48 km/h.','54 km/h.','60 km/h.'], ans: 1,
  hint: 'Velocidade média é distância total dividida pelo tempo total. Quanto tempo a ambulância gastou em cada trecho?',
  steps: [['Tempo em cada trecho', `<div class="eq">t<sub>1</sub> = ${f('10 km','60 km/h')} = 10 min</div><div class="eq">t<sub>2</sub> = ${f('2 km','24 km/h')} = 5 min</div>`],
          ['Velocidade média', `<p>Foram 12 km em 15 min, ou seja, em 0,25 h:</p><div class="eq">v<sub>m</sub> = ${f('12 km','0,25 h')}</div><div class="eq">v<sub>m</sub> = <span class="hl">48 km/h</span></div>`]],
  alt: 'A ambulância passa 2/3 do tempo a 60 km/h e 1/3 a 24 km/h. A média ponderada pelo tempo dá o mesmo: (2 · 60 + 1 · 24)/3 = 48 km/h. O peso é o tempo, não a distância.',
  warn: erros([['42 km/h:','fez a média simples (60 + 24)/2, como se a ambulância passasse o mesmo tempo nos dois trechos.'],['54 km/h:','ponderou pelas distâncias (10 km e 2 km); o peso correto é o tempo gasto em cada trecho.'],['60 km/h:','usou só a velocidade da avenida e ignorou o trecho mais lento.']]) },

{ src: 'Inédita', nivel: 'básico',
  mod: 'Inédita. Pressão = F/A com conversão de cm² para m²; inspirada na questão do ouvido (PUCRS 2026).',
  text: `<p>Uma técnica de enfermagem compara duas seringas: uma de 10 mL, com êmbolo de 2,0 cm² de área, e outra de 3 mL, com êmbolo de 0,50 cm². Ela aplica, com o polegar, uma força de 6,0 N no êmbolo da seringa de 3 mL, como no esquema.</p>${FIG_P1_SERINGA}<p>O aumento de pressão produzido no medicamento dessa seringa é de</p>`,
  opts: ['1,2 kPa.','12 kPa.','30 kPa.','120 kPa.'], ans: 3,
  hint: 'Pressão é força dividida por área, com a área em m². Quantos m² cabem em 1 cm²? Lembre que 1 cm = 10⁻² m.',
  steps: [['Área em m²', `<div class="eq">1 cm² = (10<sup>−2</sup> m)² = 10<sup>−4</sup> m²</div><div class="eq">A = 0,50 · 10<sup>−4</sup> m²</div>`],
          ['Pressão', `<div class="eq">p = ${f('6,0 N','0,50 · 10<sup>−4</sup> m²')}</div><div class="eq">p = 1,2 · 10<sup>5</sup> Pa = <span class="hl">120 kPa</span></div>`]],
  alt: 'Com a mesma força, a seringa de êmbolo 4 vezes menor (0,50 cm² contra 2,0 cm²) produz pressão 4 vezes maior. Por isso seringas finas são usadas quando é preciso injetar contra uma resistência maior.',
  warn: erros([['1,2 kPa:','converteu cm² em m² multiplicando por 10⁻²; a área é ao quadrado, então o fator é 10⁻⁴.'],['12 kPa:','usou 10⁻³ na conversão, como se fosse de cm³ para litro.'],['30 kPa:','usou a área do êmbolo da seringa de 10 mL (2,0 cm²).']]) },

{ src: 'Inédita', nivel: 'básico',
  mod: 'Inédita. Equilíbrio e tração com polia móvel; inspirada no móbile (PUCRS 2026).',
  text: `<p>Na tração ortopédica, uma corda puxa o pé do paciente para alinhar um osso fraturado. No esquema, a corda tem uma ponta presa a um gancho, passa por uma polia presa ao pé, passa por uma polia fixa e sustenta, na outra ponta, um corpo de massa m em repouso. Os dois trechos de corda ligados à polia do pé são horizontais.</p>${FIG_P1_TRACAO}<p>Considere g = 10 m/s² e despreze os atritos e as massas da corda e das polias.</p><p>Para que a força horizontal sobre o pé seja de 80 N, a massa m deve ser de</p>`,
  opts: ['4,0 kg.','8,0 kg.','40 kg.','80 kg.'], ans: 0,
  hint: 'Numa corda ideal, a tração é a mesma em todos os trechos. Quantos trechos de corda puxam a polia do pé?',
  steps: [['Tração na corda', '<p>O corpo pendurado está em repouso: a tração na corda é igual ao peso dele, T = m · g. Essa tração é a mesma em todos os trechos.</p>'],
          ['Força sobre o pé', `<p>Dois trechos puxam a polia do pé, então:</p><div class="eq">F = 2 · T = 2 · m · g</div><div class="eq">80 = 2 · m · 10</div><div class="eq">m = <span class="hl">4,0 kg</span></div>`]],
  alt: 'É a mesma ideia da polia móvel usada para erguer cargas: cada trecho de corda que chega à polia contribui com uma tração. Com dois trechos, o corpo pendurado “vale” o dobro do seu peso no pé do paciente.',
  warn: erros([['8,0 kg:','considerou só um trecho de corda puxando o pé (80 N = m · 10).'],['40 kg:','dividiu 80 N pelos dois trechos, mas não dividiu por g: tomou força em newtons como massa em quilogramas.'],['80 kg:','confundiu newton com quilograma e usou o valor da força como massa.']]) },

{ src: 'Inédita', nivel: 'intermediário',
  mod: 'Inédita. Área sob o gráfico v × t com trapézio; inspirada no carro que acelera e mantém a velocidade (PUCRS 2021).',
  text: `<p>Num teste ergométrico, a velocidade da esteira é programada como mostra o gráfico: ela aumenta de forma uniforme, fica constante e depois diminui até parar.</p>${GRAF_P1_ESTEIRA}<p>A distância percorrida pelo paciente nos 200 s do teste, em relação à esteira, é de</p>`,
  opts: ['440 m.','480 m.','500 m.','600 m.'], ans: 2,
  hint: 'No gráfico v × t, a área sob a curva é o deslocamento. Divida a área em figuras conhecidas: o primeiro trecho começa em v = 0?',
  steps: [['Primeiro trecho (trapézio)', `<div class="eq">A<sub>1</sub> = ${f('(1 + 3) · 40','2')}</div><div class="eq">A<sub>1</sub> = 80 m</div>`],
          ['Segundo e terceiro trechos', `<div class="eq">A<sub>2</sub> = 3 · 120 = 360 m</div><div class="eq">A<sub>3</sub> = ${f('3 · 40','2')} = 60 m</div>`],
          ['Total', `<div class="eq">d = 80 + 360 + 60</div><div class="eq">d = <span class="hl">500 m</span></div>`]],
  alt: 'Confira pela velocidade média de cada trecho: no primeiro, a média é 2 m/s durante 40 s (80 m); no último, 1,5 m/s durante 40 s (60 m). Em trecho de aceleração constante, a velocidade média é a média das velocidades inicial e final.',
  warn: erros([['440 m:','esqueceu o trecho final de desaceleração (60 m).'],['480 m:','tratou o primeiro trecho como triângulo, como se a esteira partisse do repouso; ela começa em 1 m/s.'],['600 m:','multiplicou a velocidade máxima pelo tempo total (3 · 200), como se a velocidade fosse 3 m/s o tempo todo.']]) },

{ src: 'Inédita', nivel: 'intermediário',
  mod: 'Inédita, formato de lacunas da PUCRS. Atrito estático × cinético; inspirada na equipe que desloca o objeto (PUCRS 2025).',
  text: `<p>Um enfermeiro empurra, com força horizontal crescente, uma maca parada no corredor de um hospital, até que ela começa a deslizar.</p><p>Assinale a alternativa que preenche corretamente as lacunas.</p><p>Enquanto a maca permanece parada, a força de atrito sobre ela tem módulo __________ ao da força aplicada. Depois que a maca entra em movimento, a força necessária para mantê-la com velocidade constante é __________ que a força máxima aplicada antes de ela se mover, pois o coeficiente de atrito cinético é __________ que o estático.</p>`,
  opts: ['menor – maior – menor','igual – maior – maior','menor – menor – maior','igual – menor – menor'], ans: 3,
  hint: 'Parada, a maca está em equilíbrio: o que isso diz sobre a soma das forças horizontais? E por que é mais difícil “arrancar” um objeto do que mantê-lo deslizando?',
  steps: [['Maca parada', '<p>Sem aceleração, a soma das forças é nula: o atrito estático se ajusta e tem módulo <b>igual</b> ao da força aplicada, até atingir o valor máximo μ<sub>e</sub> · N.</p>'],
          ['Maca em movimento', '<p>Com velocidade constante, a força aplicada equilibra o atrito cinético, μ<sub>c</sub> · N. Como μ<sub>c</sub> é menor que μ<sub>e</sub>, a força necessária é <b>menor</b>.</p><p>Resposta: <span class="hl">igual – menor – menor</span>.</p>']],
  alt: 'Você sente isso ao empurrar um móvel pesado: o esforço maior é para tirá-lo do lugar. Depois que ele desliza, dá para manter o movimento com menos força.',
  warn: erros([['menor – maior – menor:','achou que a força aplicada “vence” o atrito mesmo com a maca parada; se vencesse, ela aceleraria.'],['igual – maior – maior:','inverteu os coeficientes: o atrito estático máximo é maior que o cinético.'],['menor – menor – maior:','errou a primeira lacuna (parada, as forças se equilibram) e inverteu a relação entre os coeficientes.']]) },

{ src: 'Inédita', nivel: 'intermediário',
  mod: 'Inédita. Lei de Stevin com pressão manométrica; inspirada nos recipientes de álcool e glicerina (PUCRS 2023).',
  text: `<p>Para que o soro entre na veia, a pressão do soro na agulha precisa superar a pressão do sangue na veia, que é de cerca de 1,5 kPa acima da pressão atmosférica. A bolsa é aberta para o ar por um respiro, e o soro está em repouso no tubo antes de entrar na veia.</p>${FIG_P1_SORO}<p>Considere a densidade do soro igual a 1 000 kg/m³ e g = 10 m/s².</p><p>A altura mínima h do nível do soro acima da agulha é de</p>`,
  opts: ['1,5 cm.','15 cm.','150 cm.','1 015 cm.'], ans: 1,
  hint: 'A coluna de soro de altura h acrescenta ρ · g · h à pressão atmosférica. Quanto essa coluna precisa acrescentar?',
  steps: [['O que a coluna precisa fornecer', '<p>No nível da bolsa, a pressão é a atmosférica. Na agulha, ela vale p<sub>atm</sub> + ρ · g · h. Para superar a veia, a parte que a coluna acrescenta deve passar de 1,5 kPa = 1 500 Pa.</p>'],
          ['Altura', `<div class="eq">ρ · g · h = 1 500 Pa</div><div class="eq">h = ${f('1 500','1 000 · 10')}</div><div class="eq">h = 0,15 m = <span class="hl">15 cm</span></div>`]],
  alt: 'Na prática, a bolsa fica bem mais alta (cerca de 1 m), para que o soro entre com uma vazão adequada e vença também a resistência do tubo fino e da agulha. O mínimo de 15 cm é só a condição para não haver refluxo de sangue.',
  warn: erros([['1,5 cm:','usou 150 Pa no lugar de 1 500 Pa ao converter kPa.'],['150 cm:','esqueceu o g: dividiu 1 500 só por 1 000 e obteve 1,5 m.'],['1 015 cm:','somou a pressão atmosférica (100 kPa); ela atua dos dois lados e não precisa ser vencida pela coluna.']]) },

{ src: 'Inédita', nivel: 'intermediário',
  mod: 'Inédita. Potência média a partir da energia potencial; inspirada nas escadas no lugar do elevador (PUCRS 2026).',
  text: `<p>No teste do degrau, usado para avaliar o condicionamento físico, uma pessoa de 60 kg sobe e desce um degrau de 25 cm de altura, num ritmo de 24 subidas por minuto.</p><p>Considere g = 10 m/s² e apenas o trabalho realizado nas subidas.</p><p>A potência média que a pessoa desenvolve para elevar o próprio corpo é de</p>`,
  opts: ['60 W.','120 W.','150 W.','3 600 W.'], ans: 0,
  hint: 'Quanta energia potencial a pessoa ganha numa subida? E quantas subidas cabem em 60 s?',
  steps: [['Energia de uma subida', `<div class="eq">E = m · g · h = 60 · 10 · 0,25</div><div class="eq">E = 150 J</div>`],
          ['Potência média', `<p>São 24 subidas em 1 min = 60 s:</p><div class="eq">P = ${f('24 · 150 J','60 s')}</div><div class="eq">P = <span class="hl">60 W</span></div>`]],
  alt: 'Isso é só a potência para erguer o corpo. Os músculos têm rendimento de cerca de 25%, então o organismo gasta bem mais energia do que esse valor indica.',
  warn: erros([['120 W:','contou a descida como mais trabalho igual ao da subida; o enunciado pede só as subidas.'],['150 W:','tomou a energia de uma subida (150 J) como se fosse a potência.'],['3 600 W:','dividiu a energia de 24 subidas por “1”, usando o tempo em minutos em vez de segundos.']]) },

{ src: 'Inédita', nivel: 'avançado',
  mod: 'Inédita. Impulso como área do gráfico F × t; inspirada na bola e na raquete (PUCRS 2025).',
  text: `<p>Ao aterrissar após um salto, um atleta de 60 kg flexiona os joelhos, o que aumenta o tempo da frenagem e diminui o risco de lesão. O gráfico mostra a força resultante sobre ele, vertical e para cima, desde o instante em que os pés tocam o chão até ele parar.</p>${GRAF_P1_IMPULSO}<p>A velocidade do atleta imediatamente antes de tocar o chão era de</p>`,
  opts: ['3,0 m/s.','4,0 m/s.','6,0 m/s.','8,0 m/s.'], ans: 2,
  hint: 'A área sob o gráfico F × t é o impulso, e o impulso é igual à variação da quantidade de movimento. Qual figura geométrica é essa área?',
  steps: [['Impulso (área do trapézio)', `<div class="eq">I = ${f('(0,20 + 0,10) · 2 400','2')}</div><div class="eq">I = 360 N · s</div>`],
          ['Velocidade antes do toque', `<p>O atleta termina parado, então o impulso anula toda a quantidade de movimento:</p><div class="eq">I = m · v</div><div class="eq">360 = 60 · v</div><div class="eq">v = <span class="hl">6,0 m/s</span></div>`]],
  alt: 'Por que flexionar os joelhos protege? O impulso necessário é sempre o mesmo (m · v). Se a frenagem demora mais, a força média fica menor. É o mesmo princípio do airbag e do piso emborrachado.',
  warn: erros([['3,0 m/s:','usou I = 2 · m · v, como se o atleta voltasse para cima com a mesma velocidade (rebote); ele para.'],['4,0 m/s:','usou só o trecho em que a força é constante (2 400 · 0,10 = 240 N · s).'],['8,0 m/s:','calculou a área como retângulo (2 400 · 0,20 = 480 N · s), ignorando as rampas de subida e descida.']]) },

{ src: 'Inédita', nivel: 'avançado',
  mod: 'Inédita. Empuxo e peso aparente para obter a densidade do corpo; inspirada no cubo em equilíbrio na água (PUCRS 2021).',
  text: `<p>A pesagem hidrostática estima a gordura corporal a partir da densidade do corpo. Uma pessoa de 63 kg solta todo o ar dos pulmões e fica totalmente submersa na água, sentada numa cadeira presa a uma balança. Descontado o peso da cadeira, a balança indica um peso aparente de 30 N.</p>${FIG_P1_PESAGEM}<p>Considere g = 10 m/s² e a densidade da água igual a 1 000 kg/m³.</p><p>A densidade do corpo dessa pessoa é de</p>`,
  opts: ['952 kg/m³.','1 050 kg/m³.','10 500 kg/m³.','21 000 kg/m³.'], ans: 1,
  hint: 'O peso aparente é o peso real menos o empuxo. Com o empuxo, dá para achar o volume do corpo. Peso real: 63 kg · 10 m/s².',
  steps: [['Empuxo', `<div class="eq">P = 63 · 10 = 630 N</div><div class="eq">E = P − P<sub>ap</sub> = 600 N</div>`],
          ['Volume do corpo', `<div class="eq">E = ρ<sub>água</sub> · V · g</div><div class="eq">600 = 1 000 · V · 10</div><div class="eq">V = 0,060 m³</div>`],
          ['Densidade', `<div class="eq">d = ${f('63 kg','0,060 m³')}</div><div class="eq">d = <span class="hl">1 050 kg/m³</span></div><p>Simplificação: o modelo ignora o ar que sempre fica nos pulmões e nos intestinos; na prática, ele é estimado e descontado.</p>`]],
  alt: 'Densidade maior que a da água (1 000 kg/m³) combina com o que se observa: depois de soltar o ar, a pessoa afunda. Gordura é menos densa que a água (cerca de 900 kg/m³); músculo e osso são mais densos. Quanto mais gordura, menor a densidade do corpo.',
  deep: ['Da balança ao percentual de gordura', `<p>Juntando os passos numa fórmula só:</p><div class="eq">V = ${f('P − P<sub>ap</sub>','ρ<sub>água</sub> · g')}</div><div class="eq">d = ${f('m','V')} = ${f('P','P − P<sub>ap</sub>')} · ρ<sub>água</sub></div><p>Confira: (630/600) · 1 000 = 1 050 kg/m³. Repare que basta comparar o peso real com o empuxo; o g e a massa somem da conta.</p><p>A densidade vira percentual de gordura por uma fórmula empírica, obtida comparando muitas pessoas. A mais conhecida é a de Siri (com d em g/cm³):</p><div class="eq">%G = ${f('495','d')} − 450</div><div class="eq">%G = ${f('495','1,05')} − 450</div><div class="eq">%G ≈ 21%</div><p>Ela supõe densidades fixas para a gordura (0,90 g/cm³) e para o resto do corpo (1,10 g/cm³), por isso é uma estimativa.</p>`],
  warn: erros([['952 kg/m³:','inverteu a razão: calculou (P − P<sub>ap</sub>)/P · 1 000; um corpo que afunda tem densidade maior que a da água.'],['10 500 kg/m³:','dividiu o peso (630 N) pelo volume, no lugar da massa (63 kg).'],['21 000 kg/m³:','tomou o peso aparente (30 N) como se fosse o empuxo e obteve um volume 20 vezes menor.']]) },

{ src: 'Inédita', nivel: 'avançado',
  mod: 'Inédita, formato de afirmativas da PUCRS. Lançamento oblíquo; inspirada no saque de vôlei (PUCRS 2025).',
  text: `<p>Um atleta de salto em distância deixa o chão com velocidade de 10 m/s, numa direção que forma 30° com a horizontal, e cai na areia no mesmo nível da saída. Trate o atleta como um ponto e despreze a resistência do ar.</p>${FIG_P1_SALTO}<p>Considere sen 30° = 0,50, cos 30° = 0,87 e g = 10 m/s².</p><p>Analise as afirmativas.</p>${itens(['I. A componente horizontal da velocidade do atleta permanece constante durante o voo.','II. O tempo de voo é de 1,0 s.','III. No ponto mais alto da trajetória, a velocidade do atleta é de cerca de 8,7 m/s.'])}<p>Está/Estão correta(s) a(s) afirmativa(s)</p>`,
  opts: ['I e II, apenas.','I e III, apenas.','II e III, apenas.','I, II e III.'], ans: 3,
  hint: 'Separe o movimento em horizontal e vertical. Na vertical, quanto tempo leva para a velocidade de subida chegar a zero? E, no ponto mais alto, qual componente sobra?',
  steps: [['I. Horizontal', '<p>Sem resistência do ar, nenhuma força horizontal atua: v<sub>x</sub> = 10 · 0,87 = 8,7 m/s durante todo o voo. Correta.</p>'],
          ['II. Tempo de voo', `<div class="eq">v<sub>y</sub> = 10 · 0,50 = 5,0 m/s</div><div class="eq">t<sub>subida</sub> = ${f('5,0','10')} = 0,50 s</div><p>Como a queda leva o mesmo tempo, o voo dura 1,0 s. Correta.</p>`],
          ['III. Ponto mais alto', '<p>No topo, v<sub>y</sub> = 0, mas v<sub>x</sub> continua: a velocidade é 8,7 m/s, na horizontal. Correta.</p><p>Resposta: <span class="hl">I, II e III</span>.</p>']],
  alt: 'Pela teoria do ponto material, 45° daria o maior alcance. No salto real, os atletas saem com cerca de 20°: a perna não consegue gerar tanta velocidade num ângulo alto, e o centro de massa sai mais alto do que chega.',
  warn: erros([['I e II, apenas:','achou que a velocidade é nula no ponto mais alto; só a componente vertical se anula.'],['I e III, apenas:','calculou só o tempo de subida (0,50 s) e o tomou como tempo de voo.'],['II e III, apenas:','achou que a componente horizontal diminui ao longo do voo; sem atrito com o ar, nenhuma força horizontal age.']]) }
];

/* ===================================================================== */
/* ======== LISTA 2 · 2ª SÉRIE: TERMOLOGIA, ONDAS E ÓPTICA ============= */
/* ===================================================================== */
const TOOLS_P2 = [
  ['Calor', `Q = m · c · ΔT ; Q = m · L<br>P = ${f('Q','Δt')}`],
  ['Gases ideais', `${f('p · V','T')} = constante (T em kelvin)<br>T(K) = T(°C) + 273`],
  ['Ondas', `v = λ · f ; f = ${f('1','T')}<br>tubo aberto-fechado: λ = 4L (fundamental)`],
  ['Espelhos e lentes', `${f('1','f')} = ${f('1','p')} + ${f('1','p’')} ; A = −${f('p’','p')}<br>V = ${f('1','f')} (f em metros, V em dioptrias)`],
  ['Reflexão total', `sen L = ${f('n<sub>menor</sub>','n<sub>maior</sub>')}`],
  ['Som', `+10 dB: intensidade 10 vezes maior`]
];

const GRAF_P2_GELO = plot({aria:'Temperatura, em graus Celsius, em função do calor recebido, em quilocalorias, por 200 gramas de gelo. De 0 a 2 quilocalorias, a temperatura sobe de menos 20 a 0 grau; de 2 a 18 quilocalorias, fica constante em 0 grau, um patamar; de 18 a 22 quilocalorias, sobe de 0 a 20 graus.',
  xmin:0, xmax:22, ymin:-20, ymax:24, xt:[0,2,6,10,14,18,22], yt:[-20,-10,0,10,20], xl:'Q (kcal)', yl:'T (°C)', l:44,
  L:[{p:[[0,-20],[2,0],[18,0],[22,20]], c:AZ},{p:[[2,0],[2,-20]], c:'var(--muted)', dash:'4 4', w:1.4},{p:[[18,0],[18,-20]], c:'var(--muted)', dash:'4 4', w:1.4}],
  ann:[[10,4,'fusão']]});

const GRAF_P2_PV = (() => {
  const g = plot({aria:'Diagrama da pressão, em atmosferas, em função do volume, em litros, de uma amostra de oxigênio. Ponto A: 2 litros e 4 atmosferas. Ponto B: 4 litros e 4 atmosferas. Ponto C: 4 litros e 1 atmosfera. O gás vai de A para B por uma reta horizontal e de B para C por uma reta vertical.',
    xmin:0, xmax:5, ymin:0, ymax:5, xt:[0,1,2,3,4,5], yt:[0,1,2,3,4,5], xl:'V (L)', yl:'p (atm)', l:40,
    L:[{p:[[2,4],[4,4],[4,1]], c:VM}], pts:[[2,4],[4,4],[4,1]], ann:[[1.75,4.25,'A'],[4.25,4.25,'B'],[4.25,0.65,'C']]});
  return g;
})();

const FIG_P2_DENTISTA = (() => {
  const [d, mk] = seta('var(--ink)');
  return figC('0 0 340 170', 'Esquema: à direita, um pequeno espelho côncavo; à esquerda dele, sobre o eixo, um dente a 1,5 centímetro do espelho. O foco F está marcado sobre o eixo a 3,0 centímetros do espelho, à esquerda do dente.',
  `${d}<line x1="10" y1="100" x2="330" y2="100" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="6 4"/>
   <path d="M290 40 Q262 100 290 160" fill="none" stroke="var(--ink)" stroke-width="4"/><text x="300" y="30" text-anchor="end" class="pt">espelho</text>
   <rect x="196" y="74" width="16" height="26" rx="5" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><text x="204" y="66" text-anchor="middle" class="pt">dente</text>
   <circle cx="146" cy="100" r="4" fill="var(--ink)"/><text x="146" y="90" text-anchor="middle" class="pt pt-strong">F</text>
   <line x1="206" y1="126" x2="278" y2="126" stroke="var(--ink)" stroke-width="1.2" marker-start="${mk}" marker-end="${mk}"/><text x="242" y="142" text-anchor="middle" class="pt pt-strong">1,5 cm</text>
   <line x1="146" y1="156" x2="278" y2="156" stroke="var(--ink)" stroke-width="1.2" marker-start="${mk}" marker-end="${mk}"/><text x="196" y="150" text-anchor="middle" class="pt pt-strong">3,0 cm</text>`, 380, 'Esquema fora de escala.');
})();

const FIG_P2_FIBRA = (() => {
  return figC('0 0 340 176', 'Corte de uma fibra óptica: um núcleo central de índice de refração 1,50, envolvido por uma casca de índice 1,20. Um raio de luz percorre o núcleo em zigue-zague, refletindo nas paredes; o ângulo de incidência θ é marcado em relação à reta normal à parede.',
  `<rect x="10" y="30" width="320" height="100" fill="var(--muted)" opacity=".25"/>
   <rect x="10" y="55" width="320" height="50" fill="${AZ}" opacity=".22"/><line x1="10" y1="55" x2="330" y2="55" stroke="var(--ink)" stroke-width="1.5"/><line x1="10" y1="105" x2="330" y2="105" stroke="var(--ink)" stroke-width="1.5"/>
   <polyline points="10,95 70,55 130,105 190,55 250,105 310,55" fill="none" stroke="${VM}" stroke-width="2.5" stroke-linejoin="round"/>
   <line x1="190" y1="55" x2="190" y2="98" stroke="var(--ink)" stroke-width="1" stroke-dasharray="3 3"/>
   <path d="M190 75 A20 20 0 0 0 178 63" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="166" y="86" class="pt pt-strong">θ</text>
   <text x="16" y="48" class="pt">casca: n = 1,20</text><text x="16" y="124" class="pt">casca: n = 1,20</text><rect x="10" y="150" width="14" height="12" fill="${AZ}" opacity=".45"/><text x="30" y="160" class="pt pt-strong">núcleo: n = 1,50</text>`, 380, 'Esquema simplificado, fora de escala.');
})();

const FIG_P2_OLHO = (() => {
  return figC('0 0 340 170', 'Esquema de um olho míope sem correção: raios paralelos, vindos de um objeto distante, entram pela esquerda, atravessam o cristalino e se cruzam num ponto antes da retina, no fundo do olho, à direita.',
  `<circle cx="210" cy="85" r="70" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
   <ellipse cx="152" cy="85" rx="10" ry="30" fill="${AZ}" opacity=".35" stroke="var(--ink)" stroke-width="1.5"/>
   <path d="M270 40 A70 70 0 0 1 270 130" fill="none" stroke="${LJ}" stroke-width="4"/><text x="286" y="36" class="pt">retina</text>
   <polyline points="10,65 152,65 245,85 280,93" fill="none" stroke="${VM}" stroke-width="2"/>
   <polyline points="10,105 152,105 245,85 280,77" fill="none" stroke="${VM}" stroke-width="2"/>
   <circle cx="245" cy="85" r="3.5" fill="var(--ink)"/><text x="232" y="112" class="pt">imagem</text><text x="136" y="132" class="pt">cristalino</text>`, 380, 'Esquema simplificado, fora de escala.');
})();

const FIG_P2_OUVIDO = (() => {
  const [d, mk] = seta('var(--ink)');
  return figC('0 0 340 150', 'Modelo do canal auditivo como um tubo: aberto para o ar à esquerda, na orelha, e fechado à direita pelo tímpano. O comprimento do tubo, 2,5 centímetros, está indicado por uma cota.',
  `${d}<line x1="40" y1="45" x2="280" y2="45" stroke="var(--ink)" stroke-width="3"/><line x1="40" y1="95" x2="280" y2="95" stroke="var(--ink)" stroke-width="3"/>
   <line x1="280" y1="45" x2="280" y2="95" stroke="${LJ}" stroke-width="5"/><text x="288" y="74" class="pt">tímpano</text>
   <rect x="42" y="47" width="236" height="46" fill="${AZ}" opacity=".15"/>
   <text x="10" y="74" class="pt">ar</text>
   <line x1="40" y1="118" x2="280" y2="118" stroke="var(--ink)" stroke-width="1.2" marker-start="${mk}" marker-end="${mk}"/><text x="160" y="138" text-anchor="middle" class="pt pt-strong">2,5 cm</text>`, 380, 'Modelo simplificado: o canal real é curvo e tem largura variável.');
})();

const Q_P2 = [
{ src: 'Inédita', nivel: 'básico',
  mod: 'Inédita, formato de lacunas da PUCRS. Calor específico; inspirada na água e no ferro (PUCRS 2021).',
  text: `<p>Bolsas térmicas para aliviar dores musculares costumam ser cheias de água.</p><p>Assinale a alternativa que preenche corretamente as lacunas.</p><p>A água é usada porque tem calor específico __________. Assim, comparada a outro líquido de mesma massa, ao esfriar o mesmo número de graus ela libera __________ calor e, por isso, a bolsa demora __________ para esfriar.</p>`,
  opts: ['baixo – mais – menos','alto – menos – menos','baixo – menos – mais','alto – mais – mais'], ans: 3,
  hint: 'O que significa um calor específico alto: é preciso muita ou pouca energia para mudar 1 °C de 1 g da substância? Pense no caminho inverso, quando ela esfria.',
  steps: [['Calor específico', '<p>O calor específico da água (1 cal/g · °C) é alto em comparação com o de outros líquidos e sólidos comuns.</p>'],
          ['Consequência', `<div class="eq">Q = m · c · ΔT</div><p>Com a mesma massa e o mesmo ΔT, quem tem c maior troca <b>mais</b> calor. Liberando mais calor para cada grau, a bolsa demora <b>mais</b> para esfriar.</p><p>Resposta: <span class="hl">alto – mais – mais</span>.</p>`]],
  alt: 'O mesmo vale para o clima: cidades à beira-mar têm temperaturas mais estáveis, porque a água do mar demora a esquentar de dia e a esfriar à noite.',
  warn: erros([['baixo – mais – menos:','trocou o sentido: calor específico baixo significa trocar pouco calor por grau.'],['alto – menos – menos:','acertou o calor específico, mas inverteu o efeito: c alto faz a água liberar mais calor por grau.'],['baixo – menos – mais:','as duas primeiras lacunas são coerentes entre si, mas um líquido que libera menos calor esfria mais depressa.']]) },

{ src: 'Inédita', nivel: 'básico',
  mod: 'Inédita. Processos de propagação de calor; tema próximo ao das xícaras (PUCRS 2026, anulada).',
  text: `<p>Equipes de resgate envolvem vítimas de hipotermia em mantas finas e metalizadas, de aparência prateada. Mesmo muito finas, elas reduzem bastante a perda de calor do corpo.</p><p>A manta funciona principalmente porque diminui a perda de calor por</p>`,
  opts: ['condução, pois o alumínio é um mau condutor de calor.','radiação, pois sua face metalizada reflete o infravermelho do corpo.','condução, pois a manta impede que o frio de fora chegue até a pele.','radiação, pois a manta gera calor ao absorver a luz do ambiente ao redor.'], ans: 1,
  hint: 'Todo corpo aquecido emite radiação infravermelha. O que uma superfície brilhante, como um espelho, faz com a radiação que chega a ela?',
  steps: [['Por radiação', '<p>O corpo humano emite radiação infravermelha. A face metalizada reflete a maior parte dessa radiação de volta para o corpo.</p>'],
          ['E os outros processos', '<p>A manta também atrapalha a convecção (o ar quente fica preso) e a evaporação, mas, por ser fina e metálica, ela não isola por condução. Resposta: <span class="hl">radiação, pela reflexão do infravermelho</span>.</p>']],
  alt: 'É o mesmo princípio da garrafa térmica: as paredes internas espelhadas refletem a radiação, e o vácuo entre elas impede a condução e a convecção.',
  warn: erros([['condução (mau condutor):','o alumínio é um ótimo condutor de calor; a manta não funciona como isolante por condução.'],['condução (o frio):','“frio” não é algo que se transmite; o que acontece é o corpo perder calor.'],['radiação (gera calor):','a manta não produz energia; ela só devolve ao corpo parte da radiação que ele mesmo emite.']]) },

{ src: 'Inédita', nivel: 'básico',
  mod: 'Inédita. v = λ · f com prefixo mega; inspirada na onda de período 10 s (PUCRS 2023).',
  text: `<p>Num exame de ultrassonografia, o aparelho emite ondas de 5,0 MHz. Nos tecidos moles do corpo, o ultrassom se propaga a cerca de 1 500 m/s.</p><p>O comprimento de onda do ultrassom nesses tecidos é de</p>`,
  opts: ['0,30 mm.','3,0 mm.','300 mm.','6,0 · 10⁴ mm.'], ans: 0,
  hint: 'v = λ · f, com a frequência em hertz. Quantos hertz há em 1 MHz?',
  steps: [['Frequência em hertz', '<div class="eq">f = 5,0 MHz = 5,0 · 10<sup>6</sup> Hz</div>'],
          ['Comprimento de onda', `<div class="eq">λ = ${f('v','f')} = ${f('1 500','5,0 · 10<sup>6</sup>')}</div><div class="eq">λ = 3,0 · 10<sup>−4</sup> m</div><div class="eq">λ = <span class="hl">0,30 mm</span></div>`]],
  alt: 'Comprimento de onda pequeno permite enxergar detalhes pequenos: estruturas menores que λ quase não refletem a onda de forma nítida. Por isso exames que pedem mais detalhe usam frequências mais altas.',
  warn: erros([['3,0 mm:','usou 5,0 · 10⁵ Hz; mega é 10⁶.'],['300 mm:','tratou MHz como kHz (5,0 · 10³ Hz).'],['6,0 · 10⁴ mm:','usou a velocidade da luz; o ultrassom é uma onda mecânica, que se propaga no tecido a 1 500 m/s.']]) },

{ src: 'Inédita', nivel: 'intermediário',
  mod: 'Inédita. Leitura de gráfico T × Q com patamar de fusão; inspirada na curva de aquecimento (PUCRS 2022).',
  text: `<p>Uma compressa contém 200 g de gelo a −20 °C. O gráfico mostra a temperatura em função do calor que ela recebe do corpo, até a água chegar a 20 °C.</p>${GRAF_P2_GELO}<p>O calor latente de fusão do gelo, obtido a partir do gráfico, é de</p>`,
  opts: ['0,08 cal/g.','80 cal/g.','90 cal/g.','110 cal/g.'], ans: 1,
  hint: 'Na fusão, a temperatura fica constante. Quanto calor o gelo recebeu durante o patamar? Atenção: é a variação no eixo Q, não o valor final.',
  steps: [['Calor no patamar', '<p>A fusão começa em Q = 2 kcal e termina em Q = 18 kcal:</p><div class="eq">Q<sub>fusão</sub> = 18 − 2 = 16 kcal</div><div class="eq">Q<sub>fusão</sub> = 16 000 cal</div>'],
          ['Calor latente', `<div class="eq">L = ${f('Q','m')} = ${f('16 000 cal','200 g')}</div><div class="eq">L = <span class="hl">80 cal/g</span></div>`]],
  alt: 'Compare: derreter o gelo consome 16 kcal, oito vezes mais que aquecê-lo de −20 °C a 0 °C (2 kcal). É por isso que a compressa de gelo é tão eficaz: ela absorve muito calor sem esquentar.',
  warn: erros([['0,08 cal/g:','não converteu kcal em cal (16/200).'],['90 cal/g:','usou o valor de Q no fim do patamar (18 kcal), e não a variação durante a fusão.'],['110 cal/g:','usou todo o calor recebido (22 kcal), incluindo o aquecimento do gelo e da água.']]) },

{ src: 'Inédita', nivel: 'intermediário',
  mod: 'Inédita. Diagrama pV e lei geral dos gases; inspirada no diagrama pV (PUCRS 2023).',
  text: `<p>Num laboratório, uma amostra de oxigênio, tratada como gás ideal, passa pelos processos A → B e B → C mostrados no diagrama. No estado A, a temperatura é de 300 K.</p>${GRAF_P2_PV}<p>A temperatura da amostra no estado C é de</p>`,
  opts: ['150 K.','300 K.','600 K.','2 400 K.'], ans: 0,
  hint: 'Para uma quantidade fixa de gás, p · V/T é constante. Compare o produto p · V em A e em C.',
  steps: [['Produto p · V', '<div class="eq">A: p · V = 4 · 2 = 8</div><div class="eq">C: p · V = 1 · 4 = 4</div>'],
          ['Temperatura em C', `<div class="eq">${f('p<sub>A</sub> · V<sub>A</sub>','T<sub>A</sub>')} = ${f('p<sub>C</sub> · V<sub>C</sub>','T<sub>C</sub>')}</div><div class="eq">${f('8','300')} = ${f('4','T<sub>C</sub>')}</div><div class="eq">T<sub>C</sub> = <span class="hl">150 K</span></div>`]],
  alt: 'Passo a passo: de A para B, o volume dobra a pressão constante e a temperatura dobra (600 K). De B para C, a pressão cai a 1/4 com volume constante, e a temperatura cai a 1/4: 600/4 = 150 K.',
  warn: erros([['300 K:','achou que o gás volta à temperatura inicial ao terminar os processos; isso só ocorreria se p · V em C fosse igual ao de A.'],['600 K:','parou no estado B.'],['2 400 K:','em B → C, multiplicou por 4 em vez de dividir: com volume constante, a temperatura cai junto com a pressão.']]) },

{ src: 'Inédita', nivel: 'intermediário',
  mod: 'Inédita, formato de afirmativas da PUCRS. Qualidades do som e decibéis; inspirada em ondas sonoras (PUCRS 2025).',
  text: `<p>Na audiometria, o paciente ouve tons de várias frequências e indica o menor nível sonoro que consegue perceber em cada uma. A tabela mostra parte do resultado de um paciente.</p>${tabela(['Frequência (Hz)','250','1 000','4 000'], [['Menor nível percebido (dB)','20','20','40']])}<p>Analise as afirmativas.</p>${itens(['I. O tom de 4 000 Hz é mais agudo que o de 250 Hz.','II. Em 4 000 Hz, o paciente só percebe sons com intensidade 2 vezes maior que a necessária em 1 000 Hz.','III. Uma mesma nota musical, de mesma intensidade, tocada por um piano e por um violino, é diferenciada pelo timbre.'])}<p>Está/Estão correta(s) a(s) afirmativa(s)</p>`,
  opts: ['I, apenas.','I e II, apenas.','I e III, apenas.','II e III, apenas.'], ans: 2,
  hint: 'Altura (grave ou agudo) depende da frequência. E a escala de decibéis não é proporcional: quanto aumenta a intensidade a cada 10 dB?',
  steps: [['I. Altura', '<p>Quanto maior a frequência, mais agudo o som. Correta.</p>'],
          ['II. Decibéis', '<p>De 20 dB para 40 dB são +20 dB: a intensidade fica 10 · 10 = 100 vezes maior, e não 2 vezes. Incorreta.</p>'],
          ['III. Timbre', '<p>Mesma frequência fundamental e mesma intensidade: o que distingue os instrumentos é a forma da onda (os harmônicos que acompanham a fundamental), o timbre. Correta. Resposta: <span class="hl">I e III</span>.</p>']],
  alt: 'A perda em 4 000 Hz é típica de quem se expõe a ruído alto por muito tempo (fones de ouvido, máquinas): é nessa faixa que o ouvido é mais sensível e se desgasta primeiro.',
  warn: erros([['I, apenas:','descartou a III; o timbre é justamente a qualidade que diferencia fontes com a mesma altura e a mesma intensidade.'],['I e II, apenas:','tratou o decibel como escala proporcional; o dobro de decibéis não é o dobro de intensidade.'],['II e III, apenas:','confundiu altura com intensidade; som agudo é som de frequência alta, não som forte.']]) },

{ src: 'Inédita', nivel: 'intermediário',
  mod: 'Inédita. Espelho côncavo com objeto entre o foco e o espelho; inspirada no espelho esférico (PUCRS 2021).',
  text: `<p>O espelho de dentista é côncavo, com distância focal de 3,0 cm. Para examinar um dente, o dentista posiciona o espelho a 1,5 cm dele, como no esquema.</p>${FIG_P2_DENTISTA}<p>A imagem do dente formada pelo espelho é</p>`,
  opts: ['real, invertida e 2 vezes maior.','virtual, direita e do mesmo tamanho.','real, invertida e do mesmo tamanho.','virtual, direita e 2 vezes maior.'], ans: 3,
  hint: 'O dente está entre o foco e o espelho. Use a equação de Gauss: se p’ der negativo, a imagem fica “atrás” do espelho. O que isso diz sobre ela?',
  steps: [['Posição da imagem', `<div class="eq">${f('1','p’')} = ${f('1','f')} − ${f('1','p')}</div><div class="eq">${f('1','p’')} = ${f('1','3,0')} − ${f('1','1,5')} = −${f('1','3,0')}</div><div class="eq">p’ = −3,0 cm</div><p>p’ negativo: imagem virtual, atrás do espelho.</p>`],
          ['Aumento', `<div class="eq">A = −${f('p’','p')} = −${f('−3,0','1,5')}</div><div class="eq">A = +2</div><p>A positivo: imagem direita, 2 vezes maior. Resposta: <span class="hl">virtual, direita e 2 vezes maior</span>.</p>`]],
  alt: 'É o mesmo espelho de maquiagem: com o rosto bem perto (dentro da distância focal), a imagem fica direita e ampliada. Afastando-se além do foco, a imagem vira de cabeça para baixo.',
  warn: erros([['real, 2 vezes maior:','usou a regra de objeto entre o foco e o centro de curvatura; aqui o dente está entre o foco e o espelho.'],['virtual, mesmo tamanho:','tratou o espelho como plano.'],['real, mesmo tamanho:','é o caso do objeto no centro de curvatura (6,0 cm), não a 1,5 cm.']]) },

{ src: 'Inédita', nivel: 'avançado',
  mod: 'Inédita. Ângulo limite e reflexão total; inspirada no laparoscópio (PUCRS 2025).',
  text: `<p>Endoscópios levam luz e imagens por fibras ópticas. Cada fibra tem um núcleo de índice de refração 1,50, envolvido por uma casca de índice 1,20. A luz fica presa no núcleo quando o ângulo de incidência θ na parede é maior que o ângulo limite L.</p>${FIG_P2_FIBRA}<p>O valor de sen L é</p>`,
  opts: ['0,30.','0,67.','0,80.','1,25.'], ans: 2,
  hint: 'No ângulo limite, o raio refratado sai rasante (90°). Aplique a lei de Snell na fronteira entre o núcleo e a casca. Qual meio fica do lado de fora do núcleo?',
  steps: [['Snell no ângulo limite', `<p>Do núcleo (n = 1,50) para a casca (n = 1,20), com o refratado a 90°:</p><div class="eq">1,50 · sen L = 1,20 · sen 90°</div><div class="eq">1,50 · sen L = 1,20</div>`],
          ['Resultado', `<div class="eq">sen L = ${f('1,20','1,50')}</div><div class="eq">sen L = <span class="hl">0,80</span></div><p>Isso corresponde a L ≈ 53°: raios que batem na parede com θ maior que 53° sofrem reflexão total.</p>`]],
  alt: 'A casca protege a reflexão total. Se o núcleo encostasse direto em outra fibra ou em sujeira, a luz poderia escapar; a casca garante sempre o mesmo meio externo, de índice menor.',
  warn: erros([['0,30:','subtraiu os índices (1,50 − 1,20); a relação é uma razão.'],['0,67:','usou o ar (n = 1) como meio externo; quem envolve o núcleo é a casca.'],['1,25:','inverteu a razão; um seno nunca passa de 1, e o meio de menor índice vai no numerador.']]) },

{ src: 'Inédita', nivel: 'avançado',
  mod: 'Inédita. Correção da miopia e vergência; inspirada nos defeitos da visão (PUCRS 2022).',
  text: `<p>Uma pessoa míope enxerga com nitidez apenas objetos até 50 cm de seus olhos (seu ponto remoto). Sem correção, a imagem de objetos distantes se forma antes da retina, como no esquema.</p>${FIG_P2_OLHO}<p>Para enxergar bem objetos muito distantes, ela deve usar lentes de vergência</p>`,
  opts: ['−2,0 di.','−0,50 di.','−0,020 di.','+2,0 di.'], ans: 0,
  hint: 'A lente precisa fazer um objeto no infinito parecer estar no ponto remoto. Onde fica, então, o foco da lente? E a vergência usa a distância focal em metros.',
  steps: [['Função da lente', '<p>Raios paralelos (objeto distante) devem sair da lente como se viessem do ponto remoto, a 50 cm. Isso é uma lente divergente com foco virtual a 50 cm: f = −0,50 m.</p>'],
          ['Vergência', `<div class="eq">V = ${f('1','f')} = ${f('1','−0,50 m')}</div><div class="eq">V = <span class="hl">−2,0 di</span></div>`]],
  alt: 'Na receita do oftalmologista, “−2,00 esférico” é exatamente isso: duas dioptrias de lente divergente. O sinal negativo indica miopia; hipermetropia leva sinal positivo.',
  deep: ['Por que f é igual ao ponto remoto', `<p>Pela equação de Gauss, com o objeto muito distante (p → ∞):</p><div class="eq">${f('1','f')} = ${f('1','p')} + ${f('1','p’')}</div><div class="eq">${f('1','f')} ≈ 0 + ${f('1','p’')}</div><div class="eq">f = p’</div><p>A imagem dada pela lente tem de cair no ponto remoto, do mesmo lado do objeto (imagem virtual): p’ = −50 cm. Logo f = −50 cm.</p><p>Extensão: se o ponto remoto fosse 25 cm, a lente teria −4,0 di. Quanto mais perto o ponto remoto, mais forte a miopia e maior o “grau”.</p>`],
  warn: erros([['−0,50 di:','tomou a distância focal (−0,50 m) como se fosse a vergência; é preciso inverter.'],['−0,020 di:','calculou 1/f com f em centímetros (1/50); a dioptria exige metros.'],['+2,0 di:','usou lente convergente, que corrige a hipermetropia; ela piora a miopia.']]) },

{ src: 'Inédita', nivel: 'avançado',
  mod: 'Inédita. Tubo aberto-fechado; inspirada nos copos com água (PUCRS 2021) e na audição (PUCRS 2026).',
  text: `<p>O canal auditivo pode ser modelado como um tubo de 2,5 cm de comprimento, aberto para o ar numa ponta e fechado pelo tímpano na outra. Ele amplifica os sons com frequência próxima à de sua ressonância fundamental.</p>${FIG_P2_OUVIDO}<p>Considerando a velocidade do som no ar igual a 340 m/s, a frequência fundamental de ressonância do canal é de</p>`,
  opts: ['34 Hz.','3 400 Hz.','6 800 Hz.','13 600 Hz.'], ans: 1,
  hint: 'No tubo aberto-fechado, há um nó na ponta fechada e um ventre na aberta. Que fração do comprimento de onda cabe no tubo no modo fundamental?',
  steps: [['Comprimento de onda', '<p>Na fundamental, o tubo tem 1/4 de onda (de um nó a um ventre):</p><div class="eq">λ = 4L = 4 · 0,025 m</div><div class="eq">λ = 0,10 m</div>'],
          ['Frequência', `<div class="eq">f = ${f('v','λ')} = ${f('340','0,10')}</div><div class="eq">f = <span class="hl">3 400 Hz</span></div>`]],
  alt: 'Por isso ouvimos melhor entre 2 000 e 5 000 Hz: o próprio canal reforça essa faixa. É também nela que ficam muitas consoantes da fala.',
  deep: ['Por que λ = 4L e o que mais o tubo amplifica', `<p>Na ponta fechada (tímpano), o ar não pode se deslocar: lá há um <b>nó</b>. Na ponta aberta, o ar se move livremente: lá há um <b>ventre</b>. De um nó ao ventre seguinte cabe 1/4 de onda, então L = λ/4.</p><p>Os outros modos precisam manter nó numa ponta e ventre na outra: L = 3λ/4, 5λ/4... Por isso o tubo aberto-fechado só tem harmônicos ímpares:</p><div class="eq">f<sub>n</sub> = n · ${f('v','4L')} (n = 1, 3, 5...)</div><p>Para o canal, o próximo modo seria 3 · 3 400 = 10 200 Hz. Num tubo aberto-aberto do mesmo tamanho, a fundamental seria v/2L = 6 800 Hz, com todos os harmônicos.</p>`],
  warn: erros([['34 Hz:','usou o comprimento em centímetros (2,5) sem converter para metros.'],['6 800 Hz:','usou a fórmula do tubo aberto-aberto (λ = 2L); o tímpano fecha uma das pontas.'],['13 600 Hz:','tomou o comprimento do tubo como um comprimento de onda inteiro (λ = L).']]) }
];

/* ===================================================================== */
/* ====== LISTA 3 · 3ª SÉRIE: ELETRICIDADE, MAGNETISMO E MODERNA ======= */
/* ===================================================================== */
const TOOLS_P3 = [
  ['Carga e corrente', `Q = n · e (e = 1,6 · 10<sup>−19</sup> C)<br>U = R · i ; P = U · i`],
  ['Associação de resistores', `série: R = R<sub>1</sub> + R<sub>2</sub><br>dois iguais em paralelo: R/2`],
  ['Energia elétrica', `E = P · Δt (kW · h = kWh)`],
  ['Campo de um fio longo', `B = ${f('μ<sub>0</sub> · i','2π · d')}`],
  ['Física Moderna', `E = h · f = ${f('h · c','λ')}<br>a cada meia-vida, metade dos núcleos decai<br>γ = ${f('1','√(1 − v²/c²)')}`]
];

const FIG_P3_CIRCUITO = (() => {
  const res = (x, y, vert, lab, esq) => vert
    ? `<rect x="${x - 9}" y="${y - 22}" width="18" height="44" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><text x="${esq ? x - 14 : x + 14}" y="${y + 5}"${esq ? ' text-anchor="end"' : ''} class="pt pt-strong">${lab}</text>`
    : `<rect x="${x - 22}" y="${y - 9}" width="44" height="18" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><text x="${x}" y="${y - 15}" text-anchor="middle" class="pt pt-strong">${lab}</text>`;
  return figC('0 0 340 200', 'Circuito: uma bateria de 12 volts, à esquerda, ligada em série a R1, de 4 ohms, no ramo de cima. Depois de R1, o circuito se divide em dois ramos verticais em paralelo: R2, de 8 ohms, e R3, de 8 ohms, que voltam a se juntar no fio de baixo, ligado à bateria.',
  `<path d="M40 40 H300 V160 H40 Z M220 40 V160" fill="none" stroke="var(--ink)" stroke-width="2"/>
   <rect x="28" y="86" width="24" height="28" fill="var(--surface)"/><line x1="26" y1="94" x2="54" y2="94" stroke="var(--ink)" stroke-width="3"/><line x1="33" y1="106" x2="47" y2="106" stroke="var(--ink)" stroke-width="5"/>
   <text x="58" y="104" class="pt pt-strong">12 V</text>
   ${res(130, 40, false, 'R₁ = 4 Ω')}${res(220, 100, true, 'R₂ = 8 Ω', true)}${res(300, 100, true, 'R₃ = 8 Ω', true)}
   <circle cx="220" cy="40" r="3.5" fill="var(--ink)"/><circle cx="220" cy="160" r="3.5" fill="var(--ink)"/>`, 380);
})();

const FIG_P3_FIO = (() => {
  const [d, mk] = seta(VM), [d2, mk2] = seta('var(--ink)');
  return figC('0 0 340 140', 'Esquema: um fio retilíneo longo, horizontal, percorrido por uma corrente de 10 ampères para a direita. Um ponto P fica 2,0 centímetros abaixo do fio.',
  `${d}${d2}<line x1="10" y1="40" x2="330" y2="40" stroke="var(--ink)" stroke-width="4"/>
   <line x1="200" y1="24" x2="280" y2="24" stroke="${VM}" stroke-width="3" marker-end="${mk}"/><text x="196" y="20" text-anchor="end" class="pt pt-strong" style="fill:${VM}">i = 10 A</text>
   <circle cx="120" cy="110" r="4.5" fill="var(--ink)"/><text x="132" y="114" class="pt pt-strong">P</text>
   <line x1="104" y1="44" x2="104" y2="106" stroke="var(--ink)" stroke-width="1.2" marker-start="${mk2}" marker-end="${mk2}"/><text x="98" y="80" text-anchor="end" class="pt pt-strong">2,0 cm</text>`, 380, 'Esquema fora de escala.');
})();

const FIG_P3_INDUCAO = (() => {
  const [d, mk] = seta(VM);
  let esp = ''; for (let k = 0; k < 7; k++) esp += `<ellipse cx="${190 + k * 12}" cy="90" rx="6" ry="34" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  return figC('0 0 340 200', 'Esquema: à esquerda, um ímã em barra com o polo norte voltado para a direita; uma seta indica que ele se move em direção a uma bobina, à direita. Os terminais da bobina estão ligados a um amperímetro de ponteiro, embaixo.',
  `${d}<rect x="20" y="76" width="110" height="28" fill="${VM}" opacity=".85"/><rect x="20" y="76" width="55" height="28" fill="${AZ}" opacity=".85"/>
   <text x="47" y="95" text-anchor="middle" class="pt pt-strong" style="fill:#fff">S</text><text x="102" y="95" text-anchor="middle" class="pt pt-strong" style="fill:#fff">N</text>
   <line x1="60" y1="60" x2="130" y2="60" stroke="${VM}" stroke-width="3" marker-end="${mk}"/><text x="40" y="52" class="pt">movimento</text>
   ${esp}<text x="226" y="46" text-anchor="middle" class="pt">bobina</text>
   <path d="M190 124 V160 H200 M262 124 V160 H252" fill="none" stroke="var(--ink)" stroke-width="2"/>
   <circle cx="226" cy="168" r="24" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><text x="226" y="174" text-anchor="middle" class="pt pt-strong">A</text>`, 380, 'Esquema simplificado.');
})();

const GRAF_P3_TC = (() => {
  const pts = []; for (let t = 0; t <= 36; t += 1) pts.push([t, +(800 * Math.pow(2, -t / 6)).toFixed(2)]);
  return plot({aria:'Atividade de uma dose de tecnécio-99m, em megabecquerels, em função do tempo, em horas. A curva começa em 800 no instante zero e cai cada vez mais devagar: vale 400 em 6 horas, 200 em 12 horas e 100 em 18 horas.',
    xmin:0, xmax:36, ymin:0, ymax:800, xt:[0,6,12,18,24,30,36], yt:[0,100,200,400,600,800], xl:'t (h)', yl:'A (MBq)', l:44,
    L:[{p:pts, c:VD}], pts:[[0,800],[6,400],[12,200],[18,100]]});
})();

const Q_P3 = [
{ src: 'Inédita', nivel: 'básico',
  mod: 'Inédita. Quantização da carga (Q = n · e) com potências de 10; inspirada na esfera A (PUCRS 2023).',
  text: `<p>Depois de caminhar sobre um tapete com sapatos de borracha, uma pessoa leva um pequeno choque ao tocar a maca metálica de um consultório. Antes do toque, a carga elétrica do corpo dela era de −3,2 nC.</p><p>Dado: carga elementar e = 1,6 · 10<sup>−19</sup> C.</p><p>O número de elétrons em excesso no corpo da pessoa era de</p>`,
  opts: ['5,1 · 10⁻²⁸.','5,0 · 10⁻¹¹.','2,0 · 10⁻¹⁰.','2,0 · 10¹⁰.'], ans: 3,
  hint: 'A carga é um número inteiro de cargas elementares: Q = n · e. Ao dividir potências de 10, subtraia os expoentes com cuidado com os sinais.',
  steps: [['Carga em coulombs', '<div class="eq">|Q| = 3,2 nC = 3,2 · 10<sup>−9</sup> C</div>'],
          ['Número de elétrons', `<div class="eq">n = ${f('3,2 · 10<sup>−9</sup>','1,6 · 10<sup>−19</sup>')}</div><div class="eq">n = 2,0 · 10<sup>−9 − (−19)</sup></div><div class="eq">n = <span class="hl">2,0 · 10¹⁰</span></div>`]],
  alt: 'Uma conferência rápida: um número de elétrons tem de ser um número grande e inteiro. Resultados como 10⁻¹¹ não fazem sentido, porque não existe “fração de elétron”.',
  warn: erros([['5,1 · 10⁻²⁸:','multiplicou a carga pela carga elementar em vez de dividir.'],['5,0 · 10⁻¹¹:','dividiu ao contrário (e/Q).'],['2,0 · 10⁻¹⁰:','errou o sinal ao subtrair os expoentes: −9 − (−19) = +10.']]) },

{ src: 'Inédita', nivel: 'básico',
  mod: 'Inédita. Energia elétrica em kWh com conversões de tempo e potência.',
  text: `<p>A autoclave de um consultório odontológico, usada para esterilizar instrumentos, tem potência de 2 000 W. Ela funciona 30 min por dia, durante 22 dias por mês.</p><p>A energia elétrica consumida por ela em um mês é de</p>`,
  opts: ['1,0 kWh.','22 kWh.','1 320 kWh.','22 000 kWh.'], ans: 1,
  hint: 'Para obter kWh, a potência deve estar em kW e o tempo em horas. Quantas horas a autoclave funciona no mês?',
  steps: [['Unidades', '<div class="eq">P = 2 000 W = 2,0 kW</div><div class="eq">Δt = 22 · 0,5 h = 11 h</div>'],
          ['Energia', `<div class="eq">E = P · Δt = 2,0 · 11</div><div class="eq">E = <span class="hl">22 kWh</span></div>`]],
  alt: 'Com a tarifa a cerca de R$ 0,80 por kWh, isso dá uns R$ 18 por mês. Na conta de luz, o que pesa é a combinação potência × tempo: um aparelho potente usado pouco pode gastar menos que um fraco ligado o dia todo.',
  warn: erros([['1,0 kWh:','calculou a energia de um único dia e esqueceu os 22 dias.'],['1 320 kWh:','usou o tempo em minutos (30 · 22 = 660 min) no lugar de horas.'],['22 000 kWh:','usou a potência em watts (2 000) no lugar de quilowatts.']]) },

{ src: 'Inédita', nivel: 'básico',
  mod: 'Inédita, formato de lacunas da PUCRS. Tipos de radiação; inspirada na classificação das partículas (PUCRS 2026).',
  text: `<p>Na radioterapia com cobalto-60, o tumor é atingido por radiação emitida por núcleos instáveis.</p><p>Assinale a alternativa que preenche corretamente as lacunas.</p><p>A radiação __________ usada nesse tratamento é uma onda eletromagnética de alta energia e atravessa o corpo com facilidade. Já a radiação __________ é formada por núcleos de hélio e é barrada por uma folha de papel, enquanto a radiação __________ é formada por elétrons emitidos pelo núcleo.</p>`,
  opts: ['alfa – beta – gama','beta – alfa – gama','gama – alfa – beta','alfa – gama – beta'], ans: 2,
  hint: 'Das três radiações, só uma não tem carga nem massa. Qual delas é a mais “pesada” e, por isso, a menos penetrante?',
  steps: [['Onda eletromagnética', '<p>A radiação <b>gama</b> é um fóton de alta energia: sem carga e sem massa, é a mais penetrante. É a usada na radioterapia com cobalto-60.</p>'],
          ['Partículas', '<p><b>Alfa</b>: núcleo de hélio (2 prótons e 2 nêutrons), pesada e com carga +2; para numa folha de papel. <b>Beta</b>: elétron emitido pelo núcleo. Resposta: <span class="hl">gama – alfa – beta</span>.</p>']],
  alt: 'A ordem de penetração é alfa < beta < gama, o inverso da “massa” de cada uma. Por isso a alfa só é perigosa se o material for ingerido ou inalado: por fora, a própria pele a barra.',
  warn: erros([['alfa – beta – gama:','pôs a alfa como onda eletromagnética; ela é uma partícula, um núcleo de hélio.'],['beta – alfa – gama:','a beta é um elétron (tem massa e carga), não uma onda eletromagnética.'],['alfa – gama – beta:','trocou alfa e gama: a gama não tem massa e não é barrada por papel.']]) },

{ src: 'Inédita', nivel: 'intermediário',
  mod: 'Inédita. Circuito misto (série + paralelo); inspirada no circuito de lâmpadas (PUCRS 2025).',
  text: `<p>Um técnico monta, para testar um equipamento, o circuito do esquema: uma bateria ideal de 12 V, o resistor R₁ em série e os resistores R₂ e R₃ em paralelo entre si.</p>${FIG_P3_CIRCUITO}<p>A corrente elétrica que atravessa R₂ é de</p>`,
  opts: ['0,75 A.','1,00 A.','1,50 A.','3,00 A.'], ans: 0,
  hint: 'Primeiro, a resistência equivalente do circuito todo, para achar a corrente da bateria. Depois: como essa corrente se divide entre dois resistores iguais?',
  steps: [['Resistência equivalente', `<div class="eq">R<sub>2,3</sub> = ${f('8','2')} = 4 Ω</div><div class="eq">R<sub>eq</sub> = 4 + 4 = 8 Ω</div>`],
          ['Corrente total', `<div class="eq">i = ${f('12 V','8 Ω')} = 1,5 A</div>`],
          ['Corrente em R₂', `<p>R₂ e R₃ são iguais, então a corrente se divide ao meio:</p><div class="eq">i<sub>2</sub> = ${f('1,5','2')} = <span class="hl">0,75 A</span></div>`]],
  alt: 'Outro caminho: R₁ e o paralelo têm 4 Ω cada, então a tensão de 12 V se divide igualmente, 6 V em cada parte. Em R₂: i = 6/8 = 0,75 A.',
  warn: erros([['1,00 A:','ignorou R₃ e somou só R₁ + R₂ (12/12).'],['1,50 A:','é a corrente total; ela se divide entre R₂ e R₃.'],['3,00 A:','usou só R₁ (12/4), como se R₂ e R₃ não existissem.']]) },

{ src: 'Inédita', nivel: 'intermediário',
  mod: 'Inédita. P = U · i e capacidade do disjuntor, com dados em tabela; inspirada no fusível do banheiro (PUCRS 2026).',
  text: `<p>Num leito de UTI neonatal, um circuito de 220 V é protegido por um disjuntor de 20 A. A tabela mostra os aparelhos que já ficam ligados nele.</p>${tabela(['Aparelho','Potência'], [['Ventilador pulmonar','440 W'],['Monitor multiparamétrico','220 W'],['Colchão térmico','1 320 W']], true)}<p>O maior número de berços aquecidos de 880 W que ainda podem ser ligados nesse circuito, ao mesmo tempo que os outros aparelhos, sem desarmar o disjuntor, é</p>`,
  opts: ['0.','2.','3.','5.'], ans: 1,
  hint: 'Qual a potência máxima que o disjuntor permite (P = U · i)? Quanto dela os aparelhos da tabela já usam?',
  steps: [['Potência máxima', '<div class="eq">P<sub>máx</sub> = 220 · 20 = 4 400 W</div>'],
          ['Potência disponível', '<div class="eq">440 + 220 + 1 320 = 1 980 W</div><div class="eq">4 400 − 1 980 = 2 420 W</div>'],
          ['Número de berços', `<div class="eq">${f('2 420','880')} ≈ 2,75</div><p>Não existe 0,75 berço: com 3 berços, a potência passaria do limite. O máximo é <span class="hl">2</span>.</p>`]],
  alt: 'Pela corrente: cada berço puxa 880/220 = 4 A, e os outros aparelhos, 1 980/220 = 9 A. Sobram 11 A: cabem 2 berços (8 A), mas não 3 (12 A).',
  warn: erros([['0:','usou 110 V: a capacidade seria só 2 200 W, quase toda tomada pelos outros aparelhos.'],['3:','arredondou 2,75 para cima; o terceiro berço desarmaria o disjuntor.'],['5:','ignorou os aparelhos já ligados (4 400/880).']]) },

{ src: 'Inédita', nivel: 'intermediário',
  mod: 'Inédita. Campo magnético de fio retilíneo; inspirada no fio que tangencia a espira (PUCRS 2021).',
  text: `<p>Equipamentos sensíveis a campos magnéticos precisam ficar longe de cabos com corrente. Um cabo retilíneo e longo conduz uma corrente de 10 A. Um sensor está no ponto P, a 2,0 cm do cabo, como no esquema.</p>${FIG_P3_FIO}<p>Dado: μ<sub>0</sub> = 4π · 10<sup>−7</sup> T · m/A.</p><p>O módulo do campo magnético criado pela corrente no ponto P é de</p>`,
  opts: ['1,0 · 10⁻⁶ T.','5,0 · 10⁻⁵ T.','1,0 · 10⁻⁴ T.','6,3 · 10⁻⁴ T.'], ans: 2,
  hint: 'Use B = μ₀ · i/(2π · d) com d em metros. Repare que o π do μ₀ se cancela com o π do denominador.',
  steps: [['Simplificando a fórmula', `<div class="eq">${f('μ<sub>0</sub>','2π')} = ${f('4π · 10<sup>−7</sup>','2π')} = 2 · 10<sup>−7</sup></div>`],
          ['Campo em P', `<div class="eq">B = 2 · 10<sup>−7</sup> · ${f('10','0,020')}</div><div class="eq">B = <span class="hl">1,0 · 10<sup>−4</sup> T</span></div>`]],
  alt: 'O campo magnético da Terra é de cerca de 5 · 10⁻⁵ T. A 2 cm do cabo, o campo é o dobro disso: uma bússola ali seria bem desviada. Como B cai com 1/d, a 20 cm ele já seria 10 vezes menor.',
  warn: erros([['1,0 · 10⁻⁶ T:','usou d = 2,0 (em centímetros), sem converter para metros.'],['5,0 · 10⁻⁵ T:','usou 10⁻⁷ no lugar de μ₀/2π = 2 · 10⁻⁷, confundindo com a constante da lei de Biot-Savart.'],['6,3 · 10⁻⁴ T:','esqueceu o 2π do denominador (μ₀ · i/d).']]) },

{ src: 'Inédita', nivel: 'intermediário',
  mod: 'Inédita, formato de afirmativas da PUCRS. Faraday e Lenz; inspirada no ímã parado perto do solenoide (PUCRS 2022).',
  text: `<p>Numa aula sobre o princípio de funcionamento dos geradores, um professor aproxima um ímã de uma bobina ligada a um amperímetro, como no esquema.</p>${FIG_P3_INDUCAO}<p>Analise as afirmativas.</p>${itens(['I. Enquanto o ímã se aproxima da bobina, o amperímetro indica corrente.','II. Com o ímã parado dentro da bobina, o amperímetro indica a maior corrente.','III. Ao afastar o ímã, a corrente na bobina tem o mesmo sentido da corrente na aproximação.'])}<p>Está/Estão correta(s) a(s) afirmativa(s)</p>`,
  opts: ['I, apenas.','I e II, apenas.','I e III, apenas.','I, II e III.'], ans: 0,
  hint: 'Corrente induzida aparece quando o fluxo magnético na bobina varia. Com o ímã parado, o fluxo varia? E o que a lei de Lenz diz sobre o sentido da corrente quando o fluxo aumenta ou diminui?',
  steps: [['I. Aproximação', '<p>Aproximando o ímã, o fluxo magnético na bobina aumenta: surge corrente induzida. Correta.</p>'],
          ['II. Ímã parado', '<p>Parado, o ímã produz campo, mas o fluxo não varia: a corrente é nula. Incorreta.</p>'],
          ['III. Afastamento', '<p>Ao afastar, o fluxo diminui. Pela lei de Lenz, a corrente induzida se opõe à variação, e por isso tem sentido oposto ao da aproximação. Incorreta. Resposta: <span class="hl">I, apenas</span>.</p>']],
  alt: 'No gerador de uma usina, a bobina gira dentro do campo: o fluxo aumenta e diminui sem parar, e a corrente troca de sentido a cada meia volta. É de onde vem a corrente alternada da tomada.',
  warn: erros([['I e II, apenas:','achou que a corrente depende de quanto campo há na bobina; ela depende de quanto o fluxo varia.'],['I e III, apenas:','esqueceu a lei de Lenz: quando a variação do fluxo se inverte, o sentido da corrente também se inverte.'],['I, II e III:','errou as duas: com o ímã parado não há corrente, e no afastamento o sentido se inverte.']]) },

{ src: 'Inédita', nivel: 'avançado',
  mod: 'Inédita. Energia do fóton E = hc/λ com prefixo nano; inspirada na teoria de Planck (PUCRS 2025).',
  text: `<p>Os raios X usados em radiografias têm comprimento de onda da ordem de 0,10 nm. Pela teoria de Planck, essa radiação é emitida e absorvida em pacotes de energia, os fótons.</p><p>Dados: h = 6,6 · 10<sup>−34</sup> J · s; c = 3,0 · 10<sup>8</sup> m/s.</p><p>A energia de um fóton de raio X com comprimento de onda de 0,10 nm é de</p>`,
  opts: ['2,0 · 10⁻³⁵ J.','2,0 · 10⁻²⁴ J.','6,6 · 10⁻²⁴ J.','2,0 · 10⁻¹⁵ J.'], ans: 3,
  hint: 'E = h · f, e f = c/λ. Passe o comprimento de onda para metros antes de dividir.',
  steps: [['Comprimento de onda', '<div class="eq">λ = 0,10 nm = 1,0 · 10<sup>−10</sup> m</div>'],
          ['Energia do fóton', `<div class="eq">E = ${f('h · c','λ')}</div><div class="eq">E = ${f('6,6 · 10<sup>−34</sup> · 3,0 · 10<sup>8</sup>','1,0 · 10<sup>−10</sup>')}</div><div class="eq">E ≈ <span class="hl">2,0 · 10<sup>−15</sup> J</span></div>`]],
  alt: 'Compare com a luz visível (λ ≈ 500 nm): o fóton de raio X tem cerca de 5 000 vezes mais energia. É essa energia por fóton, e não a quantidade de luz, que permite arrancar elétrons das moléculas e torna o raio X ionizante.',
  warn: erros([['2,0 · 10⁻³⁵ J:','multiplicou por λ em vez de dividir.'],['2,0 · 10⁻²⁴ J:','usou λ = 0,10 sem converter nanômetros em metros.'],['6,6 · 10⁻²⁴ J:','calculou h/λ, que é a quantidade de movimento do fóton, não a energia; faltou multiplicar por c.']]) },

{ src: 'Inédita', nivel: 'avançado',
  mod: 'Inédita. Meia-vida a partir de gráfico de decaimento.',
  text: `<p>O tecnécio-99m é o radiofármaco mais usado em cintilografias. O gráfico mostra a atividade de uma dose preparada para um exame, em função do tempo.</p>${GRAF_P3_TC}<p>O tempo necessário para que a atividade da dose caia para 25 MBq é de</p>`,
  opts: ['24 h.','30 h.','36 h.','192 h.'], ans: 1,
  hint: 'Leia no gráfico quanto tempo leva para a atividade cair pela metade. Depois conte quantas “metades” separam 800 MBq de 25 MBq.',
  steps: [['Meia-vida pelo gráfico', '<p>De 800 para 400 MBq em 6 h, de 400 para 200 MBq em mais 6 h: a meia-vida é T = 6 h.</p>'],
          ['Número de meias-vidas', '<div class="eq">800 → 400 → 200 → 100</div><div class="eq">100 → 50 → 25</div><p>São 5 meias-vidas.</p>'],
          ['Tempo', '<div class="eq">t = 5 · 6 h = <span class="hl">30 h</span></div>']],
  alt: 'A meia-vida curta é uma vantagem médica: o exame é feito nas primeiras horas, e em pouco mais de um dia quase toda a radioatividade já desapareceu do corpo do paciente.',
  deep: ['Meia-vida com potência de 2 e logaritmo', `<p>Depois de n meias-vidas, sobra 1/2<sup>n</sup> da atividade inicial:</p><div class="eq">A = ${f('A<sub>0</sub>','2<sup>t/T</sup>')}</div><p>Aqui: 25 = 800/2<sup>t/6</sup>, ou seja, 2<sup>t/6</sup> = 32 = 2<sup>5</sup>, e t = 30 h.</p><p>Quando a razão não é uma potência de 2 exata, entra o logaritmo. Para cair a 1/10 da atividade:</p><div class="eq">2<sup>t/6</sup> = 10</div><div class="eq">${f('t','6')} = ${f('log 10','log 2')} ≈ ${f('1','0,30')}</div><div class="eq">t ≈ 20 h</div><p>Ou seja, cerca de 3,3 meias-vidas reduzem a atividade a um décimo.</p>`],
  warn: erros([['24 h:','contou 4 meias-vidas; de 800 a 25 são 5 divisões por 2.'],['36 h:','contou 6 “estados” (800, 400, 200, 100, 50, 25) no lugar das 5 passagens entre eles.'],['192 h:','achou o fator 800/25 = 32 e multiplicou por 6 h, como se a queda fosse proporcional.']]) },

{ src: 'Inédita', nivel: 'avançado',
  mod: 'Inédita. Dilatação do tempo (múons); inspirada no paradoxo dos gêmeos (PUCRS 2026).',
  text: `<p>Múons criados num acelerador de partículas vivem, em média, 2,0 μs, medidos num referencial em que estão parados. Num experimento, eles se movem a 0,60c em relação ao laboratório.</p><p>Dados: c = 3,0 · 10<sup>8</sup> m/s; γ = 1/√(1 − v²/c²).</p><p>Em média, a distância que um múon percorre no laboratório antes de decair é de</p>`,
  opts: ['288 m.','360 m.','450 m.','600 m.'], ans: 2,
  hint: 'Para quem está no laboratório, o “relógio” do múon anda mais devagar. Qual é o fator γ para v = 0,60c? O tempo de vida medido no laboratório fica maior ou menor?',
  steps: [['Fator de Lorentz', `<div class="eq">γ = ${f('1','√(1 − 0,36)')} = ${f('1','0,80')}</div><div class="eq">γ = 1,25</div>`],
          ['Tempo no laboratório', '<div class="eq">Δt = γ · Δt<sub>0</sub> = 1,25 · 2,0 μs</div><div class="eq">Δt = 2,5 μs</div>'],
          ['Distância', `<div class="eq">v = 0,60 · 3,0 · 10<sup>8</sup></div><div class="eq">v = 1,8 · 10<sup>8</sup> m/s</div><div class="eq">d = v · Δt</div><div class="eq">d = 1,8 · 10<sup>8</sup> · 2,5 · 10<sup>−6</sup></div><div class="eq">d = <span class="hl">450 m</span></div>`]],
  alt: 'Múons criados na alta atmosfera chegam ao solo em quantidade muito maior do que a física clássica preveria. É uma das confirmações experimentais da dilatação do tempo, e o mesmo efeito do paradoxo dos gêmeos.',
  deep: ['De onde vem o fator de Lorentz', `<p>Imagine um “relógio de luz”: um pulso sobe e desce entre dois espelhos separados por D. Para quem viaja com o relógio, cada ida leva Δt<sub>0</sub> = D/c.</p><p>Para quem vê o relógio passar a velocidade v, o pulso percorre uma diagonal: na vertical, D; na horizontal, v · Δt. Como a velocidade da luz é c para todos (postulado de Einstein):</p><div class="eq">(c · Δt)² = D² + (v · Δt)²</div><div class="eq">Δt² (c² − v²) = (c · Δt<sub>0</sub>)²</div><div class="eq">Δt = ${f('Δt<sub>0</sub>','√(1 − v²/c²)')}</div><p>Esse denominador dá o γ. Para v = 0,60c, γ = 1,25; para v = 0,99c, γ ≈ 7,1.</p>`],
  warn: erros([['288 m:','dividiu o tempo de vida por γ (contração no lugar de dilatação).'],['360 m:','ignorou a relatividade e usou 2,0 μs no laboratório.'],['600 m:','usou a velocidade da luz (c) no lugar de 0,60c, sem dilatação.']]) }
];
