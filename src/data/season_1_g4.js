/**
 * Season 1+ — Grade 4 Leap Expansion (16 lessons, opt-in via Parent Corner switch)
 * Includes everyday division, big numbers, decimals, area vs perimeter, Grade 4 logic/science/art.
 */

export const SEASON_1_G4_UNITS = [
  {
    unitId: 'u9_math_g4',
    subject: 'matematica',
    grade: 4,
    isGrade4Extension: true,
    titleIt: '4ª · Grandi Numeri, Area e Divisione',
    titleZh: '四年级跃升 · 大数、小数、面积与生活除法'
  },
  {
    unitId: 'u10_logic_g4',
    subject: 'logica',
    grade: 4,
    isGrade4Extension: true,
    titleIt: '4ª · Deduzione Avanzata',
    titleZh: '四年级跃升 · 进阶推理与条件判断'
  },
  {
    unitId: 'u11_sci_g4',
    subject: 'scienze',
    grade: 4,
    isGrade4Extension: true,
    titleIt: '4ª · Energia e Trasformazioni',
    titleZh: '四年级跃升 · 能量与物质变化'
  },
  {
    unitId: 'u12_arte_g4',
    subject: 'arte',
    grade: 4,
    isGrade4Extension: true,
    titleIt: '4ª · Complementari e Rinascimento',
    titleZh: '四年级跃升 · 互补色与文艺复兴美学'
  }
];

export const SEASON_1_G4_LESSONS = [
  // ================= MATEMATICA 4ª (7 lessons) =================
  {
    lessonId: 'm4_01', seasonNumber: 1, unitId: 'u9_math_g4', subject: 'matematica', grade: 4,
    subSkill: 'grandi_numeri_4', icon: '🏔️',
    titleIt: 'Numeri oltre il 10.000', titleZh: '迈入万级大数世界',
    step1: {
      widget: 'choice_cards', answer: '34020',
      options: [
        { id: '3420', labelIt: '3.420', labelZh: '3.420' },
        { id: '34020', labelIt: '34.020', labelZh: '34.020' },
        { id: '30420', labelIt: '30.420', labelZh: '30.420' }
      ],
      promptIt: 'Come si scrive “trentaquattromila e venti”?',
      promptZh: '意大利语大数 “trentaquattromila e venti” 怎么写？',
      hintIt: '34 mila = 34.000, poi aggiungi 20!',
      hintZh: '34 个千就是 34.000，再加 20！',
      explainIt: '34.020! Lo zero nelle centinaia tiene il posto!',
      explainZh: '大数只要按“千”分组就超清晰：34.020！'
    },
    step2: {
      widget: 'keypad', target: 10000, displayPrompt: '9.950 + 50 = ?',
      promptIt: 'Completa la decina di migliaia: 9.950 + 50 = ?',
      promptZh: '跨向一万大关：9.950 + 50 等于多少？',
      hintIt: '50 + 50 = 100, poi 9.900 + 100!',
      hintZh: '先加出 100，再和 9.900 相加！',
      explainIt: 'Benvenuta nel club del 10.000!',
      explainZh: '成功抵达 10.000！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un grande numero con le case delle Migliaia (k) e delle Unità!', promptZh: '画出“千级小屋”和“个级小屋”，写下一个 5 位数！' }
  },
  {
    lessonId: 'm4_02', seasonNumber: 1, unitId: 'u9_math_g4', subject: 'matematica', grade: 4,
    subSkill: 'divisione_vita_4', icon: '🍓',
    titleIt: 'Distribuire in parti uguali', titleZh: '生活里的平均分（4年级）',
    step1: {
      widget: 'keypad', target: 6, displayPrompt: '24 ÷ 4 = ?',
      promptIt: 'Dividi 24 fragole in 4 cestini uguali: quante fragole in ogni cestino?',
      promptZh: '把 24 颗草莓平均装进 4 个篮子，每篮几颗？',
      hintIt: 'Pensa alla tabellina del 4: 4 × ? = 24.',
      hintZh: '倒着用乘法想：4 × 几 = 24？',
      explainIt: 'Brava! 24 ÷ 4 = 6 perché 6 × 4 = 24!',
      explainZh: '乘法是除法的好帮手：24 ÷ 4 = 6！'
    },
    step2: {
      widget: 'choice_cards', answer: '8',
      options: [
        { id: '6', labelIt: '6 conchiglie', labelZh: '6 枚' },
        { id: '8', labelIt: '8 conchiglie', labelZh: '8 枚' },
        { id: '9', labelIt: '9 conchiglie', labelZh: '9 枚' }
      ],
      promptIt: '32 conchiglie divise tra 4 amici in parti uguali. Quante ciascuno?',
      promptZh: '32 枚贝壳平均分给 4 个好朋友，每人几枚？',
      hintIt: '4 × 8 = 32!',
      hintZh: '想 4 的乘法表：4 × 8 = 32！',
      explainIt: 'Perfetto! 8 conchiglie a testa!',
      explainZh: '每人正好 8 枚，公平极了！'
    },
    studio: { mode: 'free', promptIt: 'Disegna 12 caramelle divise in parti uguali tra 3 amici!', promptZh: '画出把 12 颗糖果平均分给 3 个小朋友的过程！' }
  },
  {
    lessonId: 'm4_03', seasonNumber: 1, unitId: 'u9_math_g4', subject: 'matematica', grade: 4,
    subSkill: 'divisione_resto_4', icon: '🎁',
    titleIt: 'Divisione e resto pratico', titleZh: '装盒还剩几块？（余数）',
    step1: {
      widget: 'choice_cards', answer: '3_r2',
      options: [
        { id: '3_r0', labelIt: '3 scatole, resto 0', labelZh: '3 盒，剩 0 块' },
        { id: '3_r2', labelIt: '3 scatole, resto 2', labelZh: '3 盒，剩 2 块' },
        { id: '4_r1', labelIt: '4 scatole, resto 1', labelZh: '4 盒，剩 1 块' }
      ],
      promptIt: 'Hai 14 dolcetti. Ogni scatola ne contiene 4. Quante scatole riempi e quanti ne avanzano?',
      promptZh: '14 块小蛋糕，每盒装 4 块，能装满几盒？还剩几块？',
      hintIt: '3 × 4 = 12, e da 12 a 14 restano 2!',
      hintZh: '3 盒用掉 12 块，还剩 14 − 12 = 2 块！',
      explainIt: '14 ÷ 4 = 3 con resto 2! I 2 rimasti ce li mangiamo!',
      explainZh: '装满 3 盒余 2 块，多出来的两块正好当试吃！'
    },
    step2: {
      widget: 'keypad', target: 3, displayPrompt: '23 ÷ 5 → resto ?',
      promptIt: 'Dividi 23 matite in astucci da 5. Quante matite AVANZANO (il resto)?',
      promptZh: '23 支铅笔每 5 支装一袋，装完后还剩下几支？',
      hintIt: '4 × 5 = 20. Quanto manca per arrivare a 23?',
      hintZh: '4 袋用了 20 支，23 − 20 = ?',
      explainIt: 'Resto = 3! Sempre più piccolo del divisore (5).',
      explainZh: '余数是 3！记得余数永远比除数小哦！'
    },
    studio: { mode: 'free', promptIt: 'Disegna 14 biscotti cerchiando gruppi da 4 e colorando i 2 di resto!', promptZh: '画 14 块饼干，每 4 块圈一圈，标出多出来的 2 块！' }
  },
  {
    lessonId: 'm4_04', seasonNumber: 1, unitId: 'u9_math_g4', subject: 'matematica', grade: 4,
    subSkill: 'numeri_decimali_4', icon: '🪙',
    titleIt: 'I numeri con la virgola', titleZh: '小数点与十分位',
    step1: {
      widget: 'choice_cards', answer: '0,5',
      options: [
        { id: '0,5', labelIt: '0,5', labelZh: '0,5' },
        { id: '5,0', labelIt: '5,0', labelZh: '5,0' },
        { id: '0,05', labelIt: '0,05', labelZh: '0,05' }
      ],
      promptIt: 'Come si scrive la metà di 1 euro (50 centesimi) come numero decimale?',
      promptZh: '1 欧元的一半（50 欧分）写成小数是多少？',
      hintIt: 'Zero euro virgola cinque decimi!',
      hintZh: '0 欧元零 5 角，意大利语用逗号表示小数点！',
      explainIt: '0,5 = 5/10 = 1/2! Frazioni e decimali sono fratelli!',
      explainZh: '0,5 就是 1/2！小数和分数其实是好兄弟！'
    },
    step2: {
      widget: 'euro_tray', priceCents: 175, paidCents: 300, targetCents: 125,
      promptIt: 'Un libro costa €1,75 e paghi €3,00. Prepara il resto di €1,25!',
      promptZh: '小册子卖 €1,75，付了 €3,00，找零 €1,25 怎么凑？',
      hintIt: '€1 + 20c + 5c = €1,25!',
      hintZh: '点 €1 + 20c + 5c 凑出 €1,25！',
      explainIt: 'Resto decimale perfetto: €1,25!',
      explainZh: '小数找零 €1,25 完全正确！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un righello magico con i millimetri e i decimali 0,5 e 1,5!', promptZh: '画一把标有 0,5 和 1,5 的魔法尺子！' }
  },
  {
    lessonId: 'm4_05', seasonNumber: 1, unitId: 'u9_math_g4', subject: 'matematica', grade: 4,
    subSkill: 'perimetro_vs_area_4', icon: '🟩',
    titleIt: 'Perimetro vs Area', titleZh: '周长和面积别搞混！',
    step1: {
      widget: 'grid_tap', targets: ['1,1', '2,1', '1,2', '2,2'], mode: 'flower',
      promptIt: 'Colora un quadrato 2×2 (4 caselle) al centro per scoprire la sua AREA!',
      promptZh: '在网格中间点亮一个 2×2 的正方形（4 格），直观感受“面积”！',
      hintIt: 'Tocca (X:2,Y:2), (X:3,Y:2), (X:2,Y:3), (X:3,Y:3).',
      hintZh: '把 (2,2)、(3,2)、(2,3)、(3,3) 这 4 格填满！',
      explainIt: 'L’area misura lo spazio DENTRO (4 quadretti)!',
      explainZh: '周长是围一圈的长度，面积是里面铺满多少格！'
    },
    step2: {
      widget: 'keypad', target: 15, displayPrompt: 'Area = 5 × 3',
      promptIt: 'Un tappeto rettangolare ha 5 file da 3 quadretti. Qual è la sua AREA?',
      promptZh: '一块地毯有 5 行、每行 3 块方砖，它的面积是多少块？',
      hintIt: 'Area del rettangolo = base × altezza = 5 × 3!',
      hintZh: '长方形面积 = 长 × 宽！',
      explainIt: '5 × 3 = 15 quadretti!',
      explainZh: '面积是 15 块方砖，而周长是 16 哦！'
    },
    studio: { mode: 'free', promptIt: 'Disegna su una griglia due figure diverse che hanno entrambe AREA = 6 quadretti!', promptZh: '画出两个形状不同、但里面都是 6 格面积的图形！' }
  },
  {
    lessonId: 'm4_06', seasonNumber: 1, unitId: 'u9_math_g4', subject: 'matematica', grade: 4,
    subSkill: 'frazione_di_numero_4', icon: '🍫',
    titleIt: 'La frazione di un numero', titleZh: '求一个数的几分之几',
    step1: {
      widget: 'keypad', target: 5, displayPrompt: '1/4 di 20 = ?',
      promptIt: 'Hai 20 caramelle e ne dai 1/4 a Mochi. Quante caramelle riceve Mochi?',
      promptZh: '有 20 颗糖果，把它的 1/4 送给 Mochi，是几颗？',
      hintIt: 'Dividi 20 in 4 parti uguali: 20 ÷ 4!',
      hintZh: '平均分成 4 份，取 1 份：20 ÷ 4！',
      explainIt: '1/4 di 20 = 5 caramelle!',
      explainZh: '20 的 1/4 正好是 5 颗！'
    },
    step2: {
      widget: 'keypad', target: 12, displayPrompt: '3/4 di 16 = ?',
      promptIt: 'Ora trova 3/4 di 16 stelle!',
      promptZh: '进阶：16 颗星星的 3/4 是几颗？',
      hintIt: 'Prima 16 ÷ 4 = 4 (un quarto), poi 4 × 3 = 12!',
      hintZh: '先除以分母 4 得 4，再乘分子 3 得 12！',
      explainIt: 'Perfetto! Dividi per il denominatore e moltiplica per il numeratore!',
      explainZh: '先除后乘，轻松搞定四年级核心难点！'
    },
    studio: { mode: 'free', promptIt: 'Disegna 12 bottoni e colora 2/3 di azzurro!', promptZh: '画 12 颗纽扣，把其中的 2/3 涂成蓝色！' }
  },
  {
    lessonId: 'm4_07', seasonNumber: 1, unitId: 'u9_math_g4', subject: 'matematica', grade: 4,
    subSkill: 'invalsi_g4', icon: '🏆',
    titleIt: 'Sfida INVALSI 4ª', titleZh: '四年级综合思维闯关',
    step1: {
      widget: 'choice_cards', answer: '150',
      options: [
        { id: '120', labelIt: '€1,20', labelZh: '€1,20' },
        { id: '150', labelIt: '€1,50', labelZh: '€1,50' },
        { id: '250', labelIt: '€2,50', labelZh: '€2,50' }
      ],
      promptIt: 'Compri 2 quaderni da €1,75 ciascuno e paghi €5,00. Quanto resto ricevi?',
      promptZh: '买 2 本 €1,75 的笔记本，付了 €5,00，应找回多少钱？',
      hintIt: '1,75 + 1,75 = €3,50. Poi da €3,50 a €5,00!',
      hintZh: '先算总价 €1,75 × 2 = €3,50，再算找零！',
      explainIt: 'Bravissima! €5,00 − €3,50 = €1,50!',
      explainZh: '两步小数综合题满分！'
    },
    step2: {
      widget: 'choice_cards', answer: '24',
      options: [
        { id: '16', labelIt: '16 metri', labelZh: '16 米' },
        { id: '20', labelIt: '20 metri', labelZh: '20 米' },
        { id: '24', labelIt: '24 metri', labelZh: '24 米' }
      ],
      promptIt: 'Un giardino quadrato ha area di 36 m². Qual è il suo perimetro?',
      promptZh: '一个正方形花园面积是 36 平方米，它的周长是多少米？',
      hintIt: 'Che numero × se stesso fa 36? (6 m!). Poi 6 × 4.',
      hintZh: '谁乘自己等于 36？（6 米！），周长就是 6 × 4！',
      explainIt: 'Ragionamento da campionessa: lato 6 m → perimetro 24 m!',
      explainZh: '反向推理太厉害了：边长 6 米 → 周长 24 米！'
    },
    studio: { mode: 'free', promptIt: 'Progetta un piccolo parco quadrato 6×6 con fiori, laghetto e sentiero!', promptZh: '在纸上设计一座 6×6 的迷你正方形公园！' }
  },

  // ================= LOGICA 4ª (3 lessons) =================
  {
    lessonId: 'l4_01', seasonNumber: 1, unitId: 'u10_logic_g4', subject: 'logica', grade: 4,
    subSkill: 'deduzione_multipla_4', icon: '🗝️',
    titleIt: 'Indizi incrociati', titleZh: '多线索交叉推理',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Chi è arrivato 1°?', right: 'Lumi (non è 2ª né 3ª)' },
        { left: 'Chi è arrivato 2°?', right: 'Mochi (subito dopo Lumi)' },
        { left: 'Chi è arrivato 3°?', right: 'Civetta (ultima in arrivo)' }
      ],
      promptIt: 'Risolvi la classifica incrociando tutti gli indizi!',
      promptZh: '根据三条排除线索排出名次！',
      hintIt: 'Lumi → Mochi → Civetta.',
      hintZh: '顺着排除法一下就确定啦！',
      explainIt: 'Deduce con calma come una vera investigatrice!',
      explainZh: '排除法推理稳准狠！'
    },
    step2: {
      widget: 'choice_cards', answer: 'tue',
      options: [
        { id: 'mon', labelIt: 'Lunedì', labelZh: '星期一' },
        { id: 'tue', labelIt: 'Martedì', labelZh: '星期二' },
        { id: 'wed', labelIt: 'Mercoledì', labelZh: '星期三' }
      ],
      promptIt: 'Se dopodomani è giovedì, che giorno è oggi?',
      promptZh: '如果后天是星期四，那么今天是星期几？',
      hintIt: 'Torna indietro di 2 giorni da giovedì!',
      hintZh: '从星期四往前倒推两天！',
      explainIt: 'Giovedì → Mercoledì (domani) → Martedì (oggi)!',
      explainZh: '倒推法清楚明白：今天是星期二！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un podio Olimpico con 3 mascotte e scrivi un indovinello per indovinare chi è 1°!', promptZh: '画一个领奖台，写一个谜语让家人猜谁是冠军！' }
  },
  {
    lessonId: 'l4_02', seasonNumber: 1, unitId: 'u10_logic_g4', subject: 'logica', grade: 4,
    subSkill: 'probabilita_frazioni_4', icon: '🎯',
    titleIt: 'Probabilità come frazione', titleZh: '用分数算可能性',
    step1: {
      widget: 'choice_cards', answer: '2/6',
      options: [
        { id: '1/6', labelIt: '1 su 6 (1/6)', labelZh: '6 分之 1' },
        { id: '2/6', labelIt: '2 su 6 (2/6)', labelZh: '6 分之 2' },
        { id: '4/6', labelIt: '4 su 6 (4/6)', labelZh: '6 分之 4' }
      ],
      promptIt: 'Nel sacchetto ci sono 4 biglie rosse e 2 blu. Che probabilità ha una biglia BLU?',
      promptZh: '袋子里有 4 颗红珠、2 颗蓝珠。摸到蓝珠的概率用分数怎么写？',
      hintIt: 'Casi favorevoli (2 blu) su casi totali (6 biglie)!',
      hintZh: '分子是蓝珠数量 2，分母是总数量 6！',
      explainIt: '2/6 = 1/3 di probabilità! Matematica e scienza unite!',
      explainZh: '答对了！概率也可以精确写成 2/6！'
    },
    step2: {
      widget: 'choice_cards', answer: '3/6',
      options: [
        { id: '2/6', labelIt: '2/6', labelZh: '2/6' },
        { id: '3/6', labelIt: '3/6 (la metà!)', labelZh: '3/6（一半！）' },
        { id: '5/6', labelIt: '5/6', labelZh: '5/6' }
      ],
      promptIt: 'Lanci un dado da 1 a 6. Qual è la probabilità che esca un numero PARI (2, 4, 6)?',
      promptZh: '掷一颗六面骰子，掷出偶数（2、4、6）的概率是多少？',
      hintIt: 'Ci sono 3 numeri pari su 6 facce!',
      hintZh: '6 面里有 3 面是偶数哦！',
      explainIt: '3/6 = 1/2! Esattamente cinquanta e cinquanta!',
      explainZh: '正好有一半的机会！'
    },
    studio: { mode: 'free', promptIt: 'Disegna una ruota della fortuna equa divisa in 4 spicchi!', promptZh: '画一个公平的四等分幸运大转盘！' }
  },
  {
    lessonId: 'l4_03', seasonNumber: 1, unitId: 'u10_logic_g4', subject: 'logica', grade: 4,
    subSkill: 'pensiero_condizionale_4', icon: '🌿',
    titleIt: 'Se… allora…', titleZh: '如果…那么… 逻辑推理',
    step1: {
      widget: 'choice_cards', answer: 'wet',
      options: [
        { id: 'wet', labelIt: 'La strada si bagna', labelZh: '路面会变湿' },
        { id: 'snow', labelIt: 'Appare un arcobaleno sicuro', labelZh: '一定出现彩虹' },
        { id: 'dry', labelIt: 'Diventa tutto deserto', labelZh: '地面全干了' }
      ],
      promptIt: 'Regola: “Se piove, allora la strada si bagna.” Oggi piove forte. Cosa possiamo dedurre?',
      promptZh: '规则：“如果下雨，地面就会湿。”今天下了大雨，一定能推出什么？',
      hintIt: 'Segui la freccia logica dalla causa all’effetto!',
      hintZh: '沿着“如果→那么”的箭头推一步！',
      explainIt: 'Ottima deduzione logica!',
      explainZh: '严谨的逻辑推理！'
    },
    step2: {
      widget: 'choice_cards', answer: 'maybe',
      options: [
        { id: 'sure_rain', labelIt: 'È sicuro che ha piovuto', labelZh: '一定是下雨了' },
        { id: 'maybe', labelIt: 'Forse ha piovuto… o forse hanno lavato la strada!', labelZh: '可能下雨，也可能是洒水车！' }
      ],
      promptIt: 'Attenta alla trappola! La strada è bagnata. Siamo SICURI che abbia piovuto?',
      promptZh: '小心逻辑陷阱！看到地面湿了，就“一定”是下雨了吗？',
      hintIt: 'Esistono altri modi per bagnare la strada!',
      hintZh: '想想还有什么原因会让马路变湿？',
      explainIt: 'Pensiero critico eccezionale: cerca sempre altre spiegazioni!',
      explainZh: '超级厉害的批判性思维！永远多想一种可能！'
    },
    studio: { mode: 'free', promptIt: 'Disegna due motivi diversi per cui un gatto può avere il muso bagnato!', promptZh: '画出小猫嘴巴湿漉漉的两种可能原因！' }
  },

  // ================= SCIENZE 4ª (3 lessons) =================
  {
    lessonId: 's4_01', seasonNumber: 1, unitId: 'u11_sci_g4', subject: 'scienze', grade: 4,
    subSkill: 'forme_energia_4', icon: '⚡',
    titleIt: 'Le forme di energia', titleZh: '会变身的能量魔法',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Pannello solare', right: 'Energia luminosa → elettrica' },
        { left: 'Pala eolica', right: 'Energia del vento → elettrica' },
        { left: 'Cibo che mangiamo', right: 'Energia chimica → movimento' }
      ],
      promptIt: 'Scopri come si trasforma l’energia!',
      promptZh: '连线看看能量是怎么变身的！',
      hintIt: 'L’energia non scompare mai, cambia solo vestito!',
      hintZh: '能量不会消失，只会从一种变成另一种！',
      explainIt: 'Il vento, il sole e il cibo ci fanno muovere!',
      explainZh: '太阳能、风能和食物能量都在推动世界！'
    },
    step2: {
      widget: 'choice_cards', answer: 'renew',
      options: [
        { id: 'renew', labelIt: 'Sole e vento (rinnovabili)', labelZh: '阳光和风（可再生）' },
        { id: 'coal', labelIt: 'Solo carbone', labelZh: '只能烧煤炭' }
      ],
      promptIt: 'Quali energie pulite non finiscono mai e proteggono il pianeta?',
      promptZh: '哪一种清洁能源取之不尽，最保护地球？',
      hintIt: 'Splende e soffia ogni giorno!',
      hintZh: '大自然每天都在免费送给我们！',
      explainIt: 'Le energie rinnovabili aiutano il futuro della Terra!',
      explainZh: '清洁能源是地球的绿色守护神！'
    },
    studio: { mode: 'free', promptIt: 'Disegna una casa ecologica del futuro con pannelli solari e un piccolo giardino sul tetto!', promptZh: '画一座装有太阳能板和屋顶花园的未来环保小屋！' }
  },
  {
    lessonId: 's4_02', seasonNumber: 1, unitId: 'u11_sci_g4', subject: 'scienze', grade: 4,
    subSkill: 'ecosistemi_4', icon: '🌳',
    titleIt: 'Equilibrio ecologico', titleZh: '生态系统的神奇平衡',
    step1: {
      widget: 'choice_cards', answer: 'more_rabbits',
      options: [
        { id: 'more_rabbits', labelIt: 'Troppi conigli mangerebbero tutta l’erba', labelZh: '兔子太多可能会吃光青草' },
        { id: 'nothing', labelIt: 'Non cambia assolutamente nulla', labelZh: '完全没有任何变化' }
      ],
      predictFirst: true,
      promptIt: 'In un bosco spariscono improvvisamente tutte le volpi. Cosa può succedere?',
      promptZh: '如果森林里的狐狸突然全都不见了，可能会发生什么？',
      hintIt: 'Ogni anello della catena alimentare protegge l’equilibrio!',
      hintZh: '食物链里每一个角色都相互制约哦！',
      explainIt: 'Tutti gli esseri viventi sono collegati come fili di una rete!',
      explainZh: '生态平衡就像一张精密的大网！'
    },
    step2: {
      widget: 'choice_cards', answer: 'camouflage',
      options: [
        { id: 'camouflage', labelIt: 'Mimetismo per nascondersi', labelZh: '保护色伪装' },
        { id: 'wifi', labelIt: 'Connessione Wi-Fi', labelZh: '连接 Wi-Fi' }
      ],
      promptIt: 'Perché il camaleonte cambia colore o l’insetto stecco sembra un rametto?',
      promptZh: '变色龙变色、竹节虫长得像树枝，这是什么生存智慧？',
      hintIt: 'Confonde i predatori tra foglie e rami!',
      hintZh: '躲在树枝里不容易被天敌发现！',
      explainIt: 'Il mimetismo è un superpotere evolutivo!',
      explainZh: '大自然里的伪装大师！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un animale mimetizzato tra le foglie verdi!', promptZh: '画一只藏在树叶里“隐身”的小动物！' }
  },
  {
    lessonId: 's4_03', seasonNumber: 1, unitId: 'u11_sci_g4', subject: 'scienze', grade: 4,
    subSkill: 'trasformazioni_4', icon: '⚗️',
    titleIt: 'Fisico o chimico?', titleZh: '物理变化 vs 化学变化',
    step1: {
      widget: 'choice_cards', answer: 'chem',
      options: [
        { id: 'phys', labelIt: 'Trasformazione fisica (torna come prima)', labelZh: '物理变化（还能变回来）' },
        { id: 'chem', labelIt: 'Trasformazione chimica (nuova sostanza!)', labelZh: '化学变化（变成新物质！）' }
      ],
      predictFirst: true,
      promptIt: 'Cuoci la pasta della torta in forno: puoi farla tornare farina e uova?',
      promptZh: '把面团烤成香喷喷的蛋糕后，还能变回面粉和鸡蛋吗？',
      hintIt: 'Non si può tornare indietro: è nata una sostanza nuova!',
      hintZh: '不能逆转啦，它已经变成了全新的东西！',
      explainIt: 'Cucinare una torta è vera chimica!',
      explainZh: '烤蛋糕就是家里最美味的化学变化！'
    },
    step2: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Piegare un foglio', right: 'Fisica' },
        { left: 'Ghiaccio che si scioglie', right: 'Fisica' },
        { left: 'Ferro che arrugginisce', right: 'Chimica' }
      ],
      promptIt: 'Distingui le trasformazioni fisiche e chimiche!',
      promptZh: '把物理变化和化学变化分类连线！',
      hintIt: 'La ruggine è una sostanza nuova.',
      hintZh: '铁生锈变成了新物质哦！',
      explainIt: 'Ora pensi come una chimica junior!',
      explainZh: '你已经分清物理和化学变化啦！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un esperimento di cucina (es. pane che lievita o ghiacciolo che si scioglie)!', promptZh: '画一个厨房里的科学小实验！' }
  },

  // ================= ARTE 4ª (3 lessons) =================
  {
    lessonId: 'a4_01', seasonNumber: 1, unitId: 'u12_arte_g4', subject: 'arte', grade: 4,
    subSkill: 'colori_complementari_4', icon: '🌈',
    titleIt: 'Colori complementari', titleZh: '最抢眼的互补色魔法',
    step1: {
      widget: 'match_pairs',
      pairs: [
        { left: 'Rosso', right: 'Verde (contrasto massimo!)' },
        { left: 'Blu', right: 'Arancione' },
        { left: 'Giallo', right: 'Viola' }
      ],
      promptIt: 'Abbina ogni colore primario al suo opposto complementare!',
      promptZh: '把每种原色和色轮对面的“互补色”连在一起！',
      hintIt: 'Van Gogh adorava il contrasto tra blu e arancione!',
      hintZh: '梵高超喜欢把蓝色星空和黄色/橙色星光放一起！',
      explainIt: 'I complementari messi vicini brillano il doppio!',
      explainZh: '互补色放在一起，会彼此衬托得超级鲜亮！'
    },
    step2: {
      widget: 'choice_cards', answer: 'purple',
      options: [
        { id: 'green', labelIt: 'Verde', labelZh: '绿色' },
        { id: 'purple', labelIt: 'Viola', labelZh: '紫色' },
        { id: 'orange', labelIt: 'Arancione', labelZh: '橙色' }
      ],
      promptIt: 'Quale colore fa brillare al massimo un sole GIALLO?',
      promptZh: '什么背景色能让一颗金黄色的太阳显得最闪耀？',
      hintIt: 'È il suo opposto sulla ruota dei colori: Blu + Rosso!',
      hintZh: '色环上黄色的对面就是红+蓝调出来的紫色！',
      explainIt: 'Giallo e Viola sono una coppia magnetica!',
      explainZh: '黄紫互补，视觉冲击力满分！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un quadro stile Van Gogh usando solo due colori complementari!', promptZh: '用一对互补色画一幅梵高风漩涡星空或向日葵！' }
  },
  {
    lessonId: 'a4_02', seasonNumber: 1, unitId: 'u12_arte_g4', subject: 'arte', grade: 4,
    subSkill: 'rinascimento_prospettiva_4', icon: '🏰',
    titleIt: 'Prospettiva centrale', titleZh: '文艺复兴的消失点透视',
    step1: {
      widget: 'mirror_draw', color: '#1CB0F6', minPainted: 5,
      promptIt: 'Disegna una piazza del Rinascimento simmetrica a partire dal lato sinistro!',
      promptZh: '在左边画出半座对称的文艺复兴广场或教堂穹顶！',
      hintIt: 'Crea un arco o una facciata ordinata con almeno 5 blocchi.',
      hintZh: '靠近中线点亮至少 5 个格子！',
      explainIt: 'Nel Rinascimento Brunelleschi scoprì la prospettiva matematica!',
      explainZh: '文艺复兴大师用数学比例画出了惊人的立体空间！'
    },
    step2: {
      widget: 'choice_cards', answer: 'vanish',
      options: [
        { id: 'vanish', labelIt: 'Punto di fuga all’orizzonte', labelZh: '地平线上的“消失点”' },
        { id: 'sun', labelIt: 'Sotto il tavolo', labelZh: '桌子底下' }
      ],
      promptIt: 'Quando guardi un viale lungo e dritto, dove sembrano incontrarsi le due file di alberi?',
      promptZh: '沿着一条笔直的林荫大道望去，两排大树最后好像汇聚在哪里？',
      hintIt: 'È un punto lontano sulla linea dell’orizzonte!',
      hintZh: '远方地平线上那个神奇的小点叫“消失点”！',
      explainIt: 'Il punto di fuga unisce matematica e arte in modo perfetto!',
      explainZh: '消失点正是数学与艺术最迷人的交汇！'
    },
    studio: { mode: 'mirror', promptIt: 'Disegna un viale alberato che porta verso un punto di fuga centrale!', promptZh: '用镜像画笔画出一条通向远方消失点的对称林荫大道！' }
  },
  {
    lessonId: 'a4_03', seasonNumber: 1, unitId: 'u12_arte_g4', subject: 'arte', grade: 4,
    subSkill: 'ritratto_geometrico_4', icon: '🧑‍🎨',
    titleIt: 'Ritratto geometrico', titleZh: '几何像素创意肖像',
    step1: {
      widget: 'mosaic_grid', minCells: 10, presetColors: ['#FF9600', '#1CB0F6', '#FF4B8B', '#3C3C3C'],
      promptIt: 'Crea un ritratto buffo o un robot-mascotte riempiendo almeno 10 tessere!',
      promptZh: '在 6×6 像素画板上用至少 10 块色块创作一幅可爱几何肖像！',
      hintIt: 'Due occhi in alto, naso al centro e sorriso in basso!',
      hintZh: '上面画两只眼睛，中间点个小鼻子，下面画大大的微笑！',
      explainIt: 'Da Picasso ai pixel dei videogiochi: la geometria è arte!',
      explainZh: '从毕加索到现代像素画，几何一直在创造惊喜！'
    },
    step2: {
      widget: 'choice_cards', answer: 'cubismo',
      options: [
        { id: 'cubismo', labelIt: 'Cubismo (Picasso)', labelZh: '立体主义（毕加索）' },
        { id: 'photo', labelIt: 'Fotografia classica', labelZh: '黑白证件照' }
      ],
      promptIt: 'Quale movimento scompone volti e oggetti in triangoli, quadrati e cubi?',
      promptZh: '把人脸和物体拆解成三角形、方块和多角度拼贴的艺术流派是？',
      hintIt: 'Contiene la parola “cubo”!',
      hintZh: '名字里藏着“立方体 Cubo”哦！',
      explainIt: 'Fantastica artista del XXI secolo!',
      explainZh: '你已经是一位小小艺术鉴赏家啦！'
    },
    studio: { mode: 'free', promptIt: 'Disegna un autoritratto buffo usando SOLO cerchi, triangoli e rettangoli!', promptZh: '只用圆形、三角形和长方形，给自己画一幅创意自画像！' }
  }
];
