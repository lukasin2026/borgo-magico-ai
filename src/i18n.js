/**
 * Bilingual Dictionary (Italian primary + Chinese scaffold)
 * Strict 100% key parity between DICT.it and DICT.zh.
 */

export const DICT = {
  it: {
    appTitle: 'Borgo Magico',
    tabMap: 'Mappa',
    tabLessons: 'Lezioni',
    tabDiary: 'Diario',
    tabCasa: 'Casa',
    parentBtn: 'Genitori',
    homeBtn: 'Mappa',
    soundOn: 'Effetti ON',
    soundOff: 'Effetti OFF',
    musicOn: 'Musica ON',
    musicOff: 'Musica OFF',
    ttsOn: 'Voce ON',
    ttsOff: 'Voce OFF',

    // Onboarding
    onboardTitle: 'Benvenuta sull’Isola delle Scoperte!',
    onboardLead: 'Scegli il tuo compagno di viaggio e parti tra Matematica, Logica, Scienze e Arte con giochi interattivi e disegni liberi!',
    petLumiName: 'Lumi la Volpina',
    petLumiDesc: 'Curiosa e vivace, adora gli esperimenti e i pattern logici.',
    petMochiName: 'Mochi la Gattina',
    petMochiDesc: 'Creativa e dolce, ama la pittura, i colori e la geometria.',
    nicknameLabel: 'Soprannome (opzionale, salvato solo sul tuo dispositivo):',
    nicknamePlaceholder: 'Es. Piccola Esploratrice',
    startAdventureBtn: 'Inizia l’avventura!',

    // Mood & Streak & Quests
    moodTitle: 'Come ti senti oggi?',
    moodCuriosa: 'Curiosa',
    moodCalma: 'Calma',
    moodStanca: 'Un po’ stanca',
    streakTitle: 'Serie giornaliera',
    streakDays: '{n} giorni',
    dailyQuestsTitle: 'Sfide del giorno',
    questLessons: 'Completa 2 lezioni',
    questCreative: 'Crea 1 disegno nel Diario',
    questIndep: '1 lezione senza aiuto ZH',
    claimReward: 'Apri baule (+40)',
    claimedLabel: 'Preso!',
    reviewTitle: 'Da riprovare',
    reviewEmpty: 'Nessun errore da rivedere!',
    startBubble: 'INIZIA',

    // Subjects
    filterAll: 'Tutte',
    subj_matematica: 'Matematica',
    subj_logica: 'Logica & IA',
    subj_scienze: 'Scienze',
    subj_arte: 'Arte',
    grade4Badge: '4ª Primaria',

    // Lesson Runner
    checkBtn: 'CONTROLLA',
    continueBtn: 'CONTINUA',
    retryBtn: 'RIPROVA',
    zhHintBtn: '中文提示',
    listenBtn: 'Ascolta',
    predictBadge: 'Indovina prima (+6 monete bonus)!',
    predictSkip: 'Salta previsione',
    studioTitle: 'Tocca alla fantasia! Il mio laboratorio',
    studioSaveBtn: 'Salva nel Diario (+10)',
    studioClearBtn: 'Pulisci',
    studioUndoBtn: 'Annulla',
    studioMirrorLabel: 'Pennello specchio',
    studioNotePlaceholder: 'Scrivi la tua idea o scoperta…',
    lessonWonTitle: 'Missione compiuta!',
    lessonWonBody: 'Ottimo lavoro con {pet}: +{stars} stelle, +{coins} monete e +{xp} XP!',
    comboBadge: 'Combo ×{n}',
    nextLessonBtn: 'Prossima lezione',

    // Diary & Casa
    diaryTitle: 'Il mio Diario di Esplorazione',
    diaryProgressTab: 'Progressi',
    diaryArtTab: 'Le mie creazioni',
    diaryCardsTab: 'Curiosità (16)',
    diaryNoArt: 'Disegna alla fine di una lezione per riempire la tua galleria!',
    curiosityLocked: 'Completa altre lezioni per sbloccare questo segreto!',
    casaTitle: 'Casa e Giardino',
    casaDecorTab: 'Costruisci',
    casaOutfitTab: 'Vestiti',
    casaSwitchPet: 'Cambia amico',
    buyBtn: 'Sblocca ({cost})',
    placeBtn: 'Metti in giardino',
    removeBtn: 'Togli',
    equipBtn: 'Indossa',
    equippedBtn: 'Indossato',
    notEnoughCoins: 'Servono altre monete! Completa una lezione.',

    // Parent Corner
    gateTitle: 'Area Genitori',
    gateSubtitle: 'Risolvi questa moltiplicazione per entrare:',
    gateError: 'Ops, riprova il calcolo!',
    parentTitle: 'Analisi Settimanale & Impostazioni Genitori',
    tabReport: 'Report Settimanale',
    tabGradePacks: '3ª–4ª e Pacchetti',
    tabGallery: 'Opere & Registro',
    tabCloudAudio: 'Cloud & Audio',
    grade4ToggleLabel: 'Sblocca espansione 4ª Primaria (+16 lezioni con divisione pratica, decimali e area)',
    downloadMdBtn: 'Scarica Report (.md)',
    exportJsonBtn: 'Esporta Backup (.json)',
    restoreJsonBtn: 'Ripristina Backup (.json)',
    importPackTitle: 'Importa Pacchetto JSON',
    gasTitle: 'Sincronizzazione Google Apps Script & Report Domenicale',
    gasSaveBtn: 'Salva',
    gasTestBtn: 'Test',
    gasSyncBtn: 'Sincronizza ora',
    gasReportBtn: 'Invia report ora',
    gasClearBtn: 'Disconnetti',
    musicSettingLabel: 'Musica di sottofondo:',
    trackAcnh: 'Isola Bossa (stile Animal Crossing)',
    trackVillage: 'Carillon del Borgo',
    trackStarlight: 'Stelle Calme',
    musicVolumeLabel: 'Volume musica',
    voiceStudioTitle: 'Voce naturale AI',
    voiceTestItBtn: 'Prova Italiano',
    voiceTestZhBtn: 'Prova Cinese',
    resetAllBtn: 'Azzera dati locali',
    closeBtn: 'Chiudi'
  },

  zh: {
    appTitle: '探索岛',
    tabMap: '闯关地图',
    tabLessons: '课程目录',
    tabDiary: '探险日记',
    tabCasa: '萌宠家园',
    parentBtn: '家长周报',
    homeBtn: '地图',
    soundOn: '音效开',
    soundOff: '音效关',
    musicOn: '音乐开',
    musicOff: '音乐关',
    ttsOn: '朗读开',
    ttsOff: '朗读关',

    // Onboarding
    onboardTitle: '欢迎来到 3–4 年级探索岛！',
    onboardLead: '选一只你的萌宠伙伴，一起在数学、逻辑、科学和艺术四座岛屿闯关、做实验、画画创作吧！',
    petLumiName: 'Lumi 小狐狸',
    petLumiDesc: '好奇心满满，最爱科学小实验与侦探推理。',
    petMochiName: 'Mochi 小猫咪',
    petMochiDesc: '温柔爱画画，最擅长调色、对称与几何魔法。',
    nicknameLabel: '小探索家昵称（仅保存在本机）：',
    nicknamePlaceholder: '比如：小小探索家',
    startAdventureBtn: '开启探险！',

    // Mood & Streak & Quests
    moodTitle: '今天出发前心情怎么样？',
    moodCuriosa: '好奇满满',
    moodCalma: '平静放松',
    moodStanca: '有点累',
    streakTitle: '连续学习火焰',
    streakDays: '{n} 天',
    dailyQuestsTitle: '今日 3 项小任务',
    questLessons: '完成 2 节探索课',
    questCreative: '在日记保存 1 幅作品',
    questIndep: '1 关不点中文独立完成',
    claimReward: '领宝箱 (+40)',
    claimedLabel: '已领取',
    reviewTitle: '错题再挑战',
    reviewEmpty: '目前没有需要重练的题目！',
    startBubble: '开始',

    // Subjects
    filterAll: '全部',
    subj_matematica: '数学',
    subj_logica: '逻辑与 AI',
    subj_scienze: '科学',
    subj_arte: '艺术',
    grade4Badge: '4 年级',

    // Lesson Runner
    checkBtn: '检查答案',
    continueBtn: '继续',
    retryBtn: '再想一次',
    zhHintBtn: '中文提示',
    listenBtn: '朗读',
    predictBadge: '先猜一猜，猜对奖 +6 金币！',
    predictSkip: '直接作答',
    studioTitle: '想象力时间！我的创作室',
    studioSaveBtn: '存入日记 (+10)',
    studioClearBtn: '清空',
    studioUndoBtn: '撤销',
    studioMirrorLabel: '镜像对称画笔',
    studioNotePlaceholder: '写下你的奇思妙想…',
    lessonWonTitle: '关卡完成啦！',
    lessonWonBody: '和 {pet} 一起拿下 +{stars} 颗星、+{coins} 金币、+{xp} 经验！',
    comboBadge: '思考连击 ×{n}',
    nextLessonBtn: '下一关',

    // Diary & Casa
    diaryTitle: '我的探险日记与作品集',
    diaryProgressTab: '进度与错题',
    diaryArtTab: '我的创作',
    diaryCardsTab: '好奇心百科 (16)',
    diaryNoArt: '每节课最后画一幅画，这里就会变成你的个人画廊！',
    curiosityLocked: '继续闯关就能解锁这张好奇心奥秘卡！',
    casaTitle: '萌宠家园与换装',
    casaDecorTab: '建造装饰',
    casaOutfitTab: '萌宠换装',
    casaSwitchPet: '切换伙伴',
    buyBtn: '解锁 ({cost})',
    placeBtn: '摆进花园',
    removeBtn: '收起',
    equipBtn: '佩戴',
    equippedBtn: '已佩戴',
    notEnoughCoins: '金币还不够哦，先去完成一关吧！',

    // Parent Corner
    gateTitle: '家长角验证',
    gateSubtitle: '请解答这道乘法题以进入家长后台：',
    gateError: '算错啦，再试一次！',
    parentTitle: '周报数据分析 & 家长控制台',
    tabReport: '本周周报',
    tabGradePacks: '3–4 年级与课包',
    tabGallery: '作品与记录',
    tabCloudAudio: '云端周报与音色',
    grade4ToggleLabel: '开启 4 年级跃升扩展（+16 关：含生活除法、小数、面积与高阶科艺逻辑）',
    downloadMdBtn: '下载周报 (.md)',
    exportJsonBtn: '导出备份 (.json)',
    restoreJsonBtn: '恢复备份 (.json)',
    importPackTitle: '导入定制 JSON 课包',
    gasTitle: 'Google Apps Script 云端同步与周日自动周报',
    gasSaveBtn: '保存',
    gasTestBtn: '测试连接',
    gasSyncBtn: '立即同步',
    gasReportBtn: '立即发送周报',
    gasClearBtn: '断开',
    musicSettingLabel: '背景音乐曲风：',
    trackAcnh: '动森风晴日小镇吉他（推荐）',
    trackVillage: '小镇八音盒圆舞曲',
    trackStarlight: '星空轻柔伴读',
    musicVolumeLabel: '背景音乐音量',
    voiceStudioTitle: '拟人化 AI 语音',
    voiceTestItBtn: '试听意语',
    voiceTestZhBtn: '试听中文',
    resetAllBtn: '清空本地全部数据',
    closeBtn: '关闭'
  }
};

let currentMode = 'it'; // 'it' | 'both' | 'zh'

export function getLang() {
  return currentMode;
}

export function setLang(mode) {
  if (mode === 'it' || mode === 'both' || mode === 'zh') currentMode = mode;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function t(key, vars = {}) {
  const dict = DICT[currentMode === 'zh' ? 'zh' : 'it'];
  let val = dict[key] ?? DICT.it[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    val = val.replaceAll(`{${k}}`, String(v));
  }
  return val;
}

export function biText(itStr, zhStr, { inline = false } = {}) {
  const itSafe = escapeHtml(itStr);
  const zhSafe = escapeHtml(zhStr);
  if (currentMode === 'it') return itSafe;
  if (currentMode === 'zh') return zhSafe;
  if (inline) {
    return `<span class="bilingual-inline"><span>${itSafe}</span><span class="bi-sub">${zhSafe}</span></span>`;
  }
  return `<span class="bilingual"><span>${itSafe}</span><span class="bi-sub">${zhSafe}</span></span>`;
}

export function pickSpeechText(itStr, zhStr) {
  if (currentMode === 'zh') return { text: zhStr || itStr, lang: 'zh-CN' };
  return { text: itStr || zhStr, lang: 'it-IT' };
}
