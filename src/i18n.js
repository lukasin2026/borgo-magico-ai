/**
 * Bilingual Dictionary & Helpers (Default: Italian, 1-tap toggle IT / IT+ZH / ZH)
 * Authentic Italian Classe 3ª Primaria math vocabulary throughout.
 */

export const DICT = {
  it: {
    appTitle: 'Borgo Magico AI',
    appSubtitle: 'Matematica, Coding e Apprendista AI',
    homeBtn: 'Mappa',
    acornsLabel: 'Ghiande Stella',
    soundOn: 'Audio ON',
    soundOff: 'Audio OFF',
    musicOn: 'Musica ON',
    musicOff: 'Musica OFF',
    ttsOn: 'Voce ON',
    ttsOff: 'Voce OFF',
    parentBtn: 'Genitori',
    langIt: 'IT',
    langBoth: '双语',
    langZh: '中文',

    // Onboarding
    onboardTitle: 'Benvenuta a Borgo Magico AI!',
    onboardLead: 'Scegli il tuo piccolo apprendista AI: all’inizio è un po’ pasticcione, sarai tu la sua Maestra insegnandogli la matematica con i blocchi e tanti esempi!',
    petLumiName: 'Lumi la Volpina',
    petLumiDesc: 'Curiosa e vivace, adora esplorare le stelle e imparare le tabelline con te.',
    petMochiName: 'Mochi la Gattina',
    petMochiDesc: 'Dolce e attenta, ama i puzzle geometrici, le frazioni e gli esperimenti.',
    nicknameLabel: 'Il tuo nome da Maestra (facoltativo, salvato solo qui):',
    nicknamePlaceholder: 'Es. Piccola Esploratrice',
    startAdventureBtn: 'Inizia l’avventura!',

    // Town Map & Daily Course
    townWelcome: 'Ciao {name}! Cosa insegniamo oggi a {pet}?',
    focusRibbon: 'Focus di oggi',
    dailyTitle: 'Percorso di Oggi (15 min su misura)',
    dailySubtitle: 'Creato automaticamente dal database di apprendimento in base ai tuoi progressi.',
    dailyStepReview: '1. Riscaldamento',
    dailyStepFocus: '2. Obiettivo Speciale',
    dailyStepCuriosity: '3. Scoperta AI',
    dailyStartBtn: 'Vai!',
    dailyDoneBadge: 'Completato!',
    masteryLabel: 'Padronanza',
    tierBadge: 'Liv.{tier}',

    // Workshops
    ws_bakery_title: 'La Panetteria Magica',
    ws_bakery_sub: 'Tabelline, Calcoli e Resto',
    ws_library_title: 'Biblioteca dei Problemi',
    ws_library_sub: 'Problemi 1–2 passi e Logica',
    ws_garden_title: 'Il Giardino Geometrico',
    ws_garden_sub: 'Coordinate, Angoli e Simmetria',
    ws_market_title: 'Mercato delle Frazioni',
    ws_market_sub: 'Frazioni, Euro e Orologio',
    ws_lab_title: 'Laboratorio Curiosità AI',
    ws_lab_sub: 'Probabilità e Addestra l’IA',

    // Dock
    dockBrainTitle: 'Cervello AI',
    dockBrainSub: 'Liv.{level} · Abilità e Armadio',
    dockShopTitle: 'Bottega Magica',
    dockShopSub: 'Decora il borgo e l’amico',
    dockCuriosityTitle: 'Libro Curiosità',
    dockCuriositySub: '{unlocked}/12 Scoperte sbloccate',

    // Block Editor
    paletteHeader: 'Blocchi disponibili (tocca o trascina):',
    workspaceHeader: 'Istruzioni per il tuo apprendista AI:',
    workspaceEmpty: 'Tocca un blocco qui sopra oppure trascinalo qui per iniziare a programmare!',
    runBtn: 'Insegna ed Esegui',
    runningBtn: 'Esecuzione…',
    clearBtn: 'Pulisci',
    hintBtn: 'Suggerimento',
    insideLoopHint: 'Trascina o tocca per mettere dentro "Ripeti":',
    loopTargetOn: 'Inserisci dentro questo ciclo',
    chooseValue: 'Scegli valore:',
    closeBtn: 'Chiudi',

    // Mission Controls & Celebration
    nextMissionBtn: 'Prossima sfida',
    retryBtn: 'Riprova subito',
    missionWonTitle: 'Bravissima Maestra!',
    missionWonBody: '{pet} ha imparato questo algoritmo e ha guadagnato +{acorns} Ghiande Stella e +{xp} XP AI!',
    newCardUnlocked: 'Nuova Carta Curiosità sbloccata!',
    tierUpBanner: 'Livello salito al Liv.{tier}!',
    speakPrompt: 'Ascolta la missione',

    // AI Brain
    brainTitle: 'Il Cervello AI di {pet}',
    brainSubtitle: 'Ogni blocco e ogni esempio che le dai fa crescere la sua rete neurale magica!',
    brainAlgosLabel: 'Algoritmi insegnati',
    brainSamplesLabel: 'Esempi AI forniti',
    brainClosetTitle: 'Armadio degli Accessori',
    brainNoAcc: 'Nessun accessorio sbloccato ancora — visita la Bottega!',
    equipBtn: 'Indossa',
    equippedBtn: 'Indossato',

    // Shop
    shopTitle: 'La Bottega del Borgo Magico',
    shopDecorTitle: 'Decorazioni per il Borgo',
    shopAccTitle: 'Accessori per {pet}',
    buyBtn: 'Sblocca ({cost} 🌰)',
    placeBtn: 'Metti in mappa',
    removeBtn: 'Togli da mappa',
    notEnoughAcorns: 'Servono altre Ghiande Stella! Completa una sfida per guadagnarne.',

    // Curiosity Book
    curiosityTitle: 'Enciclopedia delle Curiosità Matematiche & AI',
    curiosityLocked: 'Continua a esplorare le botteghe per sbloccare questo segreto!',

    // Break Reminder
    breakTitle: 'Piccola Pausa Occhi!',
    breakBody: 'Hai insegnato benissimo a {pet} per {mins} minuti! Alzati, bevi un sorso d’acqua, guarda lontano fuori dalla finestra e poi torna quando vuoi.',
    breakContinueBtn: 'Ho riposato, continuiamo!',

    // Parent Corner
    gateTitle: 'Angolo Genitori',
    gateSubtitle: 'Risolvi questa moltiplicazione da grandi per entrare:',
    gateError: 'Ops, riprova il calcolo!',
    parentTitle: 'Angolo Genitori & Motore Adattivo',
    tabProfile: 'Profilo & Diagnosi',
    tabCourses: 'Percorso & Pacchetti',
    tabIteration: 'Dati & Iterazione AI',
    tabCloud: 'Cloud & Impostazioni',
    styleTitle: 'Impronta dello Stile di Apprendimento',
    langDiagTitle: 'Analisi Lingua Italiana vs Matematica',
    atomsTitle: 'Mappa dei 25 Atomi di Competenza (3ª Primaria + SM-2)',
    weakTagsTitle: 'Segnali di Errore Ricorrenti',
    focusWorkshopsTitle: 'Focus di Oggi (evidenzia sulla mappa)',
    regenCourseBtn: 'Rigenera Percorso di Oggi',
    importPackTitle: 'Importa Pacchetto Corso Su Misura (.json)',
    loadDemoPackBtn: 'Carica Pacchetto Demo (Sfide d’Autunno)',
    exportJsonBtn: 'Esporta Pacchetto Iterazione AI (.json)',
    exportMdBtn: 'Scarica Report Leggibile (.md)',
    exportBackupBtn: 'Backup Completo DB (.json)',
    restoreBackupBtn: 'Ripristina Backup DB (.json)',
    syncTitle: 'Sincronizzazione Cloud Opzionale (Supabase Free)',
    syncSaveBtn: 'Salva Configurazione',
    syncTestBtn: 'Verifica Connessione',
    syncNowBtn: 'Sincronizza Ora',
    syncClearBtn: 'Disconnetti Cloud',
    downloadSqlBtn: 'Scarica schema.sql',
    breakSettingLabel: 'Promemoria pausa occhi:',
    musicSettingLabel: 'Musica di sottofondo:',
    trackAcnh: 'Isola del Borgo (Bossa stile Animal Crossing)',
    trackVillage: 'Valzer del Borgo (Carillon caldo)',
    trackStarlight: 'Stelle Calme (Relax per studiare)',
    musicVolumeLabel: 'Volume musica',
    voiceStudioTitle: 'Voce Naturale AI (stile compagna affettuosa)',
    voiceModeLocal: 'Voce Neurale Dispositivo (Gratis)',
    voiceModeCloud: 'Voce Cloud AI (Opzionale / Proxy Doubao-OpenAI)',
    voiceItLabel: 'Voce Italiana:',
    voiceZhLabel: 'Voce Cinese:',
    voiceAutoBest: 'Auto-Migliore (Neurale / Naturale)',
    voiceTestItBtn: 'Prova Italiano',
    voiceTestZhBtn: 'Prova Cinese',
    voiceIpadTip: 'Suggerimento iPad: in Impostazioni → Accessibilità → Contenuti letti → Voci, scarica la voce Migliorata/Siri per un tono ancora più umano!',
    cloudTtsHint: 'Supporta API OpenAI (gpt-4o-mini-tts) o un proxy personalizzato (es. Doubao). Le frasi vengono salvate in cache locale.',
    cloudTtsSaveBtn: 'Salva Voce Cloud',
    cloudTtsTestBtn: 'Prova Voce Cloud',
    resetAllBtn: 'Azzera tutti i dati locali'
  },

  zh: {
    appTitle: 'Borgo Magico AI · 萌宠魔法数学镇',
    appSubtitle: '意大利三年级数学 × 积木编程 × AI 小学徒',
    homeBtn: '小镇地图',
    acornsLabel: '星光橡果',
    soundOn: '音效开',
    soundOff: '音效关',
    musicOn: '背景音乐开',
    musicOff: '背景音乐关',
    ttsOn: '朗读开',
    ttsOff: '朗读关',
    parentBtn: '家长角',
    langIt: 'IT',
    langBoth: '双语',
    langZh: '中文',

    // Onboarding
    onboardTitle: '欢迎来到萌宠魔法数学镇！',
    onboardLead: '选一只你的专属 AI 小学徒吧！它一开始还有点小迷糊，需要你当它的“小老师”，用彩色积木和有趣的例子教会它数学与思考！',
    petLumiName: 'AI 小狐狸 · 露米 (Lumi)',
    petLumiDesc: '好奇心满满，最喜欢在星空下和你一起用魔法循环解开乘法表。',
    petMochiName: 'AI 小猫咪 · 麻薯 (Mochi)',
    petMochiDesc: '细心又温柔，喜欢用披萨切分和几何画板和大家一起探索规律。',
    nicknameLabel: '小老师昵称（可选，仅保存在当前设备本地）：',
    nicknamePlaceholder: '比如：小小探索家',
    startAdventureBtn: '开启魔法探险！',

    // Town Map & Daily Course
    townWelcome: '你好 {name}！今天想教 {pet} 什么本领呢？',
    focusRibbon: '今日重点',
    dailyTitle: '今日定制微课程（15 分钟专属路线）',
    dailySubtitle: '学习数据库会根据你的掌握度、遗忘曲线和最喜欢的学习方式自动排课。',
    dailyStepReview: '1. 记忆热身',
    dailyStepFocus: '2. 专项突破',
    dailyStepCuriosity: '3. 奇思探索',
    dailyStartBtn: '出发！',
    dailyDoneBadge: '已完成！',
    masteryLabel: '掌握度',
    tierBadge: '难度 Lv.{tier}',

    // Workshops
    ws_bakery_title: '魔法烘焙坊',
    ws_bakery_sub: '乘法表、四则心算与余数',
    ws_library_title: '谜语图书馆',
    ws_library_sub: '一两步应用题与逻辑推理',
    ws_garden_title: '星光积木花园',
    ws_garden_sub: '坐标网格、周长、角与对称',
    ws_market_title: '魔法集市与披萨屋',
    ws_market_sub: '分数切分、欧元找零与时钟',
    ws_lab_title: '奇思妙想 AI 实验室',
    ws_lab_sub: '概率实验与训练真实 AI 小大脑',

    // Dock
    dockBrainTitle: 'AI 小大脑',
    dockBrainSub: 'Lv.{level} · 技能图谱与换装',
    dockShopTitle: '小镇装扮铺',
    dockShopSub: '用橡果装点小镇和萌宠',
    dockCuriosityTitle: '好奇心百科',
    dockCuriositySub: '已解锁 {unlocked}/12 张奥秘卡',

    // Block Editor
    paletteHeader: '积木工具箱（点按或拖到右侧拼装）：',
    workspaceHeader: '教给 AI 小伙伴的指令序列：',
    workspaceEmpty: '点一下上面的积木，或者把它拖到这里，开始指挥小伙伴吧！',
    runBtn: '教给伙伴并运行',
    runningBtn: '正在运行…',
    clearBtn: '清空',
    hintBtn: '小提示',
    insideLoopHint: '点击或拖入循环体内：',
    loopTargetOn: '正在往这个循环里添加积木',
    chooseValue: '点选数值：',
    closeBtn: '关闭',

    // Mission Controls & Celebration
    nextMissionBtn: '下一关挑战',
    retryBtn: '再试一次',
    missionWonTitle: '小老师太棒啦！',
    missionWonBody: '{pet} 学会了这个算法！奖励 +{acorns} 颗星光橡果 和 +{xp} 点 AI 经验值！',
    newCardUnlocked: '解锁了新的好奇心百科卡！',
    tierUpBanner: '实力提升！自动升级到 Lv.{tier}！',
    speakPrompt: '朗读题目',

    // AI Brain
    brainTitle: '{pet} 的 AI 小大脑',
    brainSubtitle: '你教的每一条积木算法、喂的每一个样本，都在让它的神经网络发光长大！',
    brainAlgosLabel: '已教会算法',
    brainSamplesLabel: '累计喂养训练样本',
    brainClosetTitle: '萌宠装扮衣橱',
    brainNoAcc: '还没有解锁饰品哦，快去小镇装扮铺逛逛吧！',
    equipBtn: '戴上它',
    equippedBtn: '已佩戴',

    // Shop
    shopTitle: '魔法小镇装扮铺',
    shopDecorTitle: '小镇风景装饰',
    shopAccTitle: '{pet} 的可爱配饰',
    buyBtn: '解锁 ({cost} 🌰)',
    placeBtn: '放到地图上',
    removeBtn: '暂时收起',
    notEnoughAcorns: '星光橡果还不够哦，先去工坊教小伙伴闯一关吧！',

    // Curiosity Book
    curiosityTitle: '数学 × 编程 × AI 好奇心百科',
    curiosityLocked: '继续去各个工坊探索闯关，就能揭开这个魔法秘密！',

    // Break Reminder
    breakTitle: '护眼休息时间到！',
    breakBody: '你已经专注陪 {pet} 学习了 {mins} 分钟啦！站起来伸个懒腰、喝口水、看看窗外绿树，休息好再继续探险吧。',
    breakContinueBtn: '休息好了，继续出发！',

    // Parent Corner
    gateTitle: '家长角入口验证',
    gateSubtitle: '请解答这道乘法题以进入家长控制台：',
    gateError: '算错啦，再算一次试试！',
    parentTitle: '家长控制台 & 自适应课程迭代引擎',
    tabProfile: '能力画像与诊断',
    tabCourses: '今日课程与课包',
    tabIteration: '数据导出与迭代',
    tabCloud: '云同步与设置',
    styleTitle: '学习风格偏好指纹 (动态测算)',
    langDiagTitle: '意大利语审题 vs 数学运算对比诊断',
    atomsTitle: '25 个三年级核心知识原子 (含 SM-2 复习周期)',
    weakTagsTitle: '高频错因追踪',
    focusWorkshopsTitle: '设置“今日重点”（会在地图标出金色丝带）',
    regenCourseBtn: '立即重新生成今日定制课程',
    importPackTitle: '热导入定制课程包 (.json)',
    loadDemoPackBtn: '一键加载示例拓展课包（秋季思维包）',
    exportJsonBtn: '导出 AI 课程迭代数据包 (.json)',
    exportMdBtn: '下载可读诊断报告 (.md)',
    exportBackupBtn: '导出完整本地数据库备份 (.json)',
    restoreBackupBtn: '恢复数据库备份 (.json)',
    syncTitle: '可选云端多设备同步 (Supabase 免费版)',
    syncSaveBtn: '保存配置',
    syncTestBtn: '测试连接',
    syncNowBtn: '立即同步',
    syncClearBtn: '断开云端同步',
    downloadSqlBtn: '下载建表脚本 schema.sql',
    breakSettingLabel: '护眼休息提醒间隔：',
    musicSettingLabel: '背景音乐曲风与音量：',
    trackAcnh: '动森风晴日小镇吉他（推荐）',
    trackVillage: '小镇八音盒圆舞曲',
    trackStarlight: '星空轻柔伴读',
    musicVolumeLabel: '背景音乐音量',
    voiceStudioTitle: '拟人化 AI 语音设置（如豆包般温暖自然）',
    voiceModeLocal: '设备神经网络人声（免费免配置）',
    voiceModeCloud: '云端超拟人 AI 语音（可选 / 豆包·OpenAI 代理）',
    voiceItLabel: '意大利语音色：',
    voiceZhLabel: '中文音色：',
    voiceAutoBest: '自动优选最佳真人/神经网络音色',
    voiceTestItBtn: '试听意语',
    voiceTestZhBtn: '试听中文',
    voiceIpadTip: 'iPad 小贴士：去 iPad「设置 → 辅助功能 → 朗读内容 → 声音」免费下载中文和意大利语“优化/Siri”音色，声音会超级像真人！',
    cloudTtsHint: '兼容 OpenAI (gpt-4o-mini-tts) 或自定义豆包 TTS 代理接口。已合成过的语音会自动缓存在本机。',
    cloudTtsSaveBtn: '保存云端语音配置',
    cloudTtsTestBtn: '试听云端拟人语音',
    resetAllBtn: '清空本地全部学习数据'
  }
};

let currentMode = 'it'; // 'it' | 'both' | 'zh'

export function getLang() {
  return currentMode;
}

export function setLang(mode) {
  if (mode === 'it' || mode === 'both' || mode === 'zh') {
    currentMode = mode;
  }
}

function interpolate(str, vars = {}) {
  return String(str).replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
}

export function t(key, vars = {}) {
  const langKey = currentMode === 'zh' ? 'zh' : 'it';
  const raw = DICT[langKey]?.[key] ?? DICT.it[key] ?? key;
  return interpolate(raw, vars);
}

export function tLang(lang, key, vars = {}) {
  const raw = DICT[lang]?.[key] ?? DICT.it[key] ?? key;
  return interpolate(raw, vars);
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function biText(itStr, zhStr, { inline = false } = {}) {
  const safeIt = escapeHtml(itStr || '');
  const safeZh = escapeHtml(zhStr || '');
  if (currentMode === 'zh') return safeZh;
  if (currentMode === 'it') return safeIt;
  if (inline) {
    return `<span class="bilingual-inline"><span>${safeIt}</span><span class="bi-sub">· ${safeZh}</span></span>`;
  }
  return `<span class="bilingual"><span>${safeIt}</span><span class="bi-sub">${safeZh}</span></span>`;
}

export function renderBilingual(key, vars = {}, opts = {}) {
  const itVal = tLang('it', key, vars);
  const zhVal = tLang('zh', key, vars);
  return biText(itVal, zhVal, opts);
}

export function pickSpeechText(itStr, zhStr) {
  if (currentMode === 'zh') return { text: zhStr || itStr, lang: 'zh-CN' };
  return { text: itStr || zhStr, lang: 'it-IT' };
}
