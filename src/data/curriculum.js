export const SUBJECT_META = {
  matematica: {
    id: 'matematica',
    icon: '🧮',
    color: '#FF9600',
    edge: '#CC7800',
    soft: '#FFF0D1',
    titleIt: 'Matematica',
    titleZh: '数学',
    descIt: 'Numeri, tabelline, frazioni, euro, orologio e geometria',
    descZh: '数感、乘法点阵、分数披萨、欧元时钟与几何'
  },
  logica: {
    id: 'logica',
    icon: '🧩',
    color: '#CE82FF',
    edge: '#A55EEA',
    soft: '#F3E5FF',
    titleIt: 'Logica & IA',
    titleZh: '逻辑与 AI',
    descIt: 'Pattern, enigmi, classificazioni, codici e allena l’IA',
    descZh: '规律推理、侦探谜题、密码与训练 AI 小大脑'
  },
  scienze: {
    id: 'scienze',
    icon: '🔬',
    color: '#58CC02',
    edge: '#46A302',
    soft: '#EEFFE0',
    titleIt: 'Scienze',
    titleZh: '科学',
    descIt: 'Acqua, piante, ecosistemi, magneti, luce e vulcani',
    descZh: '水的三态、植物、食物链、磁铁光影与火山'
  },
  arte: {
    id: 'arte',
    icon: '🎨',
    color: '#FF4B8B',
    edge: '#D92B6B',
    soft: '#FFE5EE',
    titleIt: 'Arte',
    titleZh: '艺术',
    descIt: 'Colori, simmetrie, mosaici, Mondrian, Kandinsky e Leonardo',
    descZh: '调色实验、镜像对称、马赛克与名画美学'
  }
};

export const SUBJECT_ORDER = ['matematica', 'logica', 'scienze', 'arte'];

export const CURIOSITY_CARDS_V2 = [
  {
    id: 'array-multiply',
    subject: 'matematica',
    icon: '🍪',
    cat: 'Matematica',
    titleIt: 'Biscotti in fila: la magia degli schieramenti',
    titleZh: '排队小饼干：点阵与乘法交换律',
    bodyIt: '3 righe da 4 biscotti sono 12. Se giri la teglia ottieni 4 righe da 3: sempre 12! L’ordine dei fattori non cambia il prodotto.',
    bodyZh: '3 行每行 4 块是 12 块；把烤盘转个方向变成 4 行每行 3 块，还是 12 块！这就是乘法交换律。'
  },
  {
    id: 'magic-nine',
    subject: 'matematica',
    icon: '🖐️',
    cat: 'Matematica',
    titleIt: 'Il trucco delle dita per la tabellina del 9',
    titleZh: '9 的乘法表“十指魔法”',
    bodyIt: 'Apri 10 dita. Per 9 × 4 abbassa il 4° dito: 3 dita a sinistra (decine) e 6 a destra (unità) → 36!',
    bodyZh: '伸出 10 根手指，算 9 × 4 就弯下第 4 根：左边 3 根是十位，右边 6 根是个位，就是 36！'
  },
  {
    id: 'place-value-magic',
    subject: 'matematica',
    icon: '🧱',
    cat: 'Matematica',
    titleIt: 'I blocchi del 10 e del 100',
    titleZh: '满十进一的魔法砖（h / da / u）',
    bodyIt: '10 unità formano 1 decina (da) e 10 decine formano 1 centinaio (h). Così i numeri grandi diventano costruzioni facili!',
    bodyZh: '10 个一组成 1 个十（da），10 个十组成 1 个百（h），大数就像搭积木一样清晰！'
  },
  {
    id: 'pizza-fractions',
    subject: 'matematica',
    icon: '🍕',
    cat: 'Matematica',
    titleIt: 'Frazioni equivalenti: stessa pizza!',
    titleZh: '等值分数：切法不同，分量一样多！',
    bodyIt: '1/2 di pizza e 2/4 della stessa pizza sono la stessa identica quantità: cambiano solo le fette!',
    bodyZh: '切 2 块拿 1 块（1/2）和切 4 块拿 2 块（2/4），吃到的披萨其实一模一样多！'
  },
  {
    id: 'euro-change',
    subject: 'matematica',
    icon: '💶',
    cat: 'Matematica',
    titleIt: 'Il trucco veloce del resto',
    titleZh: '收银员的“凑整找零”魔法',
    bodyIt: 'Da €3,50 a €5,00: aggiungi prima 50c per arrivare a €4,00, poi +€1 fino a €5,00. Resto: €1,50!',
    bodyZh: '€3.50 找零到 €5.00，先补 50c 凑 €4，再加 €1 凑 €5，立刻算出 €1.50！'
  },
  {
    id: 'ai-what-is',
    subject: 'logica',
    icon: '🤖',
    cat: 'Logica & IA',
    titleIt: 'Come impara un’Intelligenza Artificiale?',
    titleZh: 'AI 小学徒是怎么学习的？',
    bodyIt: 'L’IA non è magia: osserva tanti esempi, cerca schemi e prova a indovinare. Più esempi vari le dai, meno sbaglia!',
    bodyZh: 'AI 不是魔法，而是通过看很多例子去总结规律。例子越丰富多样，它就越聪明！'
  },
  {
    id: 'ai-needs-examples',
    subject: 'logica',
    icon: '🧪',
    cat: 'Logica & IA',
    titleIt: 'Che cos’è il Bias nei dati?',
    titleZh: '为什么只看金色宝石会让 AI 有“偏见”？',
    bodyIt: 'Se mostri solo gemme d’oro come magiche, l’IA penserà che il colore sia la regola. Servono esempi di tutti i colori!',
    bodyZh: '如果只给 AI 看金色正例，它会误以为“金色=魔法”。这就叫数据偏差（Bias）！'
  },
  {
    id: 'mistake-is-superpower',
    subject: 'logica',
    icon: '🌱',
    cat: 'Logica & IA',
    titleIt: 'Sbagliare fa crescere il cervello!',
    titleZh: '每一次想错，都在帮大脑长出新线路',
    bodyIt: 'Quando scopri un errore e riprovi con calma, i neuroni creano collegamenti più forti. Le domande migliori nascono così!',
    bodyZh: '发现错误后冷静再试一次，大脑神经元会变得更强壮，最棒的好奇心往往从“为什么呢”开始。'
  },
  {
    id: 'treasure-map-grid',
    subject: 'logica',
    icon: '🧭',
    cat: 'Logica & IA',
    titleIt: 'Coordinate (X, Y): la mappa dei segreti',
    titleZh: '坐标 (X, Y)：探索家的秘密地图',
    bodyIt: 'Prima cammini lungo X (orizzontale), poi sali lungo Y (verticale). Ogni punto sulla terra ha due numeri!',
    bodyZh: '先横着数 X，再竖着数 Y，地图上的每一朵花和星星都有独一无二的门牌号。'
  },
  {
    id: 'water-cycle-card',
    subject: 'scienze',
    icon: '💧',
    cat: 'Scienze',
    titleIt: 'L’acqua viaggia da milioni di anni!',
    titleZh: '我们喝的水可能见过恐龙！',
    bodyIt: 'Con il ciclo dell’acqua (evaporazione, condensazione, pioggia) la stessa acqua gira senza sosta tra mare, nuvole e fiumi.',
    bodyZh: '水在太阳、海洋、云朵和雨水之间不停循环，地球上的总水量一直保持神奇的平衡。'
  },
  {
    id: 'bee-hexagons',
    subject: 'scienze',
    icon: '🐝',
    cat: 'Scienze',
    titleIt: 'Perché le api scelgono gli esagoni?',
    titleZh: '小蜜蜂为什么最爱六边形？',
    bodyIt: 'L’esagono riempie lo spazio senza buchi sprecati e usa pochissima cera per custodire tanto miele!',
    bodyZh: '用同样多的蜂蜡，六边形能严丝合缝地拼在一起不留缝隙，又能装下最多的蜂蜜！'
  },
  {
    id: 'photosynthesis-card',
    subject: 'scienze',
    icon: '🌿',
    cat: 'Scienze',
    titleIt: 'Le foglie sono cucine solari!',
    titleZh: '树叶是会做饭的“太阳能厨房”',
    bodyIt: 'Grazie alla luce del sole, all’acqua e all’aria, le piante producono zuccheri e rilasciano l’ossigeno che respiriamo.',
    bodyZh: '植物利用阳光、水和空气制造养分，同时释放出我们呼吸所需的氧气，真是神奇！'
  },
  {
    id: 'volcano-italy',
    subject: 'scienze',
    icon: '🌋',
    cat: 'Scienze',
    titleIt: 'Etna, Vesuvio e Stromboli: giganti d’Italia',
    titleZh: '意大利的三大火山邻居',
    bodyIt: 'L’Italia ospita i vulcani attivi più famosi d’Europa. Il magma sotterraneo si chiama lava quando esce all’aria!',
    bodyZh: '地下滚烫的岩浆叫 magma，喷出地面后叫 lava。意大利拥有欧洲最有名的活火山！'
  },
  {
    id: 'color-wheel-card',
    subject: 'arte',
    icon: '🎨',
    cat: 'Arte',
    titleIt: 'Tre colori per creare un arcobaleno',
    titleZh: '红黄蓝三原色的神奇魔法',
    bodyIt: 'Giallo, blu e rosso sono colori primari: mescolandoli nascono verde, arancione e viola!',
    bodyZh: '红、黄、蓝三种颜色调在一起，就能变出橙色、绿色和紫色，画出一个彩虹世界！'
  },
  {
    id: 'mondrian-card',
    subject: 'arte',
    icon: '🟥',
    cat: 'Arte',
    titleIt: 'Mondrian: la musica dei quadrati',
    titleZh: '蒙德里安：用格子画出快乐的节奏',
    bodyIt: 'Piet Mondrian usava solo linee nere dritte e colori primari (rosso, giallo, blu) per creare quadri ordinati come melodie.',
    bodyZh: '蒙德里安用笔直的黑线和红黄蓝纯色块，拼出了像爵士乐一样轻快的几何画作！'
  },
  {
    id: 'leonardo-symmetry',
    subject: 'arte',
    icon: '🦋',
    cat: 'Arte',
    titleIt: 'Leonardo e la simmetria della natura',
    titleZh: '达芬奇和自然界的对称秘密',
    bodyIt: 'Dalle farfalle alle foglie, Leonardo disegnava la natura con occhi curiosi scoprendo che l’arte e la scienza sono sorelle!',
    bodyZh: '从蝴蝶翅膀到树叶脉络，达芬奇用好奇的眼睛发现：艺术和科学其实是一对好姐妹！'
  }
];
