import { getState, markCuriosityCardRead } from '../state.js';
import { t, biText, pickSpeechText, escapeHtml } from '../i18n.js';
import { speak, playSfx } from '../audio.js';

export const CURIOSITY_CARDS = [
  {
    id: 'ai-what-is',
    icon: '🤖',
    cat: 'AI',
    titleIt: "Che cos'è un'Intelligenza Artificiale?",
    titleZh: '什么是人工智能 (AI)？',
    bodyIt: "Un'IA non è magia: è un computer che impara regole e modelli osservando tanti esempi, proprio come un apprendista curioso che si allena con la sua Maestra!",
    bodyZh: 'AI 并不是魔法哦！它就像一位认真做笔记的小学徒，通过不断观察你给它的规则和例子，慢慢学会自己发现规律。'
  },
  {
    id: 'array-multiply',
    icon: '🍪',
    cat: 'Math',
    titleIt: 'I Biscotti in Fila: Schieramenti e Moltiplicazione!',
    titleZh: '排队的小饼干：点阵与乘法秘密！',
    bodyIt: 'Disporre 4 righe da 6 biscotti crea un rettangolo magico: puoi contare 4 × 6 = 24 oppure girare la teglia e fare 6 × 4 = 24. Stesso risultato!',
    bodyZh: '把饼干排成 4 行、每行 6 块，就像整齐的点阵！不管横着数 4 × 6 还是竖着数 6 × 4，全都是 24 块，这就是乘法交换律！'
  },
  {
    id: 'mistake-is-superpower',
    icon: '🌱',
    cat: 'Growth & AI',
    titleIt: 'Ogni Errore Fa Crescere il Cervello!',
    titleZh: '每一次算错，都在帮大脑长出新树枝！',
    bodyIt: 'Lo sapevi che quando scopri un errore e provi di nuovo, nel tuo cervello — proprio come in un’IA che si allena — si accendono nuovi collegamenti più forti?',
    bodyZh: '你知道吗？当你发现自己算错了一步并重新思考时，你的大脑神经元和 AI 小模型一样，都会连出更聪明的新线路！'
  },
  {
    id: 'magic-nine',
    icon: '🖐️',
    cat: 'Math',
    titleIt: 'Il segreto della Tabellina del 9',
    titleZh: '9 的乘法表“十指魔法”',
    bodyIt: 'Apri 10 dita! Per 9 × 4 abbassa il 4° dito: a sinistra restano 3 dita (decine) e a destra 6 dita (unità) → 36! E la somma delle cifre fa sempre 9!',
    bodyZh: '伸出 10 根手指！算 9 × 4 就弯下第 4 根手指：左边剩 3 根是十位，右边剩 6 根是个位，合起来正好是 36！而且 3+6=9 哦！'
  },
  {
    id: 'place-value-magic',
    icon: '🧱',
    cat: 'Math',
    titleIt: 'I Blocchi dei 10 e 100: Il Segreto delle Cifre!',
    titleZh: '满十进一的魔法砖：百、十、个位密码！',
    bodyIt: '10 unità formano 1 decina (da) e 10 decine formano 1 centinaio (h)! Con i blocchi base-10, anche le operazioni fino a 1.000 diventano un gioco.',
    bodyZh: '10 颗小方糖合起来变成 1 根十位柱 (da)，10 根十位柱变成 1 块百位板 (h)！用魔法砖视角看千以内加减法，一眼就能看懂进退位！'
  },
  {
    id: 'bar-model',
    icon: '📊',
    cat: 'Math',
    titleIt: 'Disegnare i Problemi con le Barre',
    titleZh: '画一条小横条，应用题变简单！',
    bodyIt: 'Quando una storia ha tanti numeri, disegna delle barre colorate per vedere le parti e il totale. Trasformare parole in immagini aiuta a capire subito!',
    bodyZh: '文字应用题太长时，把它画成不同长度的彩条图，谁多谁少、先算哪一步，一眼就能看清！'
  },
  {
    id: 'treasure-map-grid',
    icon: '🧭',
    cat: 'Geometry',
    titleIt: 'Coordinate (X, Y): La Mappa del Tesoro!',
    titleZh: '坐标 (X, Y)：小探索家的魔法藏宝图！',
    bodyIt: 'Ogni punto sul prato ha un indirizzo segreto (X, Y): prima cammini lungo l’asse orizzontale X, poi sali lungo l’asse verticale Y!',
    bodyZh: '花园里的每一朵花都有秘密门牌号 (X, Y)：先横着数 X 步，再竖着往上走 Y 格，全世界的地图都是这样定坐标的！'
  },
  {
    id: 'bee-hexagons',
    icon: '🐝',
    cat: 'Geometry',
    titleIt: 'Perché le api scelgono gli esagoni?',
    titleZh: '小蜜蜂为什么最喜欢六边形？',
    bodyIt: 'Tra tutti i poligoni, l’esagono riempie lo spazio senza lasciare buchi sprecati e usa pochissima cera per contenere tantissimo miele!',
    bodyZh: '用同样多的蜂蜡做房间，六边形既能严丝合缝地拼在一起不留缝隙，又能装下最多的蜂蜜！大自然本身就是一位几何大师。'
  },
  {
    id: 'pizza-fractions',
    icon: '🍕',
    cat: 'Math',
    titleIt: 'Frazioni equivalenti: stessa pizza!',
    titleZh: '等值分数：切法不同，吃到的一样多！',
    bodyIt: 'Tagliare una pizza in 2 parti e prenderne 1 (1/2) è la stessa identica quantità di tagliarla in 4 e prenderne 2 (2/4)! Cambia solo la misura delle fette.',
    bodyZh: '一张披萨切 2 块拿 1 块 (1/2)，和切 4 块拿 2 块 (2/4)，其实吃进肚子的是一模一样多的披萨！只是每块的大小不同而已。'
  },
  {
    id: 'euro-change',
    icon: '💶',
    cat: 'Life Math',
    titleIt: 'Il trucco veloce per dare il resto',
    titleZh: '超市收银员的“凑整找零”魔法',
    bodyIt: 'Se un dolce costa €3,50 e paghi €5,00, invece di fare una sottrazione difficile, aggiungi +50c per arrivare a €4 e poi +€1 fino a €5: resto €1,50!',
    bodyZh: '买 €3,50 的面包付 €5,00，不用硬算减法！先加 50 欧分凑成 €4，再加 €1 凑成 €5——马上就知道找零 €1,50！'
  },
  {
    id: 'certain-possible',
    icon: '🎲',
    cat: 'Math + AI',
    titleIt: 'Certo, Possibile o Impossibile?',
    titleZh: '必然、可能还是不可能？',
    bodyIt: 'Anche l’IA ragiona con le probabilità! Se nel barattolo ci sono solo biglie gialle, pescarne una gialla è CERTO; pescarne una blu è IMPOSSIBILE.',
    bodyZh: 'AI 在做判断时也会算“可能性”！罐子里全是黄弹珠，摸出黄珠就是“必然 (Certo)”，摸出蓝珠就是“不可能 (Impossibile)”。'
  },
  {
    id: 'ai-needs-examples',
    icon: '🧪',
    cat: 'AI',
    titleIt: 'Perché all’IA servono esempi diversi?',
    titleZh: '为什么不能只给 AI 看单一的例子？',
    bodyIt: 'Se mostri a un’IA solo triangoli rossi e mai triangoli blu, penserà che il colore rosso sia obbligatorio! Esempi vari creano un’IA giusta e intelligente.',
    bodyZh: '如果你只给 AI 看“红色的三角形”，它可能会误以为“红色才是三角形的秘密”！给它丰富多样的例子，它才能学到真正的数学特征。'
  }
];

export function renderCuriosityBook(rootEl) {
  const s = getState();
  const unlocked = new Set(s.profile.curiosity?.unlockedCards || []);
  const readSet = new Set(s.profile.curiosity?.readCards || []);

  const container = document.createElement('div');
  container.className = 'subview-card anim-pop';
  container.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:18px;">
      <h1 style="font-size:1.5rem;">📖 ${escapeHtml(t('curiosityTitle'))}</h1>
      <span class="badge badge-sage">${unlocked.size} / ${CURIOSITY_CARDS.length}</span>
    </div>
    <div class="cards-grid-3">
      ${CURIOSITY_CARDS.map((c) => {
        const isOpen = unlocked.has(c.id);
        const isRead = readSet.has(c.id);
        if (!isOpen) {
          return `
            <div class="gem-card" style="padding:18px;opacity:0.65;background:#F3ECE0;">
              <div style="font-size:2rem;">🔒</div>
              <div style="font-weight:700;font-size:0.9rem;">${escapeHtml(c.cat)}</div>
              <p style="font-size:0.82rem;color:var(--ink-muted);margin:0;">${escapeHtml(t('curiosityLocked'))}</p>
            </div>
          `;
        }
        return `
          <div class="gem-card" style="padding:18px;text-align:left;align-items:flex-start;justify-content:space-between;">
            <div style="width:100%;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">
                <span style="font-size:1.9rem;">${c.icon}</span>
                <span class="badge ${isRead ? 'badge-sage' : 'badge-honey'}">${escapeHtml(c.cat)}${isRead ? ' ✓' : ''}</span>
              </div>
              <h3 style="font-size:1.02rem;margin-bottom:6px;">${biText(c.titleIt, c.titleZh)}</h3>
              <p style="font-size:0.86rem;color:var(--ink-muted);margin:0 0 12px;">${biText(c.bodyIt, c.bodyZh)}</p>
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-read-card="${c.id}">🔊 ${escapeHtml(t('speakPrompt'))}</button>
          </div>
        `;
      }).join('')}
    </div>
  `;

  container.querySelectorAll('[data-read-card]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const cardId = btn.getAttribute('data-read-card');
      const card = CURIOSITY_CARDS.find((x) => x.id === cardId);
      if (!card) return;
      playSfx('pop');
      const sp = pickSpeechText(`${card.titleIt}. ${card.bodyIt}`, `${card.titleZh}。${card.bodyZh}`);
      speak(sp.text, sp.lang, { emotion: 'curious' });
      await markCuriosityCardRead(cardId);
    });
  });

  rootEl.appendChild(container);
}
