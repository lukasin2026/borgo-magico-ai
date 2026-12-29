/**
 * Season 1 — Grade 3 Core (48 lessons: Matematica 14, Logica 12, Scienze 11, Arte 11)
 * Strict rule: ZERO coding blocks, ZERO mathematical division in Grade 3!
 */

export const SEASON_1_G3_UNITS = [
  {
    unitId: 'u1_math_num',
    subject: 'matematica',
    grade: 3,
    titleIt: 'Unità 1 · Numeri e Tabelline',
    titleZh: '单元 1 · 数感与乘法魔法阵'
  },
  {
    unitId: 'u2_math_life',
    subject: 'matematica',
    grade: 3,
    titleIt: 'Unità 2 · Frazioni, Euro e Spazio',
    titleZh: '单元 2 · 分数披萨、欧元时钟与几何'
  },
  {
    unitId: 'u3_logic_det',
    subject: 'logica',
    grade: 3,
    titleIt: 'Unità 3 · Detective dei Pattern',
    titleZh: '单元 3 · 规律与逻辑小侦探'
  },
  {
    unitId: 'u4_logic_ai',
    subject: 'logica',
    grade: 3,
    titleIt: 'Unità 4 · Enigmi e Allena l’IA',
    titleZh: '单元 4 · 思维谜题与训练 AI 小大脑'
  },
  {
    unitId: 'u5_sci_mat',
    subject: 'scienze',
    grade: 3,
    titleIt: 'Unità 5 · Acqua, Piante e Vita',
    titleZh: '单元 5 · 水循环、植物与自然生命'
  },
  {
    unitId: 'u6_sci_lab',
    subject: 'scienze',
    grade: 3,
    titleIt: 'Unità 6 · Forze, Luce e Vulcani',
    titleZh: '单元 6 · 磁铁光影、天气与意大利火山'
  },
  {
    unitId: 'u7_arte_col',
    subject: 'arte',
    grade: 3,
    titleIt: 'Unità 7 · Colori e Simmetrie',
    titleZh: '单元 7 · 调色实验室与镜像对称'
  },
  {
    unitId: 'u8_arte_mas',
    subject: 'arte',
    grade: 3,
    titleIt: 'Unità 8 · Mosaici e Grandi Maestri',
    titleZh: '单元 8 · 马赛克拼贴与名画美学'
  }
];

export const SEASON_1_G3_LESSONS = [
  // ================= MATEMATICA (14 lessons: Units 1–2) =================
  {
    lessonId: 'm3_01', seasonNumber: 1, unitId: 'u1_math_num', subject: 'matematica', grade: 3,
    subSkill: 'calcolo_mentale', icon: '🥕',
    titleIt: 'Il potere del 10', titleZh: '凑十法魔法箱',
    step1: {
      widget: 'ten_frame', prefilled: 6, targetTotal: 10, itemIcon: '🥕',
      promptIt: 'Nel cestino ci sono già 6 carote. Aggiungi carote fino a completare la decina (10)!',
      promptZh: '篮子里已有 6 根胡萝卜，再点几格凑满 10 根（一十）呢？',
      hintIt: 'Conta le caselle vuote: 6 + ? = 10.',
      hintZh: '数一数还剩几个空格：6 + ? = 10。',
      explainIt: 'Brava! 6 + 4 = 10: gli amici del 10 rendono ogni calcolo velocissimo!',
      explainZh: '太棒啦！6 和 4 是凑十好朋友！'
    },
    step2: {
      widget: 'keypad', target: 14, displayPrompt: '8 + 6 = ?',
      promptIt: 'Usa gli amici del 10 per calcolare a mente: 8 + 6 = ?',
      promptZh: '用凑十法心算：8 + 6 等于多少？',
      hintIt: 'Fai prima 8 + 2 = 10, poi aggiungi il 4 che resta!',
      hintZh: '先 8 + 2 = 10，再加上剩下的 4 就是 14！',
      explainIt: 'Esatto! 8 + 2 + 4 = 14!',
      explainZh: '完全正确！先凑整十，再加零头！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un cestino con 10 oggetti magici divisi in due colori diversi (es. 7 + 3 o 5 + 5)!', promptZh: '画一个装满 10 样魔法物品的篮子，用两种颜色分一分（比如 7+3 或 5+5）！' }
  },
  {
    lessonId: 'm3_02', seasonNumber: 1, unitId: 'u1_math_num', subject: 'matematica', grade: 3,
    subSkill: 'valore_posizionale', icon: '🧱',
    titleIt: 'Centinaia, Decine, Unità', titleZh: '百、十、个位魔法砖',
    step1: {
      widget: 'place_value', target: 245,
      promptIt: 'Componi il numero 245 usando i blocchi h (100), da (10) e u (1)!',
      promptZh: '用百位板（h）、十位柱（da）和个位糖（u）拼出 245！',
      hintIt: '2 centinaia (h), 4 decine (da) e 5 unità (u).',
      hintZh: '百位点 2，十位点 4，个位点 5。',
      explainIt: 'Perfetto! 200 + 40 + 5 = 245!',
      explainZh: '拼得太准啦！2 个百 + 4 个十 + 5 个一 = 245！'
    },
    step2: {
      widget: 'choice_cards', answer: '307',
      options: [
        { id: '370', labelIt: '370', labelZh: '370' },
        { id: '307', labelIt: '307', labelZh: '307' },
        { id: '37', labelIt: '37', labelZh: '37' }
      ],
      promptIt: 'Quale numero corrisponde a 3 h, 0 da e 7 u?',
      promptZh: '3 个百、0 个十和 7 个一组成的数是？',
      hintIt: 'Ricorda lo zero segnaposto nelle decine (da)!',
      hintZh: '十位是 0 也要占位哦！',
      explainIt: 'Sì! Lo 0 nelle decine tiene il posto giusto: 307.',
      explainZh: '没错！0 稳稳占住十位，答案是 307。'
    },
    studio: { mode: 'free', promptIt: 'Inventa una casa dei numeri: disegna un numero a 3 cifre come mattoncini h, da e u!', promptZh: '画一座“三位数魔法屋”，画出它的百、十、个位魔法砖！' }
  },
  {
    lessonId: 'm3_03', seasonNumber: 1, unitId: 'u1_math_num', subject: 'matematica', grade: 3,
    subSkill: 'tabelline_array', icon: '🍪',
    titleIt: 'Schieramenti 3 × 4', titleZh: '饼干点阵 3 × 4',
    step1: {
      widget: 'array_builder', rows: 3, perRow: 4, icon: '🍪',
      promptIt: 'Prepara una teglia con 3 righe da 4 biscotti ciascuna (3 × 4).',
      promptZh: '用按钮把烤盘摆成 3 排、每排 4 块饼干（3 × 4）！',
      hintIt: 'Imposta Righe = 3 e Per riga = 4.',
      hintZh: '把排数调到 3，每排调到 4。',
      explainIt: '3 × 4 = 12 biscotti dorati in perfetta fila!',
      explainZh: '整齐的 3 × 4 点阵，一共 12 块饼干！'
    },
    step2: {
      widget: 'keypad', target: 20, displayPrompt: '4 × 5 = ?',
      promptIt: 'Se ci sono 4 teglie da 5 biscotti, quanti biscotti in tutto?',
      promptZh: '如果 4 个烤盘，每盘放 5 块，一共有几块？',
      hintIt: 'Conta per 5: 5, 10, 15, 20!',
      hintZh: '5 个 5 个数：5、10、15、20！',
      explainIt: 'Fantastico! 4 × 5 = 20.',
      explainZh: '太棒了！4 × 5 = 20！'
    },
    studio: { mode: 'free', promptIt: 'Disegna il tuo vassoio preferito (es. 2 × 6 o 4 × 4) con fragole o stelline!', promptZh: '画出你最喜欢的整齐点阵（比如 2×6 或 4×4）！' }
  },
  {
    lessonId: 'm3_04', seasonNumber: 1, unitId: 'u1_math_num', subject: 'matematica', grade: 3,
    subSkill: 'tabelline_6_9', icon: '🥐',
    titleIt: 'Sfida del 6 e del 7', titleZh: '6 与 7 的乘法阵',
    step1: {
      widget: 'array_builder', rows: 6, perRow: 4, icon: '🥐',
      promptIt: 'Disponi 6 file da 4 cornetti per la colazione (6 × 4).',
      promptZh: '摆出 6 排、每排 4 个羊角面包（6 × 4）！',
      hintIt: 'Imposta 6 righe × 4 per riga.',
      hintZh: '调到 6 排 × 每排 4 个。',
      explainIt: '6 × 4 = 24! Anche 3 × 4 + 3 × 4 = 12 + 12 = 24.',
      explainZh: '6 × 4 = 24！可以拆成 3×4 + 3×4 更快算出来！'
    },
    step2: {
      widget: 'choice_cards', answer: '42',
      options: [
        { id: '36', labelIt: '36', labelZh: '36' },
        { id: '42', labelIt: '42', labelZh: '42' },
        { id: '49', labelIt: '49', labelZh: '49' }
      ],
      promptIt: 'Quanto fa 6 × 7?',
      promptZh: '6 × 7 等于多少呢？',
      hintIt: 'Parti da 6 × 6 = 36 e aggiungi un altro 6!',
      hintZh: '先记住 6 × 6 = 36，再加一个 6！',
      explainIt: 'Esatto! 36 + 6 = 42!',
      explainZh: '答对了！6 × 7 = 42！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un trucco segreto per ricordare 6 × 7 = 42 o 7 × 7 = 49!', promptZh: '用图画记下 6×7=42 的小口诀或小故事！' }
  },
  {
    lessonId: 'm3_05', seasonNumber: 1, unitId: 'u1_math_num', subject: 'matematica', grade: 3,
    subSkill: 'tabelline_6_9', icon: '🖐️',
    titleIt: 'Il segreto del 9', titleZh: '9 的乘法十指魔法',
    step1: {
      widget: 'choice_cards', answer: '36',
      options: [
        { id: '27', labelIt: '27', labelZh: '27' },
        { id: '36', labelIt: '36', labelZh: '36' },
        { id: '45', labelIt: '45', labelZh: '45' }
      ],
      promptIt: 'Con le dita: abbassa il 4° dito per 9 × 4. Quanto fa?',
      promptZh: '伸出 10 根手指，弯下第 4 根！9 × 4 是多少？',
      hintIt: '3 dita a sinistra (30) + 6 a destra (6).',
      hintZh: '左边 3 根是十位，右边 6 根是个位！',
      explainIt: 'Brava! 3 + 6 = 9 e il risultato è 36!',
      explainZh: '真聪明！9 × 4 = 36，而且 3 + 6 = 9！'
    },
    step2: {
      widget: 'keypad', target: 72, displayPrompt: '9 × 8 = ?',
      promptIt: 'Calcola 9 × 8 (puoi anche fare 80 − 8)!',
      promptZh: '算一算 9 × 8（也可以先想 10 × 8 再减 8）！',
      hintIt: '8 × 10 = 80, poi togli 8.',
      hintZh: '80 − 8 = 72 哦！',
      explainIt: '72! Le cifre 7 + 2 fanno ancora 9!',
      explainZh: '72！十位和个位加起来又是 9！'
    },
    studio: { mode: 'free', promptIt: 'Disegna le tue due mani aperte e mostra il trucco del 9 × 5 = 45!', promptZh: '画出双手，标出弯下第 5 根手指算 9×5=45 的秘密！' }
  },
  {
    lessonId: 'm3_06', seasonNumber: 1, unitId: 'u1_math_num', subject: 'matematica', grade: 3,
    subSkill: 'addizione_cambio', icon: '➕',
    titleIt: 'Addizioni con il cambio', titleZh: '进位加法小火车',
    step1: {
      widget: 'keypad', target: 43, displayPrompt: '28 + 15 = ?',
      promptIt: 'Nel baule ci sono 28 conchiglie e ne trovi 15. Quante in tutto?',
      promptZh: '宝箱里有 28 枚贝壳，又捡到 15 枚，一共几枚？',
      hintIt: '28 + 10 = 38, poi 38 + 5 = 43!',
      hintZh: '28 先加 10 变 38，再加 5！',
      explainIt: 'Ottimo! 8 + 5 = 13: scrivi 3 e riporti 1 decina → 43.',
      explainZh: '算得很稳！个位满十向十位进 1，一共 43 枚。'
    },
    step2: {
      widget: 'keypad', target: 312, displayPrompt: '165 + 147 = ?',
      promptIt: 'Somma i due vasi di biglie: 165 + 147 = ?',
      promptZh: '两罐弹珠合起来：165 + 147 等于多少？',
      hintIt: '5+7=12 (riporto 1), 6+4+1=11 (riporto 1), 1+1+1=3.',
      hintZh: '个位 5+7=12 进 1，十位 6+4+1=11 进 1，百位 3。',
      explainIt: 'Fantastica! 165 + 147 = 312!',
      explainZh: '超级厉害！连续进位也难不倒你：312！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un treno con due vagoni che sommano insieme 100!', promptZh: '画一列两节车厢的火车，两节数字加起来正好是 100！' }
  },
  {
    lessonId: 'm3_07', seasonNumber: 1, unitId: 'u1_math_num', subject: 'matematica', grade: 3,
    subSkill: 'sottrazione_cambio', icon: '➖',
    titleIt: 'Sottrazioni con il prestito', titleZh: '退位减法大挑战',
    step1: {
      widget: 'keypad', target: 25, displayPrompt: '52 − 27 = ?',
      promptIt: 'Hai 52 figurine e ne regali 27. Quante ne restano?',
      promptZh: '有 52 张贴纸，送给朋友 27 张，还剩几张？',
      hintIt: '52 − 20 = 32, poi 32 − 7 = 25!',
      hintZh: '先 52 − 20 = 32，再减 7。',
      explainIt: 'Bravissima! 25 figurine rimaste!',
      explainZh: '太棒啦！还剩 25 张贴纸！'
    },
    step2: {
      widget: 'choice_cards', answer: '165',
      options: [
        { id: '155', labelIt: '155', labelZh: '155' },
        { id: '165', labelIt: '165', labelZh: '165' },
        { id: '175', labelIt: '175', labelZh: '175' }
      ],
      promptIt: 'Calcola 300 − 135 contando in avanti da 135!',
      promptZh: '用凑整法算 300 − 135：从 135 往 300 数！',
      hintIt: '135 + 65 = 200, poi + 100 = 300 → 165!',
      hintZh: '135 加 65 到 200，再加 100 到 300！',
      explainIt: 'Contare in avanti rende facilissimi gli zeri: 165!',
      explainZh: '从后往前凑整，遇到整百减法超轻松！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un salto sulla linea dei numeri da 135 fino a 300!', promptZh: '画出从 135 跳到 300 的数轴彩虹弧线！' }
  },
  // Unit 2 — Frazioni, Euro e Spazio
  {
    lessonId: 'm3_08', seasonNumber: 1, unitId: 'u2_math_life', subject: 'matematica', grade: 3,
    subSkill: 'frazioni_unita', icon: '🍕',
    titleIt: 'Fette di pizza: 1/4', titleZh: '星星披萨的四分之一',
    step1: {
      widget: 'pizza_fraction', targetNum: 1, targetDen: 4, allowEquiv: false,
      promptIt: 'Taglia la pizza in 4 fette uguali e scegli 1/4 (un quarto).',
      promptZh: '把披萨平均切成 4 份，再点选 1/4（四分之一）！',
      hintIt: 'Scegli 4 fette e tocca 1 solo spicchio.',
      hintZh: '先选 4 份，再点亮 1 块披萨。',
      explainIt: '1/4 significa 1 parte su 4 parti uguali!',
      explainZh: '1/4 就是平均 4 份中的 1 份！'
    },
    step2: {
      widget: 'pizza_fraction', targetNum: 3, targetDen: 5, allowEquiv: false,
      promptIt: 'Ora servi 3/5 della crostata ai mirtilli!',
      promptZh: '再准备 3/5 个蓝莓派（切 5 份拿 3 份）！',
      hintIt: 'Denominatore = 5 fette, Numeratore = 3 spicchi.',
      hintZh: '分母选 5 份，分子点 3 块。',
      explainIt: 'Perfetto! 3 è il numeratore e 5 il denominatore!',
      explainZh: '真棒！分母是总份数 5，分子是选出的 3！'
    },
    studio: { mode: 'free', promptIt: 'Disegna una torta tonda e dividila in 4 o 8 fette uguali con gusti diversi!', promptZh: '画一个你最想吃的圆蛋糕，分成同样大的 4 份或 8 份！' }
  },
  {
    lessonId: 'm3_09', seasonNumber: 1, unitId: 'u2_math_life', subject: 'matematica', grade: 3,
    subSkill: 'frazioni_equivalenti', icon: '🥧',
    titleIt: 'Frazioni equivalenti', titleZh: '等值分数：一样的半张披萨',
    step1: {
      widget: 'pizza_fraction', targetNum: 2, targetDen: 4, allowEquiv: true, forbidDen: 2,
      promptIt: 'Servi mezza pizza (1/2) SENZA tagliare in 2 fette! Usa 4, 6 o 8 fette.',
      promptZh: '挑战：不能切 2 份！请切 4、6 或 8 份，依然正好选出“一半披萨”！',
      hintIt: 'Prova 4 fette e prendine 2 (2/4), oppure 6 fette e prendine 3 (3/6)!',
      hintZh: '试试切 4 份拿 2 块（2/4），或者切 6 份拿 3 块（3/6）！',
      explainIt: 'Magia matematica! 1/2 = 2/4 = 3/6 = 4/8!',
      explainZh: '太神奇啦！1/2 = 2/4 = 3/6，份数变了大小没变！'
    },
    step2: {
      widget: 'choice_cards', answer: '4/8',
      options: [
        { id: '3/8', labelIt: '3/8', labelZh: '3/8' },
        { id: '4/8', labelIt: '4/8', labelZh: '4/8' },
        { id: '5/8', labelIt: '5/8', labelZh: '5/8' }
      ],
      promptIt: 'Quale frazione è uguale a 1/2?',
      promptZh: '哪一个分数和 1/2 一样大？',
      hintIt: 'Quale numero è esattamente la metà di 8?',
      hintZh: '8 的一半是多少呢？',
      explainIt: 'Sì! 4/8 è esattamente metà pizza!',
      explainZh: '答对了！4/8 正好是一半！'
    },
    studio: { mode: 'free', promptIt: 'Disegna due pizze uguali: una mostra 1/2 e l’altra mostra 2/4!', promptZh: '画两张同样大的披萨，一张涂 1/2，一张涂 2/4！' }
  },
  {
    lessonId: 'm3_10', seasonNumber: 1, unitId: 'u2_math_life', subject: 'matematica', grade: 3,
    subSkill: 'euro_resto', icon: '💶',
    titleIt: 'Bottega dell’Euro', titleZh: '欧元收银小达人',
    step1: {
      widget: 'euro_tray', priceCents: 350, paidCents: 500, targetCents: 150,
      promptIt: 'La focaccia costa €3,50 e il cliente paga €5,00. Prepara il resto!',
      promptZh: '面包 €3.50，客人付了 €5.00。请摆出正确的找零！',
      hintIt: 'Da €3,50 a €4,00 = 50c; poi +€1 fino a €5,00!',
      hintZh: '先加 50c 凑成 €4，再加 €1 凑成 €5！',
      explainIt: 'Resto esatto: €1,50! Sei una cassiera super!',
      explainZh: '找零 €1.50 完全正确！'
    },
    step2: {
      widget: 'euro_tray', priceCents: 220, paidCents: 500, targetCents: 280,
      promptIt: 'Un gelato costa €2,20 e paghi €5,00. Prepara il resto di €2,80!',
      promptZh: '冰淇淋 €2.20，付 €5.00，找零 €2.80 该放哪些硬币？',
      hintIt: 'Usa €2 + 50c + 20c + 10c!',
      hintZh: '试试 €2 + 50c + 20c + 10c！',
      explainIt: 'Perfetto! €2,20 + €2,80 = €5,00!',
      explainZh: '真厉害！€2.20 + €2.80 正好等于 €5.00！'
    },
    studio: { mode: 'free', promptIt: 'Disegna la vetrina del tuo negozio con 3 oggetti e il prezzo in Euro!', promptZh: '画一个你的魔法小店橱窗，给 3 样东西标上欧元价格！' }
  },
  {
    lessonId: 'm3_11', seasonNumber: 1, unitId: 'u2_math_life', subject: 'matematica', grade: 3,
    subSkill: 'orologio_misure', icon: '🕒',
    titleIt: 'Il tempo sull’orologio', titleZh: '拨动魔法时钟',
    step1: {
      widget: 'clock_dial', startHour: 9, startMin: 0, targetAddMin: 45,
      promptIt: 'Il forno si accende alle 09:00 e cuoce per 45 minuti. Porta l’orologio alle 09:45!',
      promptZh: '烤箱 09:00 启动，烤 45 分钟，把指针拨到 09:45！',
      hintIt: 'Tocca +30 min e +15 min!',
      hintZh: '点一下 +30 分钟，再点一下 +15 分钟！',
      explainIt: 'Ding! Sono esattamente le 09:45!',
      explainZh: '叮咚！时间正好是 09:45！'
    },
    step2: {
      widget: 'clock_dial', startHour: 10, startMin: 15, targetAddMin: 75,
      promptIt: 'Il laboratorio inizia alle 10:15 e dura 1 ora e 15 minuti. Che ora sarà?',
      promptZh: '实验课 10:15 开始，上 1 小时 15 分钟后是几点？',
      hintIt: '+60 min (11:15) e poi +15 min (11:30)!',
      hintZh: '先加 1 小时到 11:15，再加 15 分钟！',
      explainIt: 'Esatto! Alle 11:30 il laboratorio finisce!',
      explainZh: '太准了！11:30 准时下课！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un orologio che segna la tua ora preferita della giornata!', promptZh: '画一个时钟，指向你一天里最喜欢的时刻！' }
  },
  {
    lessonId: 'm3_12', seasonNumber: 1, unitId: 'u2_math_life', subject: 'matematica', grade: 3,
    subSkill: 'coordinate_griglia', icon: '🗺️',
    titleIt: 'Coordinate (X, Y)', titleZh: '坐标藏宝图',
    step1: {
      widget: 'grid_tap', targets: ['3,2'], mode: 'flower',
      promptIt: 'Pianta un fiore alle coordinate (X: 4, Y: 3)! Prima conta X (orizzontale), poi Y (verticale).',
      promptZh: '在坐标 (X: 4, Y: 3) 种一朵花！先横着数 X，再竖着往上数 Y！',
      hintIt: '4ª colonna da sinistra, 3ª riga dal basso.',
      hintZh: '从左往右第 4 列，从下往上第 3 行。',
      explainIt: 'Perfetto! Hai trovato il punto esatto (4, 3)!',
      explainZh: '坐标定位满分！花朵盛开啦！'
    },
    step2: {
      widget: 'grid_tap', targets: ['1,4', '4,1'], mode: 'flower',
      promptIt: 'Pianta DUE stelle in (X: 2, Y: 5) e (X: 5, Y: 2)!',
      promptZh: '在 (X: 2, Y: 5) 和 (X: 5, Y: 2) 各点亮一颗花！',
      hintIt: 'Ricorda: invertire X e Y cambia il posto!',
      hintZh: '注意哦，(2,5) 和 (5,2) 位置不一样！',
      explainIt: 'Ottimo occhio! Sai leggere ogni mappa!',
      explainZh: '看地图超厉害，一点也没弄混！'
    },
    studio: { mode: 'free', promptIt: 'Disegna una piccola mappa del tesoro con un percorso e la X finale!', promptZh: '画一张属于你的藏宝图，标出宝藏 X！' }
  },
  {
    lessonId: 'm3_13', seasonNumber: 1, unitId: 'u2_math_life', subject: 'matematica', grade: 3,
    subSkill: 'perimetro_poligoni', icon: '📏',
    titleIt: 'Il perimetro del giardino', titleZh: '花坛周长围一圈',
    step1: {
      widget: 'choice_cards', answer: '12',
      options: [
        { id: '9', labelIt: '9 metri', labelZh: '9 米' },
        { id: '12', labelIt: '12 metri', labelZh: '12 米' },
        { id: '6', labelIt: '6 metri', labelZh: '6 米' }
      ],
      promptIt: 'Un’aiuola quadrata ha ogni lato di 3 metri. Quanto è lungo il recinto (perimetro)?',
      promptZh: '正方形花坛每条边长 3 米，围一圈栅栏要多少米（周长）？',
      hintIt: 'Un quadrato ha 4 lati uguali: 3 + 3 + 3 + 3!',
      hintZh: '正方形有 4 条一样长的边：3 × 4！',
      explainIt: '3 × 4 = 12 metri di recinto!',
      explainZh: '周长正好是 12 米！'
    },
    step2: {
      widget: 'keypad', target: 18, displayPrompt: 'P = 6 + 3 + 6 + 3',
      promptIt: 'Un rettangolo è lungo 6 m e largo 3 m. Qual è il suo perimetro?',
      promptZh: '长方形长 6 米、宽 3 米，它的周长是多少米？',
      hintIt: 'Somma tutti e 4 i lati: 6 + 3 + 6 + 3.',
      hintZh: '把 4 条边全加起来：6 + 3 + 6 + 3。',
      explainIt: 'Esatto! Il perimetro è il contorno: 18 metri!',
      explainZh: '太准了！周长是绕图形一圈的长度：18 米！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un poligono colorato e scrivi la lunghezza di ogni lato!', promptZh: '画一个你喜欢的图形，给每条边标上长度！' }
  },
  {
    lessonId: 'm3_14', seasonNumber: 1, unitId: 'u2_math_life', subject: 'matematica', grade: 3,
    subSkill: 'problemi_2_passi', icon: '📚',
    titleIt: 'Problemi a 2 passi', titleZh: '两步应用题小能手',
    step1: {
      widget: 'choice_cards', answer: '19',
      options: [
        { id: '15', labelIt: '15 matite', labelZh: '15 支' },
        { id: '19', labelIt: '19 matite', labelZh: '19 支' },
        { id: '24', labelIt: '24 matite', labelZh: '24 支' }
      ],
      promptIt: 'Ci sono 4 astucci con 6 matite ciascuno. Se ne presti 5, quante matite ti restano?',
      promptZh: '有 4 个笔袋，每袋 6 支铅笔。借给同学 5 支后，还剩几支？',
      hintIt: 'Passo 1: 4 × 6 = 24. Passo 2: 24 − 5 = ?',
      hintZh: '第一步 4 × 6 = 24，第二步 24 − 5！',
      explainIt: 'Bravissima! 24 − 5 = 19 matite!',
      explainZh: '两步推理清清楚楚：19 支！'
    },
    step2: {
      widget: 'choice_cards', answer: '23',
      options: [
        { id: '23', labelIt: '23 biscotti', labelZh: '23 块' },
        { id: '35', labelIt: '35 biscotti', labelZh: '35 块' },
        { id: '28', labelIt: '28 biscotti', labelZh: '28 块' }
      ],
      promptIt: 'Attenta ai dati intrusi! Hai 3 scatole da 6 biscotti e ne compri altri 5. (Ti servono 12 tovaglioli?) Quanti biscotti in tutto?',
      promptZh: '小心干扰信息！有 3 盒每盒 6 块饼干，又买了 5 块。（桌上 12 张餐巾纸有用吗？）一共几块饼干？',
      hintIt: 'Ignora i 12 tovaglioli! Calcola 3 × 6 + 5.',
      hintZh: '忽略餐巾纸！只算 3 × 6 + 5。',
      explainIt: 'Ottima detective! 18 + 5 = 23 biscotti!',
      explainZh: '火眼金睛排除干扰项！一共 23 块！'
    },
    studio: { mode: 'free', promptIt: 'Inventa una mini storia matematica con 2 numeri utili e 1 numero “intruso”!', promptZh: '用画画编一道小应用题，故意藏进 1 个干扰数字！' }
  },

  // ================= LOGICA & IA (12 lessons: Units 3–4, NO coding!) =================
  {
    lessonId: 'l3_01', seasonNumber: 1, unitId: 'u3_logic_det', subject: 'logica', grade: 3,
    subSkill: 'sequenze_visive', icon: '🔷',
    titleIt: 'Il ritmo delle forme', titleZh: '图形规律节奏',
    step1: {
      widget: 'choice_cards', answer: 'star',
      options: [
        { id: 'circle', labelIt: '🔵 Cerchio', labelZh: '🔵 圆形' },
        { id: 'triangle', labelIt: '🔺 Triangolo', labelZh: '🔺 三角形' },
        { id: 'star', labelIt: '⭐ Stella', labelZh: '⭐ 星星' }
      ],
      promptIt: 'Osserva il ritmo: 🔵 🔺 ⭐ 🔵 🔺 ⭐ 🔵 🔺 ?',
      promptZh: '找规律，下一个图形是什么？🔵 🔺 ⭐ 🔵 🔺 ⭐ 🔵 🔺 ?',
      hintIt: 'Il gruppo si ripete ogni 3 simboli!',
      hintZh: '每 3 个图形是一组循环哦！',
      explainIt: 'Sì! Dopo cerchio e triangolo arriva sempre la stella ⭐!',
      explainZh: '一眼就看穿了每 3 个一组的规律！'
    },
    step2: {
      widget: 'choice_cards', answer: '2',
      options: [
        { id: '1', labelIt: '🟡 1 punto', labelZh: '🟡 1 个点' },
        { id: '2', labelIt: '🟡🟡 2 punti', labelZh: '🟡🟡 2 个点' },
        { id: '4', labelIt: '🟡🟡🟡🟡 4 punti', labelZh: '🟡🟡🟡🟡 4 个点' }
      ],
      promptIt: 'Guarda come cresce: 1 punto, 3 punti, 5 punti… oppure scende: 8, 6, 4, ?',
      promptZh: '看递减规律：8, 6, 4, 下一个应该是几个点？',
      hintIt: 'Ogni volta togli 2 punti.',
      hintZh: '每次都在减少 2 个点哦！',
      explainIt: 'Perfetto! 4 − 2 = 2!',
      explainZh: '太聪明啦！规律是每次 −2！'
    },
    studio: { mode: 'free', promptIt: 'Disegna una collana di perline con un ritmo segreto A–B–B!', promptZh: '画一串按 A–B–B 规律排列的彩珠项链！' }
  },
  {
    lessonId: 'l3_02', seasonNumber: 1, unitId: 'u3_logic_det', subject: 'logica', grade: 3,
    subSkill: 'sequenze_numeriche', icon: '🔢',
    titleIt: 'Ponte delle sequenze', titleZh: '数列跳跳桥',
    step1: {
      widget: 'keypad', target: 35, displayPrompt: '5, 11, 17, 23, 29, ?',
      promptIt: 'Scopri la regola e trova il numero mancante: 5, 11, 17, 23, 29, ?',
      promptZh: '找出规律并输入下一个数字：5, 11, 17, 23, 29, ?',
      hintIt: 'Da 5 a 11 aggiungi 6. Prova 29 + 6!',
      hintZh: '相邻两个数都相差 +6，算 29 + 6！',
      explainIt: 'Regola +6! 29 + 6 = 35!',
      explainZh: '抓到规律 +6！答案是 35！'
    },
    step2: {
      widget: 'choice_cards', answer: '48',
      options: [
        { id: '36', labelIt: '36', labelZh: '36' },
        { id: '48', labelIt: '48', labelZh: '48' },
        { id: '30', labelIt: '30', labelZh: '30' }
      ],
      promptIt: 'Questa fila raddoppia sempre! 3, 6, 12, 24, ?',
      promptZh: '这一列每次都“翻倍”！3, 6, 12, 24, ?',
      hintIt: '24 × 2 = 24 + 24!',
      hintZh: '算 24 + 24 就可以啦！',
      explainIt: 'Incredibile! ×2 fa crescere i numeri velocissimi: 48!',
      explainZh: '翻倍增长太酷了：24 × 2 = 48！'
    },
    studio: { mode: 'free', promptIt: 'Inventa una scala di 5 numeri segreti e nascondi l’ultimo!', promptZh: '画一排 5 块数字石头，藏起最后一块考考爸爸妈妈！' }
  },
  {
    lessonId: 'l3_03', seasonNumber: 1, unitId: 'u3_logic_det', subject: 'logica', grade: 3,
    subSkill: 'classificazione', icon: '⭕',
    titleIt: 'Insiemi e etichette', titleZh: '分类侦探与集合圈',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: '🍎 Mela', right: 'Frutto rosso' },
        { left: '🥕 Carota', right: 'Verdura arancione' },
        { left: '🍌 Banana', right: 'Frutto giallo' },
        { left: '🥦 Broccolo', right: 'Verdura verde' }
      ],
      promptIt: 'Abbina ogni cibo alla sua categoria giusta!',
      promptZh: '把每种食物连线到正确的分类标签！',
      hintIt: 'Osserva tipo di cibo e colore.',
      hintZh: '同时看“水果/蔬菜”和颜色哦！',
      explainIt: 'Ottima classificazione con doppia proprietà!',
      explainZh: '双特征分类满分！'
    },
    step2: {
      widget: 'choice_cards', answer: '6',
      options: [
        { id: '3', labelIt: '3', labelZh: '3' },
        { id: '6', labelIt: '6', labelZh: '6' },
        { id: '7', labelIt: '7', labelZh: '7' }
      ],
      promptIt: 'Quale numero è sia PARI che multiplo di 3?',
      promptZh: '哪一个数既属于“偶数圈”，又属于“3 的倍数圈”？',
      hintIt: 'Deve stare in entrambi i cerchi di Venn!',
      hintZh: '它要同时满足两个条件！',
      explainIt: 'Sì! Il 6 sta al centro dei due cerchi!',
      explainZh: '6 正好住在两个韦恩图圆圈的交集里！'
    },
    studio: { mode: 'free', promptIt: 'Disegna 2 cerchi che si incrociano e metti animali che nuotano, volano o fanno entrambi!', promptZh: '画两个交叉的圆圈，左边放会游的动物，右边放会飞的，中间放两个都会的！' }
  },
  {
    lessonId: 'l3_04', seasonNumber: 1, unitId: 'u3_logic_det', subject: 'logica', grade: 3,
    subSkill: 'intruso_logico', icon: '🔍',
    titleIt: 'Trova l’intruso!', titleZh: '谁是悄悄混进来的“外星人”？',
    step1: {
      widget: 'choice_cards', answer: 'circle',
      options: [
        { id: 'tri', labelIt: '△ Triangolo', labelZh: '△ 三角形' },
        { id: 'sq', labelIt: '□ Quadrato', labelZh: '□ 正方形' },
        { id: 'circle', labelIt: '○ Cerchio', labelZh: '○ 圆形' },
        { id: 'pent', labelIt: '⬠ Pentagono', labelZh: '⬠ 五边形' }
      ],
      promptIt: 'Quale figura è l’intruso tra queste quattro?',
      promptZh: '这四个图形里，谁是不一样的“闯入者”？',
      hintIt: 'Conta gli angoli e i lati dritti!',
      hintZh: '数一数谁没有直直的边和角？',
      explainIt: 'Il cerchio è l’unico senza lati dritti né vertici!',
      explainZh: '只有圆形没有直边和顶点！'
    },
    step2: {
      widget: 'choice_cards', answer: '15',
      options: [
        { id: '12', labelIt: '12', labelZh: '12' },
        { id: '15', labelIt: '15', labelZh: '15' },
        { id: '18', labelIt: '18', labelZh: '18' },
        { id: '24', labelIt: '24', labelZh: '24' }
      ],
      promptIt: 'Quale numero NON appartiene al gruppo?',
      promptZh: '下面哪一个数字和大家不是一伙的？',
      hintIt: 'Guarda se sono numeri pari o dispari.',
      hintZh: '看看它们的单双数规律！',
      explainIt: '15 è l’unico numero dispari!',
      explainZh: '只有 15 是奇数（单数）！'
    },
    studio: { mode: 'free', promptIt: 'Disegna 4 oggetti dove 3 sono amici e 1 è l’intruso segreto!', promptZh: '画 4 样东西，其中 3 样是一伙的，藏 1 个不同类！' }
  },
  {
    lessonId: 'l3_05', seasonNumber: 1, unitId: 'u3_logic_det', subject: 'logica', grade: 3,
    subSkill: 'codice_segreto', icon: '🔐',
    titleIt: 'Il codice segreto', titleZh: '符号密码破译',
    step1: {
      widget: 'keypad', target: 11, displayPrompt: '🍎+🍎=10, 🍎+🍌=?',
      promptIt: 'Se 🍎 + 🍎 = 10 e 🍌 = 6, quanto vale 🍎 + 🍌?',
      promptZh: '如果 🍎 + 🍎 = 10，并且 🍌 = 6，那么 🍎 + 🍌 等于多少？',
      hintIt: 'Due mele uguali fanno 10 → 🍎 vale 5!',
      hintZh: '两个一样的苹果是 10，说明 1 个苹果是 5！',
      explainIt: 'Ottimo! 5 + 6 = 11!',
      explainZh: '密码破译成功：5 + 6 = 11！'
    },
    step2: {
      widget: 'choice_cards', answer: '7',
      options: [
        { id: '5', labelIt: '⭐ = 5', labelZh: '⭐ = 5' },
        { id: '7', labelIt: '⭐ = 7', labelZh: '⭐ = 7' },
        { id: '9', labelIt: '⭐ = 9', labelZh: '⭐ = 9' }
      ],
      promptIt: 'Indizio: ⭐ + 3 = 10. Quanto vale ⭐?',
      promptZh: '线索：⭐ + 3 = 10。星星 ⭐ 代表几？',
      hintIt: 'Quale numero sommato a 3 dà 10?',
      hintZh: '谁和 3 是凑十好朋友？',
      explainIt: 'Sì! ⭐ = 7! È già pensiero algebrico!',
      explainZh: '你已经在用小代数的思维推理啦！'
    },
    studio: { mode: 'free', promptIt: 'Inventa un codice segreto usando cuori, stelle e soli!', promptZh: '用爱心、星星和太阳编一道你的密码算式！' }
  },
  {
    lessonId: 'l3_06', seasonNumber: 1, unitId: 'u3_logic_det', subject: 'logica', grade: 3,
    subSkill: 'deduzione_detective', icon: '🕵️',
    titleIt: 'Chi ha preso la torta?', titleZh: '侦探推理：谁最矮？',
    step1: {
      widget: 'choice_cards', answer: 'milo',
      options: [
        { id: 'lumi', labelIt: '🦊 Lumi', labelZh: '🦊 Lumi' },
        { id: 'mochi', labelIt: '🐱 Mochi', labelZh: '🐱 Mochi' },
        { id: 'milo', labelIt: '🐰 Milo', labelZh: '🐰 Milo' }
      ],
      promptIt: 'Lumi è più alta di Mochi. Mochi è più alta di Milo. Chi è il più basso?',
      promptZh: 'Lumi 比 Mochi 高，Mochi 又比 Milo 高。谁最矮？',
      hintIt: 'Mettili in fila: Lumi > Mochi > Milo.',
      hintZh: '从高到矮排排队试试看！',
      explainIt: 'Bravo detective! Milo è il più basso!',
      explainZh: '推理清晰：Lumi > Mochi > Milo，Milo 最矮！'
    },
    step2: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Chi ha il cappello blu?', right: 'Lumi (ama il cielo)' },
        { left: 'Chi ha il fiocco rosso?', right: 'Mochi (adora le fragole)' },
        { left: 'Chi porta gli occhiali?', right: 'Gufo (legge sempre)' }
      ],
      promptIt: 'Abbina gli indizi al personaggio giusto!',
      promptZh: '根据线索把物品和小伙伴一一配对！',
      hintIt: 'Leggi ogni parentesi con cura.',
      hintZh: '仔细读括号里的提示线索哦！',
      explainIt: 'Tutti i personaggi ritrovati!',
      explainZh: '案件侦破！全部配对正确！'
    },
    studio: { mode: 'free', promptIt: 'Disegna 3 amici in ordine dal più basso al più alto!', promptZh: '画出 3 个好朋友，从矮到高排好队！' }
  },
  // Unit 4 — Enigmi e Allena l'IA
  {
    lessonId: 'l3_07', seasonNumber: 1, unitId: 'u4_logic_ai', subject: 'logica', grade: 3,
    subSkill: 'catena_causale', icon: '⛓️',
    titleIt: 'Prima, poi, infine', titleZh: '因果链条排序',
    step1: {
      widget: 'order_steps',
      items: [
        { id: 'seed', labelIt: 'Pianti il seme nel vaso', labelZh: '把种子埋进花盆' },
        { id: 'water', labelIt: 'Dai acqua e luce del sole', labelZh: '浇水并晒太阳' },
        { id: 'sprout', labelIt: 'Spunta un germoglio verde', labelZh: '冒出绿色小嫩芽' },
        { id: 'flower', labelIt: 'Si apre un fiore colorato', labelZh: '开出漂亮的花朵' }
      ],
      correctOrder: ['seed', 'water', 'sprout', 'flower'],
      promptIt: 'Metti in ordine la nascita del fiore (tocca 1 → 4)!',
      promptZh: '按先后顺序点击（1 → 4），排出花朵长大的过程！',
      hintIt: 'Tutto inizia sempre da un piccolo seme.',
      hintZh: '生命从一粒小种子开始哦！',
      explainIt: 'Perfetta sequenza temporale e causale!',
      explainZh: '时间与因果顺序非常准确！'
    },
    step2: {
      widget: 'choice_cards', answer: 'melt',
      options: [
        { id: 'freeze', labelIt: 'Diventa più duro', labelZh: '变得更硬' },
        { id: 'melt', labelIt: 'Si scioglie', labelZh: '慢慢融化' },
        { id: 'fly', labelIt: 'Vola via', labelZh: '飞到天上' }
      ],
      predictFirst: true,
      promptIt: 'Causa: dimentichi un gelato al sole d’estate. Effetto: che succede?',
      promptZh: '原因：夏天把冰淇淋忘在太阳下。结果：会发生什么？',
      hintIt: 'Il calore trasforma solido in liquido.',
      hintZh: '热会让固体变成液体哦！',
      explainIt: 'Esatto! Il calore fa sciogliere il gelato!',
      explainZh: '答对了！热量让它融化了！'
    },
    studio: { mode: 'free', promptIt: 'Disegna una storia in 3 vignette: Prima / Poi / Infine!', promptZh: '画一个 3 格连环画：首先 / 接着 / 最后！' }
  },
  {
    lessonId: 'l3_08', seasonNumber: 1, unitId: 'u4_logic_ai', subject: 'logica', grade: 3,
    subSkill: 'combinatoria', icon: '👗',
    titleIt: 'Quanti outfit diversi?', titleZh: '搭配小达人：有几种穿法？',
    step1: {
      widget: 'keypad', target: 6, displayPrompt: '2 cappelli × 3 sciarpe',
      promptIt: 'Lumi ha 2 cappelli e 3 sciarpe. Quante combinazioni diverse può creare?',
      promptZh: 'Lumi 有 2 顶帽子和 3 条围巾，一共能搭出几种不同造型？',
      hintIt: 'Per ogni cappello ci sono 3 sciarpe: 2 × 3!',
      hintZh: '每顶帽子都能配 3 条围巾：2 × 3！',
      explainIt: 'Fantastico! 2 × 3 = 6 look diversi!',
      explainZh: '太聪明啦！一共 6 种穿搭！'
    },
    step2: {
      widget: 'choice_cards', answer: '6',
      options: [
        { id: '3', labelIt: '3 coppie', labelZh: '3 种' },
        { id: '6', labelIt: '6 coni diversi', labelZh: '6 种' },
        { id: '9', labelIt: '9 coni diversi', labelZh: '9 种' }
      ],
      promptIt: 'Gelateria: 3 gusti e 2 coni (croccante o morbido). Quanti gelati diversi?',
      promptZh: '冰淇淋店有 3 种口味、2 种脆筒，能拼出几种冰淇淋？',
      hintIt: 'Moltiplica 3 × 2!',
      hintZh: '用乘法：3 × 2！',
      explainIt: '3 × 2 = 6 gelati possibili!',
      explainZh: '答对了！6 种美味组合！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un albero delle scelte per 2 magliette e 2 pantaloni!', promptZh: '画一棵“搭配树”，画出 2 件上衣配 2 条裤子的全部穿法！' }
  },
  {
    lessonId: 'l3_09', seasonNumber: 1, unitId: 'u4_logic_ai', subject: 'logica', grade: 3,
    subSkill: 'orientamento_spaziale', icon: '🧊',
    titleIt: 'Vista dall’alto', titleZh: '换个角度看世界',
    step1: {
      widget: 'choice_cards', answer: 'circle',
      options: [
        { id: 'circle', labelIt: '○ Un cerchio', labelZh: '○ 一个圆形' },
        { id: 'tri', labelIt: '△ Un triangolo', labelZh: '△ 一个三角形' },
        { id: 'sq', labelIt: '□ Un quadrato', labelZh: '□ 一个正方形' }
      ],
      promptIt: 'Un uccellino guarda un cono gelato dritto DALL’ALTO. Che forma vede?',
      promptZh: '小鸟从正上方往下看一个甜筒，它看到的轮廓是什么形状？',
      hintIt: 'La parte superiore del gelato è tonda!',
      hintZh: '甜筒顶上的冰淇淋球是圆圆的哦！',
      explainIt: 'Dall’alto si vede un cerchio perfetto!',
      explainZh: '从正上方俯视是一个圆！'
    },
    step2: {
      widget: 'grid_tap', showSymmetryAxis: true, initialFlowers: ['0,2', '1,3'], targets: ['5,2', '4,3'], mode: 'flower',
      promptIt: 'Completa il disegno allo specchio! Tocca le caselle simmetriche a destra della linea blu.',
      promptZh: '照镜子游戏！以中间蓝线为对称轴，点亮右边对称的格子！',
      hintIt: 'Se il fiore è a X:1 (distanza 2 dal centro), il suo specchio è a X:6!',
      hintZh: '左边离蓝线几格，右边就离蓝线几格！',
      explainIt: 'Simmetria impeccabile!',
      explainZh: '轴对称眼力太棒了！'
    },
    studio: { mode: 'mirror', promptIt: 'Usa il pennello specchio per disegnare una maschera simmetrica!', promptZh: '打开镜像画笔，画一张左右完全对称的魔法面具！' }
  },
  {
    lessonId: 'l3_10', seasonNumber: 1, unitId: 'u4_logic_ai', subject: 'logica', grade: 3,
    subSkill: 'probabilita_certo_possibile', icon: '🎲',
    titleIt: 'Certo, Possibile, Impossibile', titleZh: '必然、可能还是不可能？',
    step1: {
      widget: 'predict_experiment', jar: { gold: 6, blue: 0, coral: 0 }, expected: 'certo', minDraws: 10,
      promptIt: 'Nel barattolo ci sono SOLO biglie gialle. Pescare una gialla è…?',
      promptZh: '罐子里全都是黄色弹珠！摸出黄弹珠是必然、可能还是不可能？',
      hintIt: 'Scegli CERTO e fai 10 estrazioni!',
      hintZh: '先选“必然 Certo”，再点击“抽 10 次”验证！',
      explainIt: 'Quando ci sono solo biglie gialle, uscire gialla è CERTO (100%)!',
      explainZh: '100% 一定会发生的事叫“必然 Certo”！'
    },
    step2: {
      widget: 'predict_experiment', jar: { gold: 3, blue: 0, coral: 3 }, expected: 'impossibile', minDraws: 10,
      promptIt: 'Ora ci sono 3 gialle e 3 rosse (ZERO blu). Pescare una BLU è…?',
      promptZh: '现在只有黄珠和红珠（0 颗蓝珠）。摸出蓝色是…？',
      hintIt: 'Scegli IMPOSSIBILE e prova con 10 estrazioni!',
      hintZh: '选“不可能 Impossibile”并抽 10 次证明！',
      explainIt: 'Esatto: 0 biglie blu significa IMPOSSIBILE!',
      explainZh: '0 颗蓝珠就绝对不可能摸到！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un barattolo dove pescare una stella è POSSIBILE ma raro!', promptZh: '画一个玻璃罐，让摸到星星是“可能但很少见”！' }
  },
  {
    lessonId: 'l3_11', seasonNumber: 1, unitId: 'u4_logic_ai', subject: 'logica', grade: 3,
    subSkill: 'ai_classificazione_figure', icon: '🤖',
    titleIt: 'Allena l’IA: Figure!', titleZh: '教 AI 认三角形与六边形',
    step1: {
      widget: 'ai_shape_trainer',
      labels: ['triangolo', 'quadrilatero', 'esagono'],
      trainingItems: [
        { id: 's1', sides: 3, color: '#FF9600' },
        { id: 's2', sides: 4, color: '#1CB0F6' },
        { id: 's3', sides: 6, color: '#58CC02' },
        { id: 's4', sides: 3, color: '#FF4B8B' }
      ],
      goldTrainLabels: { s1: 'triangolo', s2: 'quadrilatero', s3: 'esagono', s4: 'triangolo' },
      testItems: [
        { id: 't1', sides: 3, trueLabel: 'triangolo', color: '#CE82FF' },
        { id: 't2', sides: 6, trueLabel: 'esagono', color: '#FFC800' }
      ],
      promptIt: 'Insegna a Lumi a riconoscere le figure! Dai l’etichetta giusta a tutti i 4 esempi.',
      promptZh: '当 AI 的小老师！给 4 个图形贴上正确标签（看边数），让 AI 学会分类！',
      hintIt: '3 lati = triangolo, 4 lati = quadrilatero, 6 lati = esagono.',
      hintZh: '3 条边=三角形，4 条边=四边形，6 条边=六边形。',
      explainIt: 'Evviva! L’IA ha imparato la vera regola geometrica al 100%!',
      explainZh: '太棒啦！你教得非常准确，AI 满分通过考试！'
    },
    step2: {
      widget: 'choice_cards', answer: 'angles',
      options: [
        { id: 'color', labelIt: 'Dal colore', labelZh: '只看颜色' },
        { id: 'angles', labelIt: 'Dal numero di lati e angoli', labelZh: '看边和角的数量' },
        { id: 'size', labelIt: 'Dalla grandezza', labelZh: '只看大小' }
      ],
      promptIt: 'Come fa un’IA brava a non confondere un triangolo grande blu con uno piccolo rosso?',
      promptZh: '聪明的 AI 应该靠什么认出“三角形”，才不会被颜色和大小骗到？',
      hintIt: 'La forma dipende da lati e angoli!',
      hintZh: '形状的本质在于边数和角哦！',
      explainIt: 'Proprio così: conta sempre la proprietà matematica vera!',
      explainZh: '抓住了本质特征，AI 就不会被外表迷惑！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un robot AI che impara a dividere triangoli, quadrati e cerchi!', promptZh: '画一个正在认真学习区分图形的小机器人！' }
  },
  {
    lessonId: 'l3_12', seasonNumber: 1, unitId: 'u4_logic_ai', subject: 'logica', grade: 3,
    subSkill: 'ai_dati_e_bias', icon: '🧪',
    titleIt: 'Scopri il Bias dell’IA', titleZh: 'AI 数据偏见实验室',
    step1: {
      widget: 'ai_ml_gems',
      promptIt: 'Regola segreta: solo le gemme con lati PARI (4 o 6) sono magiche! Dai esempi VARI (non solo oro!) così l’IA non sbaglia.',
      promptZh: '秘密规律：偶数边（4 边或 6 边）才是魔法宝石！点选不同颜色的多样样本喂给 AI，消除偏见！',
      hintIt: 'Seleziona almeno 5 o 6 gemme di colori diversi (sia oro che blu)!',
      hintZh: '把金、蓝不同颜色的样本都选上（建议全选 6 颗），看 AI 是否学会真规律！',
      explainIt: 'Con esempi vari l’IA ha scoperto la regola dei lati pari senza pregiudizi!',
      explainZh: '太神奇了！消除数据偏差后，AI 期末考拿到 100%！'
    },
    step2: {
      widget: 'choice_cards', answer: 'diverse',
      options: [
        { id: 'one', labelIt: 'Solo un esempio grande', labelZh: '只给 1 个超大例子' },
        { id: 'same_color', labelIt: 'Solo esempi gialli', labelZh: '只给黄色例子' },
        { id: 'diverse', labelIt: 'Tanti esempi diversi tra loro', labelZh: '给丰富多样的例子' }
      ],
      promptIt: 'Per avere un’IA giusta e intelligente, quali dati le servono?',
      promptZh: '想训练出既聪明又公平的 AI，应该给它什么样的数据？',
      hintIt: 'Più varietà = meno errori sugli oggetti nuovi!',
      hintZh: '多样性越高，遇到新题越不容易猜错！',
      explainIt: 'Sei una vera scienziata dei dati!',
      explainZh: '你已经懂了人工智能最重要的秘密之一！'
    },
    studio: { mode: 'free', promptIt: 'Disegna 3 “gemme magiche” inventate da te con numero pari di lati!', promptZh: '画出 3 颗你原创的“偶数边魔法宝石”！' }
  },

  // ================= SCIENZE (11 lessons: Units 5–6, Amico Faro 3) =================
  {
    lessonId: 's3_01', seasonNumber: 1, unitId: 'u5_sci_mat', subject: 'scienze', grade: 3,
    subSkill: 'metodo_scientifico', icon: '🔍',
    titleIt: 'Il metodo dello scienziato', titleZh: '小小科学家的魔法步骤',
    step1: {
      widget: 'order_steps',
      items: [
        { id: 'obs', labelIt: 'Osserva un fenomeno curioso', labelZh: '仔细观察好奇的现象' },
        { id: 'hyp', labelIt: 'Fai una previsione (ipotesi)', labelZh: '大胆提出猜想（假设）' },
        { id: 'exp', labelIt: 'Fai un esperimento pratico', labelZh: '动手做实验验证' },
        { id: 'conc', labelIt: 'Scrivi la conclusione', labelZh: '总结发现的规律' }
      ],
      correctOrder: ['obs', 'hyp', 'exp', 'conc'],
      promptIt: 'Metti in ordine le 4 tappe del metodo scientifico!',
      promptZh: '把科学探索的 4 个步骤按正确顺序排好（1 → 4）！',
      hintIt: 'Prima si osserva, poi si immagina una risposta, poi si prova!',
      hintZh: '先观察 → 再猜想 → 动手实验 → 得出结论！',
      explainIt: 'Così nascono tutte le grandi scoperte della scienza!',
      explainZh: '科学家每天都是这样探索世界的！'
    },
    step2: {
      widget: 'choice_cards', answer: 'question',
      options: [
        { id: 'guess_stop', labelIt: 'Smettere di provare', labelZh: '马上放弃不问了' },
        { id: 'question', labelIt: 'Chiedere “Perché?” e riprovare', labelZh: '问一声“为什么”再试一次' },
        { id: 'copy', labelIt: 'Copiare senza capire', labelZh: '不思考直接抄答案' }
      ],
      promptIt: 'Cosa fa uno scienziato quando un esperimento non riesce come previsto?',
      promptZh: '当实验结果和猜想不一样时，真正的科学家会怎么做？',
      hintIt: 'La curiosità nasce proprio dalle sorprese!',
      hintZh: '意想不到的结果往往藏着新发现哦！',
      explainIt: 'Brava! Le sorprese sono il tesoro della scienza!',
      explainZh: '惊喜的结果正是科学进步的钥匙！'
    },
    studio: { mode: 'free', promptIt: 'Disegna te stessa con lente d’ingrandimento mentre osservi qualcosa di curioso!', promptZh: '画一个拿着放大镜观察神奇事物的自己！' }
  },
  {
    lessonId: 's3_02', seasonNumber: 1, unitId: 'u5_sci_mat', subject: 'scienze', grade: 3,
    subSkill: 'stati_acqua', icon: '🧊',
    titleIt: 'Gli stati dell’acqua', titleZh: '水的三态大变身',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: '🧊 Ghiaccio', right: 'Solido (ha forma propria)' },
        { left: '💧 Acqua nel bicchiere', right: 'Liquido (prende la forma del vaso)' },
        { left: '♨️ Vapore', right: 'Gassoso (vola nell’aria)' }
      ],
      promptIt: 'Collega ogni forma dell’acqua al suo stato!',
      promptZh: '把水的三种样子和对应的状态连起来！',
      hintIt: 'Il ghiaccio è duro, il vapore sale verso l’alto.',
      hintZh: '冰块硬邦邦，水蒸气飘在空气里！',
      explainIt: 'Solido, liquido, gassoso: sempre la stessa molecola H₂O!',
      explainZh: '固、液、气三态变来变去，其实都是水！'
    },
    step2: {
      widget: 'choice_cards', answer: 'same',
      options: [
        { id: 'same', labelIt: 'È ancora acqua (stessa sostanza)', labelZh: '依然是水（没变成别的物质）' },
        { id: 'sugar', labelIt: 'È diventata zucchero', labelZh: '变成了白糖' },
        { id: 'stone', labelIt: 'È diventata pietra', labelZh: '变成了石头' }
      ],
      predictFirst: true,
      promptIt: 'Un cubetto di ghiaccio si scioglie al sole. È cambiata la sostanza?',
      promptZh: '冰块在太阳下融化成水了，物质本身变了吗？',
      hintIt: 'Se lo rimetti in freezer torna ghiaccio!',
      hintZh: '放回冰箱冷冻又会变回冰块哦！',
      explainIt: 'Cambia solo lo stato, la sostanza resta acqua!',
      explainZh: '只是形态变了，它依然是水！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un cubetto di ghiaccio che sogna di diventare una nuvola!', promptZh: '画一块梦想变成白云的小冰块！' }
  },
  {
    lessonId: 's3_03', seasonNumber: 1, unitId: 'u5_sci_mat', subject: 'scienze', grade: 3,
    subSkill: 'ciclo_acqua', icon: '🌧️',
    titleIt: 'Il viaggio dell’acqua', titleZh: '水滴的环游世界',
    step1: {
      widget: 'order_steps',
      items: [
        { id: 'evap', labelIt: 'Il sole scalda il mare: evaporazione', labelZh: '太阳晒热海水：蒸发' },
        { id: 'cond', labelIt: 'Il vapore forma le nuvole: condensazione', labelZh: '水汽遇冷成云：凝结' },
        { id: 'prec', labelIt: 'Cade la pioggia: precipitazione', labelZh: '云朵变重下雨：降水' },
        { id: 'ret', labelIt: 'I fiumi riportano l’acqua al mare', labelZh: '河流把水带回大海' }
      ],
      correctOrder: ['evap', 'cond', 'prec', 'ret'],
      promptIt: 'Metti in ordine il ciclo dell’acqua sulla Terra!',
      promptZh: '把水循环的 4 个旅程按顺序排列好！',
      hintIt: 'Si parte dal mare scaldato dal sole!',
      hintZh: '从太阳照耀的大海出发！',
      explainIt: 'Un viaggio infinito che dura da miliardi di anni!',
      explainZh: '水在地球上不断循环，真是个神奇的魔术！'
    },
    step2: {
      widget: 'choice_cards', answer: 'sun',
      options: [
        { id: 'moon', labelIt: 'La Luna', labelZh: '月亮' },
        { id: 'sun', labelIt: 'Il Sole', labelZh: '太阳' },
        { id: 'trees', labelIt: 'Solo i pesci', labelZh: '小鱼' }
      ],
      promptIt: 'Chi fornisce l’energia per far evaporare l’acqua del mare?',
      promptZh: '是谁给大海提供能量，让海水变成水蒸气升上天空？',
      hintIt: 'Ci scalda ogni giorno dal cielo!',
      hintZh: '每天白天挂在天上照亮温暖我们的星！',
      explainIt: 'Il calore del Sole mette in moto tutto il ciclo!',
      explainZh: '太阳是水循环的超级发动机！'
    },
    studio: { mode: 'free', promptIt: 'Disegna una gocciolina col cappello mentre viaggia tra mare, nuvola e montagna!', promptZh: '画一滴戴帽子的小水滴环游大海、云朵和高山！' }
  },
  {
    lessonId: 's3_04', seasonNumber: 1, unitId: 'u5_sci_mat', subject: 'scienze', grade: 3,
    subSkill: 'materiali_miscugli', icon: '🧪',
    titleIt: 'Materiali e miscugli', titleZh: '材质与混合物实验室',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Vetro', right: 'Trasparente e fragile' },
        { left: 'Legno', right: 'Galleggia sull’acqua' },
        { left: 'Metallo', right: 'Duro e conduce calore' },
        { left: 'Gomma', right: 'Elastica e morbida' }
      ],
      promptIt: 'Abbina ogni materiale alla sua caratteristica speciale!',
      promptZh: '把每种材料和它最特别的性质连起来！',
      hintIt: 'Pensa alle finestre, alle barche di legno e agli elastici.',
      hintZh: '想想窗户玻璃、木船和橡皮筋！',
      explainIt: 'Scegliamo il materiale giusto in base alla sua proprietà!',
      explainZh: '工程师就是根据特性挑选材料的！'
    },
    step2: {
      widget: 'choice_cards', answer: 'salt',
      options: [
        { id: 'salt', labelIt: 'Sale (si scioglie)', labelZh: '食盐（能溶解）' },
        { id: 'sand', labelIt: 'Sabbia (va sul fondo)', labelZh: '沙子（会沉底）' },
        { id: 'pebble', labelIt: 'Sassolini', labelZh: '小石子' }
      ],
      predictFirst: true,
      promptIt: 'Mescoli nell’acqua calda un cucchiaino di… quale si scioglie e diventa invisibile?',
      promptZh: '放进温水里搅拌，哪一种会溶解看不见呢？',
      hintIt: 'Pensa all’acqua del mare!',
      hintZh: '想想为什么海水是咸的却很清澈？',
      explainIt: 'Il sale si scioglie formando una soluzione!',
      explainZh: '食盐溶解在水里，变成了透明的盐水！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un bicchiere con strati di acqua, olio e un tappo di sughero che galleggia!', promptZh: '画一个装有水、油和漂浮软木塞的神奇分层杯！' }
  },
  {
    lessonId: 's3_05', seasonNumber: 1, unitId: 'u5_sci_mat', subject: 'scienze', grade: 3,
    subSkill: 'piante_fotosintesi', icon: '🌿',
    titleIt: 'Le foglie cucinano!', titleZh: '植物与太阳能厨房',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Radici', right: 'Bevono acqua dal suolo' },
        { left: 'Fusto', right: 'Trasporta la linfa in alto' },
        { left: 'Foglie', right: 'Fanno la fotosintesi' },
        { left: 'Fiore', right: 'Produce semi e frutti' }
      ],
      promptIt: 'Che lavoro fa ogni parte della pianta?',
      promptZh: '连线匹配植物每个部位的“工作”！',
      hintIt: 'Parti dal basso (sotto terra) fino in cima!',
      hintZh: '从地下根系一直往上看哦！',
      explainIt: 'Ogni parte della pianta è una squadra perfetta!',
      explainZh: '植物每个部位都配合得天衣无缝！'
    },
    step2: {
      widget: 'choice_cards', answer: 'oxygen',
      options: [
        { id: 'smoke', labelIt: 'Fumo nero', labelZh: '黑烟' },
        { id: 'oxygen', labelIt: 'Ossigeno pulito', labelZh: '清新的氧气' },
        { id: 'salt', labelIt: 'Sale marino', labelZh: '海盐' }
      ],
      promptIt: 'Durante la fotosintesi, cosa regalano le foglie all’aria che respiriamo?',
      promptZh: '光合作用时，绿叶会往空气中释放什么宝贝？',
      hintIt: 'Ci aiuta a respirare bene nei boschi!',
      hintZh: '森林里空气特别清新，是因为充满了它！',
      explainIt: 'Le piante producono l’ossigeno vitale!',
      explainZh: '植物是地球的氧气制造厂！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un grande albero e indica Sole, acqua dalle radici e ossigeno!', promptZh: '画一棵大树，画出阳光、根吸水和叶子冒出氧气！' }
  },
  {
    lessonId: 's3_06', seasonNumber: 1, unitId: 'u5_sci_mat', subject: 'scienze', grade: 3,
    subSkill: 'catena_alimentare', icon: '🦉',
    titleIt: 'La catena alimentare', titleZh: '大自然食物链',
    step1: {
      widget: 'order_steps',
      items: [
        { id: 'grass', labelIt: 'Erba verde (produttore)', labelZh: '绿草（生产者）' },
        { id: 'rabbit', labelIt: 'Coniglio (erbivoro)', labelZh: '小兔子（食草）' },
        { id: 'fox', labelIt: 'Volpe (carnivoro)', labelZh: '小狐狸（食肉）' },
        { id: 'deco', labelIt: 'Funghi e batteri (decompositori)', labelZh: '蘑菇微生物（分解者）' }
      ],
      correctOrder: ['grass', 'rabbit', 'fox', 'deco'],
      promptIt: 'Ricostruisci il viaggio dell’energia nella foresta (1 → 4)!',
      promptZh: '按能量流动顺序排好森林食物链（1 → 4）！',
      hintIt: 'L’energia parte sempre dalle piante verdi!',
      hintZh: '一切能量都从绿色植物开始！',
      explainIt: 'La natura non spreca niente: tutto ritorna al terreno!',
      explainZh: '大自然的循环链条一丝不浪费！'
    },
    step2: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Mucca 🐄', right: 'Erbivoro' },
        { left: 'Leone 🦁', right: 'Carnivoro' },
        { left: 'Orso 🐻', right: 'Onnivoro' }
      ],
      promptIt: 'Chi mangia cosa? Collega gli animali!',
      promptZh: '连一连动物们的饮食习惯！',
      hintIt: 'Onnivoro mangia sia piante sia animali.',
      hintZh: '杂食动物（Onnivoro）荤素都吃哦！',
      explainIt: 'Ottimo lavoro da naturalista!',
      explainZh: '自然观察家满分！'
    },
    studio: { mode: 'free', promptIt: 'Disegna una catena alimentare del mare (alga → pesciolino → delfino)!', promptZh: '画一条海洋里的食物链（海藻→小鱼→大鱼）！' }
  },
  // Unit 6 — Forze, Luce e Vulcani
  {
    lessonId: 's3_07', seasonNumber: 1, unitId: 'u6_sci_lab', subject: 'scienze', grade: 3,
    subSkill: 'habitat_riciclo', icon: '♻️',
    titleIt: 'Habitat e riciclo', titleZh: '动物家园与环保分类',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Bottiglia di plastica', right: 'Bidone Giallo (Plastica)' },
        { left: 'Giornale vecchio', right: 'Bidone Blu (Carta)' },
        { left: 'Bucce di mela', right: 'Bidone Marrone (Organico)' },
        { left: 'Vasetto di vetro', right: 'Bidone Verde (Vetro)' }
      ],
      promptIt: 'Fai la raccolta differenziata in stile italiano!',
      promptZh: '来玩意大利垃圾分类小游戏！',
      hintIt: 'Organico = resti di cibo; Vetro = trasparente e rigido.',
      hintZh: '果皮进厨余，玻璃瓶进玻璃桶！',
      explainIt: 'Riciclare bene protegge ogni habitat!',
      explainZh: '做好分类就是在保护地球家园！'
    },
    step2: {
      widget: 'choice_cards', answer: 'polar',
      options: [
        { id: 'desert', labelIt: 'Deserto caldo', labelZh: '炎热沙漠' },
        { id: 'polar', labelIt: 'Ghiacci artici', labelZh: '寒冷北极' },
        { id: 'savana', labelIt: 'Savana', labelZh: '热带草原' }
      ],
      promptIt: 'L’orso bianco ha pelliccia folta e tanto grasso sotto la pelle. Qual è il suo habitat?',
      promptZh: '北极熊有厚厚的白毛和脂肪层，它最适合住在哪个栖息地？',
      hintIt: 'Si mimetizza con la neve!',
      hintZh: '它的白色毛发能完美藏在冰雪里！',
      explainIt: 'Ogni animale è adattato alla sua casa naturale!',
      explainZh: '每种动物的身体都是大自然的精妙设计！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un animale immaginario adatto a vivere sulle nuvole!', promptZh: '发明一种住在云朵上的神奇动物，画下它的特殊本领！' }
  },
  {
    lessonId: 's3_08', seasonNumber: 1, unitId: 'u6_sci_lab', subject: 'scienze', grade: 3,
    subSkill: 'magneti_forze', icon: '🧲',
    titleIt: 'Il segreto dei magneti', titleZh: '磁铁为什么会吸住？',
    step1: {
      widget: 'choice_cards', answer: 'clip',
      options: [
        { id: 'clip', labelIt: '📎 Graffetta di ferro', labelZh: '📎 铁回形针' },
        { id: 'eraser', labelIt: '🧽 Gomma da cancellare', labelZh: '🧽 橡皮擦' },
        { id: 'leaf', labelIt: '🍃 Foglia secca', labelZh: '🍃 干树叶' }
      ],
      predictFirst: true,
      promptIt: 'Avvicini una calamita: quale oggetto salta subito sul magnete?',
      promptZh: '把磁铁靠近它们，哪一个会被“咔哒”吸起来？',
      hintIt: 'I magneti attirano il ferro!',
      hintZh: '磁铁最喜欢铁做的小东西！',
      explainIt: 'La forza magnetica attraversa anche l’aria e la carta!',
      explainZh: '磁力不用碰到就能隔空吸引铁制品！'
    },
    step2: {
      widget: 'choice_cards', answer: 'repel',
      options: [
        { id: 'attract', labelIt: 'Si attaccano forte', labelZh: '紧紧吸在一起' },
        { id: 'repel', labelIt: 'Si respingono!', labelZh: '互相推开！' },
        { id: 'disappear', labelIt: 'Spariscono', labelZh: '消失不见' }
      ],
      promptIt: 'Cosa succede avvicinando polo Nord con polo Nord (N + N) di due calamite?',
      promptZh: '把两块磁铁的北极（N）和北极（N）对着靠近会怎样？',
      hintIt: 'Gli opposti si attraggono, gli uguali…',
      hintZh: '异性相吸，同性……',
      explainIt: 'Poli uguali si respingono come per magia!',
      explainZh: '同极相斥！就像两股看不见的小风推开对方！'
    },
    studio: { mode: 'free', promptIt: 'Disegna una barchetta di carta spinta da due calamite invisibili!', promptZh: '画一艘靠磁铁“隔空推着走”的魔法小船！' }
  },
  {
    lessonId: 's3_09', seasonNumber: 1, unitId: 'u6_sci_lab', subject: 'scienze', grade: 3,
    subSkill: 'luce_ombre_suono', icon: '🔦',
    titleIt: 'Luce, ombre e suoni', titleZh: '光、影子与声音的振动',
    step1: {
      widget: 'choice_cards', answer: 'close',
      options: [
        { id: 'close', labelIt: 'Avvicini la mano alla torcia', labelZh: '把手靠近手电筒' },
        { id: 'far', labelIt: 'La metti vicinissima al muro', labelZh: '把手贴紧墙壁' },
        { id: 'off', labelIt: 'Spegni la luce', labelZh: '关掉手电筒' }
      ],
      predictFirst: true,
      promptIt: 'Quando l’ombra della tua mano sul muro diventa GIGANTE?',
      promptZh: '玩手影游戏时，怎么让墙上的影子变得超级大？',
      hintIt: 'Più blocchi il fascio di luce vicino alla lampada…',
      hintZh: '越靠近光源，挡住的光线越宽！',
      explainIt: 'La luce viaggia in linea retta: vicino alla torcia l’ombra cresce!',
      explainZh: '光是沿直线传播的，离灯越近影子越大！'
    },
    step2: {
      widget: 'choice_cards', answer: 'vibrate',
      options: [
        { id: 'color', labelIt: 'Il colore dello strumento', labelZh: '乐器的颜色' },
        { id: 'vibrate', labelIt: 'Le vibrazioni dell’aria', labelZh: '物体与空气的振动' },
        { id: 'cold', labelIt: 'Il freddo della stanza', labelZh: '房间的温度' }
      ],
      promptIt: 'Che cosa produce sempre un suono quando pizzichi una chitarra?',
      promptZh: '拨动吉他琴弦时，是什么让声音传进耳朵里的？',
      hintIt: 'Appoggia un dito piano sulla corda: la senti tremare!',
      hintZh: '轻轻摸一下琴弦，它在不停抖动！',
      explainIt: 'Senza vibrazione non esiste suono!',
      explainZh: '所有声音都是由振动产生的哦！'
    },
    studio: { mode: 'free', promptIt: 'Disegna il tuo teatro delle ombre cinesi (es. cane, farfalla o drago)!', promptZh: '画一个你想在墙上表演的手影动物！' }
  },
  {
    lessonId: 's3_10', seasonNumber: 1, unitId: 'u6_sci_lab', subject: 'scienze', grade: 3,
    subSkill: 'meteo_astronomia', icon: '☀️',
    titleIt: 'Il Sole e le stagioni', titleZh: '地球自转与四季魔法',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Rotazione (24 ore)', right: 'Giorno e notte' },
        { left: 'Rivoluzione (365 giorni)', right: 'Le 4 stagioni' },
        { left: 'Termometro', right: 'Misura la temperatura' }
      ],
      promptIt: 'Abbina i movimenti della Terra e gli strumenti meteo!',
      promptZh: '把地球运动和天气工具连一连！',
      hintIt: 'Un giro su se stessa dura 1 giorno.',
      hintZh: '地球自转一圈是 24 小时哦！',
      explainIt: 'Ora conosci il segreto del giorno e dell’anno!',
      explainZh: '你已经揭开了昼夜和四季的宇宙密码！'
    },
    step2: {
      widget: 'choice_cards', answer: 'autumn',
      options: [
        { id: 'spring', labelIt: 'Primavera', labelZh: '春天' },
        { id: 'autumn', labelIt: 'Autunno', labelZh: '秋天' },
        { id: 'summer', labelIt: 'Estate', labelZh: '夏天' }
      ],
      promptIt: 'Le foglie diventano rosse e gialle e le giornate si accorciano. Che stagione è?',
      promptZh: '树叶变成金黄和火红，白天慢慢变短，这是什么季节？',
      hintIt: 'Inizia a settembre e arriva dopo l’estate.',
      hintZh: '夏天之后就是它啦！',
      explainIt: 'È il bellissimo autunno!',
      explainZh: '是五彩斑斓的秋天！'
    },
    studio: { mode: 'free', promptIt: 'Dividi il foglio e disegna un albero vestito di 4 stagioni!', promptZh: '画一棵穿“四季衣服”的神奇魔法树！' }
  },
  {
    lessonId: 's3_11', seasonNumber: 1, unitId: 'u6_sci_lab', subject: 'scienze', grade: 3,
    subSkill: 'vulcani_italia', icon: '🌋',
    titleIt: 'I vulcani d’Italia', titleZh: '意大利火山探险',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Magma', right: 'Roccia fusa sotto terra' },
        { left: 'Lava', right: 'Quando esce dal cratere' },
        { left: 'Etna', right: 'Il vulcano più alto d’Europa (Sicilia)' }
      ],
      promptIt: 'Collega i segreti dei vulcani italiani!',
      promptZh: '连一连火山词汇与它们的意思！',
      hintIt: 'Cambia nome appena esce all’aria!',
      hintZh: '在地下叫 magma，喷出来就叫 lava！',
      explainIt: 'L’Italia è terra di giganti vulcanici affascinanti!',
      explainZh: '埃特纳火山就在美丽的西西里岛哦！'
    },
    step2: {
      widget: 'choice_cards', answer: 'south',
      options: [
        { id: 'alps', labelIt: 'Sulle Alpi al Nord', labelZh: '北方阿尔卑斯山' },
        { id: 'south', labelIt: 'Centro-Sud e isole (Sicilia/Campania)', labelZh: '中南部与海岛（西西里等）' },
        { id: 'nowhere', labelIt: 'Non ci sono vulcani', labelZh: '意大利没有火山' }
      ],
      promptIt: 'Dove si trovano Etna, Vesuvio e Stromboli?',
      promptZh: '埃特纳、维苏威和斯特龙博利火山在哪里？',
      hintIt: 'Napoli e Sicilia sono nel Centro-Sud!',
      hintZh: '那不勒斯和西西里都在意大利南部！',
      explainIt: 'Bravissima esploratrice geografica!',
      explainZh: '科学和地理一下就串起来了！'
    },
    studio: { mode: 'free', promptIt: 'Disegna uno spaccato di vulcano con camera magmatica, camino e cratere!', promptZh: '画一个火山剖面图，标出岩浆房和火山口！' }
  },

  // ================= ARTE (11 lessons: Units 7–8) =================
  {
    lessonId: 'a3_01', seasonNumber: 1, unitId: 'u7_arte_col', subject: 'arte', grade: 3,
    subSkill: 'colori_primari_secondari', icon: '🎨',
    titleIt: 'Magia del Verde', titleZh: '调色实验：变出森林绿',
    step1: {
      widget: 'color_mixer', palette: ['red', 'yellow', 'blue'], target: 'green',
      promptIt: 'Mescola due colori primari nel becher per ottenere il VERDE!',
      promptZh: '在魔法烧杯里选两种三原色，调出清新的绿色！',
      hintIt: 'Sole + cielo = erba verde!',
      hintZh: '黄灿灿的太阳 + 蓝天 = 绿草地！',
      explainIt: 'Giallo + Blu = VERDE! Il primo segreto dei pittori!',
      explainZh: '黄 + 蓝 = 绿！调色魔法师诞生！'
    },
    step2: {
      widget: 'color_mixer', palette: ['red', 'yellow', 'blue'], target: 'orange',
      promptIt: 'Ora crea un tramonto ARANCIONE!',
      promptZh: '再来调出暖暖的日落橙色吧！',
      hintIt: 'Rosso + Giallo = ?',
      hintZh: '试试把红色和黄色倒在一起！',
      explainIt: 'Rosso + Giallo = ARANCIONE!',
      explainZh: '红 + 黄 = 橙，像橘子一样温暖！'
    },
    studio: { mode: 'free', promptIt: 'Dipingi un prato con solo colori primari e secondari!', promptZh: '用红黄蓝和橙绿紫画一片彩虹草地！' }
  },
  {
    lessonId: 'a3_02', seasonNumber: 1, unitId: 'u7_arte_col', subject: 'arte', grade: 3,
    subSkill: 'colori_caldi_freddi', icon: '🔥',
    titleIt: 'Colori caldi e freddi', titleZh: '冷暖色调的情绪魔法',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Rosso e arancione', right: 'Colori caldi (sole, fuoco)' },
        { left: 'Blu e azzurro', right: 'Colori freddi (mare, neve)' },
        { left: 'Giallo', right: 'Colore caldo e luminoso' },
        { left: 'Viola e verde acqua', right: 'Colori freddi e calmi' }
      ],
      promptIt: 'Dividi i colori tra CALDI (energia) e FREDDI (calma)!',
      promptZh: '把颜色分到“暖色调”和“冷色调”里！',
      hintIt: 'Pensa a un camino acceso vs una notte stellata.',
      hintZh: '想想温暖的篝火和安静的雪夜！',
      explainIt: 'I pittori usano caldo e freddo per raccontare emozioni!',
      explainZh: '画家用冷暖色表达快乐、热烈或安静的心情！'
    },
    step2: {
      widget: 'color_mixer', palette: ['red', 'yellow', 'blue'], target: 'purple',
      promptIt: 'Crea il VIOLA della notte fatata!',
      promptZh: '调出神秘星空的紫色！',
      hintIt: 'Blu + Rosso = ?',
      hintZh: '把蓝色和红色混在一起试试！',
      explainIt: 'Blu + Rosso = VIOLA!',
      explainZh: '蓝 + 红 = 紫，梦幻极了！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un sole di colori CALDI circondato da onde di colori FREDDI!', promptZh: '画一轮暖色调的太阳，周围环绕冷色调的海浪！' }
  },
  {
    lessonId: 'a3_03', seasonNumber: 1, unitId: 'u7_arte_col', subject: 'arte', grade: 3,
    subSkill: 'simmetria_artistica', icon: '🦋',
    titleIt: 'Farfalla simmetrica', titleZh: '镜像蝴蝶艺术画',
    step1: {
      widget: 'mirror_draw', color: '#FF4B8B', minPainted: 4,
      promptIt: 'Disegna sul lato SINISTRO della griglia: il computer crea da solo l’ala specchiata a destra!',
      promptZh: '在左边格子画半只蝴蝶翅膀，右边会自动镜面镜像生成哦！',
      hintIt: 'Colora almeno 4 quadratini per creare la tua farfalla!',
      hintZh: '点亮至少 4 个小格子，看看对称奇迹！',
      explainIt: 'Arte e geometria si incontrano in una simmetria perfetta!',
      explainZh: '艺术和几何在轴对称里拥抱啦！'
    },
    step2: {
      widget: 'choice_cards', answer: 'axis',
      options: [
        { id: 'axis', labelIt: 'Asse di simmetria', labelZh: '对称轴' },
        { id: 'corner', labelIt: 'Angolo ottuso', labelZh: '钝角' },
        { id: 'shadow', labelIt: 'Ombra', labelZh: '影子' }
      ],
      promptIt: 'Come si chiama la linea invisibile che divide la farfalla in due metà identiche?',
      promptZh: '把蝴蝶分成左右完全一样两半的中间线叫什么？',
      hintIt: 'È come uno specchio messo al centro!',
      hintZh: '就像放在正中间的一面镜子！',
      explainIt: 'Esatto! È l’asse di simmetria!',
      explainZh: '答对了！它就是对称轴！'
    },
    studio: { mode: 'mirror', promptIt: 'Crea un fiocco di neve o un mandala con il pennello specchio!', promptZh: '用镜像画笔创作一枚独一无二的魔法雪花！' }
  },
  {
    lessonId: 'a3_04', seasonNumber: 1, unitId: 'u7_arte_col', subject: 'arte', grade: 3,
    subSkill: 'mosaico_geometrico', icon: '🏛️',
    titleIt: 'Il mosaico di Ravenna', titleZh: '拉文纳几何马赛克',
    step1: {
      widget: 'mosaic_grid', minCells: 8, presetColors: ['#1CB0F6', '#FFC800', '#FF4B8B', '#58CC02'],
      promptIt: 'Crea un piccolo mosaico colorando almeno 8 tessere sulla griglia 6×6!',
      promptZh: '像意大利古罗马艺术家一样，在 6×6 网格上拼出至少 8 块彩色马赛克！',
      hintIt: 'Scegli un colore in alto e tocca le tessere.',
      hintZh: '先选颜料块，再点击格子上色！',
      explainIt: 'A Ravenna ci sono mosaici d’oro che brillano da 1500 anni!',
      explainZh: '意大利拉文纳的金色马赛克已经闪耀了 1500 年！'
    },
    step2: {
      widget: 'choice_cards', answer: 'tessere',
      options: [
        { id: 'tessere', labelIt: 'Tessere (piccoli quadratini)', labelZh: '马赛克小方砖（Tessere）' },
        { id: 'pennelli', labelIt: 'Solo pennelli enormi', labelZh: '超大号刷子' },
        { id: 'gesso', labelIt: 'Polvere di neve', labelZh: '雪花粉末' }
      ],
      promptIt: 'Come si chiamano i piccoli pezzetti colorati di un mosaico?',
      promptZh: '拼出马赛克画作的一小块一小块彩色砖片叫什么？',
      hintIt: 'Sono come piccoli quadratini di vetro o pietra.',
      hintZh: '意大利语叫 tessere！',
      explainIt: 'Tanti pezzetti insieme formano una grande opera!',
      explainZh: '小小的方砖合在一起也能变成传世名画！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un pesce o una stella fatta di piccoli quadratini colorati!', promptZh: '用方块小格子画一条彩色马赛克小鱼或星星！' }
  },
  {
    lessonId: 'a3_05', seasonNumber: 1, unitId: 'u7_arte_col', subject: 'arte', grade: 3,
    subSkill: 'punto_linea_texture', icon: '〰️',
    titleIt: 'Linee ed emozioni', titleZh: '线条的舞蹈与心情',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Linea orizzontale ──', right: 'Calma e orizzonte' },
        { left: 'Linea spezzata ⚡', right: 'Energia e movimento' },
        { left: 'Linea curva 〰️', right: 'Dolcezza e onde' }
      ],
      promptIt: 'Che sensazione comunica ogni tipo di linea?',
      promptZh: '不同的线条像在跳舞，它们表达什么感觉？',
      hintIt: 'Pensa al mare calmo, a un fulmine e a una collinetta.',
      hintZh: '想想平静的海平线、闪电和温柔的山坡！',
      explainIt: 'Anche senza colori, una linea racconta una storia!',
      explainZh: '即使不涂颜色，线条也能讲故事！'
    },
    step2: {
      widget: 'choice_cards', answer: 'puntinismo',
      options: [
        { id: 'puntinismo', labelIt: 'Puntinismo (tanti puntini)', labelZh: '点彩派（无数小彩点）' },
        { id: 'origami', labelIt: 'Origami', labelZh: '折纸' },
        { id: 'scultura', labelIt: 'Scultura in legno', labelZh: '木雕' }
      ],
      promptIt: 'Quale tecnica usa migliaia di piccoli puntini di colore puro vicini tra loro?',
      promptZh: '用成千上万个并排的小色点画画，让眼睛自动混合颜色的技法叫？',
      hintIt: 'Il nome viene da “punto”!',
      hintZh: '名字里就有“点”哦！',
      explainIt: 'Il nostro cervello mescola i puntini da lontano!',
      explainZh: '退后两步，大脑会自动把小点点调成柔和的新颜色！'
    },
    studio: { mode: 'free', promptIt: 'Fai un disegno solo con puntini colorati in stile Puntinismo!', promptZh: '试试用纯点点画一朵花或一颗草莓（点彩派）！' }
  },
  {
    lessonId: 'a3_06', seasonNumber: 1, unitId: 'u7_arte_col', subject: 'arte', grade: 3,
    subSkill: 'piani_prospettiva', icon: '⛰️',
    titleIt: 'Vicino e lontano', titleZh: '画里的空间层次（近大远小）',
    step1: {
      widget: 'order_steps',
      items: [
        { id: 'fg', labelIt: 'Primo piano (grande, in basso)', labelZh: '前景（靠下、画得大）' },
        { id: 'mid', labelIt: 'Secondo piano (medio)', labelZh: '中景（大小适中）' },
        { id: 'bg', labelIt: 'Sfondo (piccolo, lontano)', labelZh: '远景（靠近天空、画得小）' }
      ],
      correctOrder: ['fg', 'mid', 'bg'],
      promptIt: 'Ordina i piani di un paesaggio dal più VICINO a te al più LONTANO!',
      promptZh: '把风景画的层次从“离你最近”到“最远”排序！',
      hintIt: 'Le cose vicine sembrano più grandi!',
      hintZh: '近大远小，近处的花朵比远处的高山更显大！',
      explainIt: 'Così una pagina piatta diventa profonda come il mondo vero!',
      explainZh: '掌握近大远小，平平的纸立刻有了立体纵深感！'
    },
    step2: {
      widget: 'choice_cards', answer: 'smaller',
      options: [
        { id: 'bigger', labelIt: 'Più grande', labelZh: '更大' },
        { id: 'smaller', labelIt: 'Più piccolo', labelZh: '更小' },
        { id: 'same', labelIt: 'Sempre enorme', labelZh: '一样巨大' }
      ],
      promptIt: 'Per disegnare un albero molto lontano dietro le colline, lo disegni…?',
      promptZh: '想画一棵很远很远山坡上的小树，要画得……？',
      hintIt: 'Pensa a come vedi una macchina da lontano!',
      hintZh: '想想远处马路上的汽车看起来像什么大小？',
      explainIt: 'Più è lontano, più piccolo appare sul foglio!',
      explainZh: '越远越小，这就是透视魔法！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un paesaggio con un fiore grande vicino e montagne piccole lontane!', promptZh: '画一幅有近处大花朵、中间小房子和远处小山的风景画！' }
  },
  // Unit 8 — Grandi Maestri
  {
    lessonId: 'a3_07', seasonNumber: 1, unitId: 'u8_arte_mas', subject: 'arte', grade: 3,
    subSkill: 'mondrian_griglia', icon: '🟥',
    titleIt: 'Alla scoperta di Mondrian', titleZh: '蒙德里安的音乐格子',
    step1: {
      widget: 'mosaic_grid', minCells: 6, presetColors: ['#FF4B4B', '#FFC800', '#1CB0F6', '#FFFFFF'],
      promptIt: 'Crea la tua opera in stile Mondrian usando solo rosso, giallo, blu e bianco!',
      promptZh: '用蒙德里安最爱的红、黄、蓝和白色，创作至少 6 格几何节奏画！',
      hintIt: 'Lascia qualche tessera bianca per creare equilibrio!',
      hintZh: '别忘了留一点白色让画面呼吸哦！',
      explainIt: 'Piet Mondrian amava la musica jazz e le linee dritte!',
      explainZh: '蒙德里安觉得整齐的方块就像欢快的爵士乐！'
    },
    step2: {
      widget: 'choice_cards', answer: 'primary',
      options: [
        { id: 'primary', labelIt: 'Rosso, giallo e blu (primari)', labelZh: '红、黄、蓝（三原色）' },
        { id: 'pastel', labelIt: 'Solo rosa e marrone', labelZh: '只有粉色和棕色' },
        { id: 'gold', labelIt: 'Solo argento', labelZh: '只有银色' }
      ],
      promptIt: 'Quali 3 colori usava soprattutto Mondrian nei suoi quadri più famosi?',
      promptZh: '蒙德里安最有名的作品主要用了哪 3 种颜色？',
      hintIt: 'I tre colori primari puri!',
      hintZh: '是最纯净的三原色哦！',
      explainIt: 'Linee nere + bianco + tre colori primari = stile Mondrian!',
      explainZh: '这就是一眼能认出的经典蒙德里安风格！'
    },
    studio: { mode: 'free', promptIt: 'Traccia righe nere dritte e riempi solo 3 rettangoli di rosso, giallo e blu!', promptZh: '画几条直直的黑线，只挑 3 个格子涂红、黄、蓝！' }
  },
  {
    lessonId: 'a3_08', seasonNumber: 1, unitId: 'u8_arte_mas', subject: 'arte', grade: 3,
    subSkill: 'kandinsky_ritmo', icon: '🎯',
    titleIt: 'I cerchi di Kandinsky', titleZh: '康定斯基的色彩同心圆',
    step1: {
      widget: 'color_mixer', palette: ['red', 'yellow', 'blue'], target: 'green',
      promptIt: 'Kandinsky sentiva la musica nei colori! Crea il VERDE sereno per il tuo cerchio.',
      promptZh: '康定斯基觉得颜色会唱歌！调出安静的绿色画圆圈吧！',
      hintIt: 'Giallo + Blu = Verde.',
      hintZh: '黄色 + 蓝色 = 绿色！',
      explainIt: 'I colori concentrici vibrano come note musicali!',
      explainZh: '一圈圈彩圆像音乐一样轻轻荡开！'
    },
    step2: {
      widget: 'choice_cards', answer: 'abstract',
      options: [
        { id: 'photo', labelIt: 'Fotografia identica', labelZh: '一模一样的照片' },
        { id: 'abstract', labelIt: 'Arte astratta (forme e colori)', labelZh: '抽象艺术（纯形状与色彩）' },
        { id: 'map', labelIt: 'Cartina stradale', labelZh: '公路地图' }
      ],
      promptIt: 'Come si chiama l’arte fatta di cerchi, triangoli e colori senza disegnare oggetti reali?',
      promptZh: '不画具体的房子或苹果，只用图形和颜色表达情绪的画叫？',
      hintIt: 'Kandinsky è il papà dell’arte…',
      hintZh: '这种自由表达的风格叫“抽象艺术”！',
      explainIt: 'L’arte astratta lascia libera la tua immaginazione!',
      explainZh: '抽象画让每个人都能看到不同的故事！'
    },
    studio: { mode: 'free', promptIt: 'Disegna 4 cerchi uno dentro l’altro con i colori che suonano la tua canzone preferita!', promptZh: '画 4 个套在一起的彩色同心圆，画出你心情的旋律！' }
  },
  {
    lessonId: 'a3_09', seasonNumber: 1, unitId: 'u8_arte_mas', subject: 'arte', grade: 3,
    subSkill: 'chiaroscuro', icon: '🌓',
    titleIt: 'Luce e ombra: chiaroscuro', titleZh: '光与影的立体魔法',
    step1: {
      widget: 'choice_cards', answer: 'opposite',
      options: [
        { id: 'same', labelIt: 'Dallo stesso lato del sole', labelZh: '对着太阳的那一面' },
        { id: 'opposite', labelIt: 'Sul lato opposto alla luce', labelZh: '背对着光线的那一面' },
        { id: 'inside', labelIt: 'Non c’è mai ombra', labelZh: '永远没有影子' }
      ],
      predictFirst: true,
      promptIt: 'Se la luce colpisce una mela da sinistra, dove disegni l’ombra scura?',
      promptZh: '光线从左边照在一颗苹果上，暗部阴影应该画在哪一边？',
      hintIt: 'Dove non arriva il raggio di luce!',
      hintZh: '光照不到的那一边就是阴影哦！',
      explainIt: 'Il chiaroscuro trasforma un cerchio piatto in una sfera vera!',
      explainZh: '明暗对比让平平的圆一下变成立体苹果！'
    },
    step2: {
      widget: 'choice_cards', answer: 'sphere',
      options: [
        { id: 'flat', labelIt: 'Cerchio piatto', labelZh: '扁扁的纸片圆' },
        { id: 'sphere', labelIt: 'Una sfera 3D', labelZh: '鼓鼓的 3D 球体' },
        { id: 'square', labelIt: 'Un quadrato', labelZh: '正方形' }
      ],
      promptIt: 'Aggiungendo luce bianca da un lato e ombra scura dall’altro, un cerchio sembra…',
      promptZh: '给圆圈加上亮面和暗面，它看起来像什么？',
      hintIt: 'Come una palla o un pianeta!',
      hintZh: '就像一颗滚圆的球！',
      explainIt: 'Ecco il segreto del disegno tridimensionale!',
      explainZh: '你学会了立体素描最重要的秘密！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un’arancia o una luna con un lato chiaro e uno scuro!', promptZh: '画一颗亮面和暗面分明的橙子或月亮！' }
  },
  {
    lessonId: 'a3_10', seasonNumber: 1, unitId: 'u8_arte_mas', subject: 'arte', grade: 3,
    subSkill: 'leonardo_natura', icon: '🌿',
    titleIt: 'Il taccuino di Leonardo', titleZh: '达芬奇的自然观察本',
    step1: {
      widget: 'mirror_draw', color: '#58CC02', minPainted: 4,
      promptIt: 'Come Leonardo, disegna una foglia simmetrica (basta colorare a sinistra)!',
      promptZh: '像达芬奇一样仔细观察自然，在左边画半片树叶，对称生成另一半！',
      hintIt: 'Colora almeno 4 tessere verdi vicino alla linea centrale.',
      hintZh: '靠近中线点亮至少 4 个小格子！',
      explainIt: 'Leonardo riempiva taccuini di foglie, uccelli e macchine geniali!',
      explainZh: '达芬奇一边画画一边做科学笔记，好奇心满满！'
    },
    step2: {
      widget: 'choice_cards', answer: 'both',
      options: [
        { id: 'art_only', labelIt: 'Solo disegnatore', labelZh: '只喜欢画画' },
        { id: 'sci_only', labelIt: 'Solo scienziato', labelZh: '只做实验' },
        { id: 'both', labelIt: 'Artista, scienziato e inventore!', labelZh: '画家、科学家兼发明家！' }
      ],
      promptIt: 'Chi era Leonardo da Vinci?',
      promptZh: '达芬奇究竟是一位怎样的大师？',
      hintIt: 'Dipinse la Gioconda e progettò macchine volanti!',
      hintZh: '他既画了《蒙娜丽莎》，又设计了飞行器！',
      explainIt: 'La curiosità unisce Arte, Scienza e Matematica!',
      explainZh: '好奇心把艺术、科学和数学连成了一个闪闪发光的世界！'
    },
    studio: { mode: 'mirror', promptIt: 'Disegna un’invenzione volante simmetrica nel tuo taccuino!', promptZh: '用镜像画笔在你的笔记上发明一台对称飞行器！' }
  },
  {
    lessonId: 'a3_11', seasonNumber: 1, unitId: 'u8_arte_mas', subject: 'arte', grade: 3,
    subSkill: 'architettura_italia', icon: '🏛️',
    titleIt: 'Forme d’Italia', titleZh: '意大利建筑里的几何宝藏',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Colosseo (Roma)', right: 'Archi e forma ovale' },
        { left: 'Torre di Pisa', right: 'Cilindro inclinato' },
        { left: 'Piramidi', right: 'Triangoli verso il cielo' },
        { left: 'Cupola del Duomo', right: 'Mezza sfera maestosa' }
      ],
      promptIt: 'Scopri quale forma geometrica si nasconde in ogni monumento!',
      promptZh: '找找意大利和世界名建筑里藏着哪些几何形状！',
      hintIt: 'Guarda la silhouette di ogni edificio.',
      hintZh: '想象一下它们远看时的外轮廓！',
      explainIt: 'Gli architetti sono grandi artisti della geometria!',
      explainZh: '建筑师都是了不起的几何艺术家！'
    },
    step2: {
      widget: 'choice_cards', answer: 'arch',
      options: [
        { id: 'arch', labelIt: 'L’arco tondo', labelZh: '圆圆的拱门（Arco）' },
        { id: 'zigzag', labelIt: 'Un filo di carta', labelZh: '细细的纸条' },
        { id: 'cloud', labelIt: 'Una nuvola', labelZh: '一朵白云' }
      ],
      promptIt: 'Quale forma rende i ponti e gli acquedotti romani fortissimi ancora oggi?',
      promptZh: '古罗马的桥梁和斗兽场为什么能稳固屹立两千年？',
      hintIt: 'La curva distribuisce il peso ai lati!',
      hintZh: '弯曲的拱形把重量稳稳分散到两边！',
      explainIt: 'L’arco romano è un capolavoro di ingegneria e bellezza!',
      explainZh: '拱形既优雅又超级结实！'
    },
    studio: { mode: 'free', promptIt: 'Disegna il tuo castello o ponte magico con tanti archi!', promptZh: '画一座拥有漂亮拱门的意大利风魔法桥或城堡！' }
  }
];
