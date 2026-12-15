// Dessine les diagrammes de conception en SVG et les exporte en PNG (Edge via Playwright)
const { chromium } = require('playwright-core');
const fs = require('fs');
const OUT = process.argv[2];
const INK = '#1c1917', LINE = '#44403c', MUTED = '#78716c', TEAL = '#0f766e', TEAL_BG = '#f0fdfa', LANE = '#fafaf9', BORDER = '#d6d3d1';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function txt(x, y, t, o = {}) {
  const size = o.size || 15, lines = String(t).split('\n'), lh = size * 1.25;
  const y0 = o.center === false ? y : y - (lines.length - 1) * lh / 2;
  const base = o.center === false ? '' : ' dominant-baseline="central"';
  return `<text x="${x}" y="${y0}" font-size="${size}" font-weight="${o.weight || 400}" fill="${o.fill || INK}" text-anchor="${o.anchor || 'middle'}"${base}${o.italic ? ' font-style="italic"' : ''}>` +
    lines.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${esc(l)}</tspan>`).join('') + '</text>';
}
const rect = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 8}" fill="${o.fill || '#fff'}" stroke="${o.stroke || LINE}" stroke-width="${o.sw || 1.5}"${o.dash ? ' stroke-dasharray="6 5"' : ''}/>`;
const task = (cx, cy, w, h, t, o = {}) => rect(cx - w / 2, cy - h / 2, w, h, o) + txt(cx, cy, t, { size: o.size || 14.5, weight: o.weight });
function arrow(pts, o = {}) {
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ');
  let s = `<path d="${d}" fill="none" stroke="${o.color || LINE}" stroke-width="${o.sw || 1.5}"${o.dash ? ' stroke-dasharray="6 5"' : ''}${o.head === false ? '' : ` marker-end="url(#${o.open ? 'open' : 'arr'})"`}/>`;
  if (o.label) s += label(o.lx, o.ly, o.label, o);
  return s;
}
function label(x, y, t, o = {}) {
  const size = o.lsize || 13, lines = String(t).split('\n');
  const w = Math.max(...lines.map(l => l.length)) * size * 0.56 + 10, h = lines.length * size * 1.25 + 6;
  return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${o.lbg || '#fff'}"/>` + txt(x, y, t, { size, fill: o.lfill || '#44403c', italic: o.italic });
}
const diamond = (cx, cy, r = 26) => `<path d="M${cx} ${cy - r} L${cx + r} ${cy} L${cx} ${cy + r} L${cx - r} ${cy} Z" fill="#fff" stroke="${LINE}" stroke-width="1.5"/>` + txt(cx, cy, '×', { size: 18, fill: MUTED });
const circle = (cx, cy, r, o = {}) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.fill || '#fff'}" stroke="${o.stroke || LINE}" stroke-width="${o.sw || 1.5}"/>`;
const defs = `<defs>
<marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${LINE}"/></marker>
<marker id="open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10" fill="none" stroke="${LINE}" stroke-width="1.4"/></marker></defs>`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Segoe UI, Arial, sans-serif">${defs}<rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>`;

const D = {};

// 1. Cas d'utilisation
{
  const RX = 128, RY = 27; let b = '';
  const actor = (x, y, name) => `<g stroke="${LINE}" stroke-width="1.8" fill="none"><circle cx="${x}" cy="${y - 38}" r="13"/><path d="M${x} ${y - 25} V${y + 12} M${x - 22} ${y - 12} H${x + 22} M${x} ${y + 12} L${x - 17} ${y + 40} M${x} ${y + 12} L${x + 17} ${y + 40}"/></g>` + txt(x, y + 62, name, { size: 15, weight: 600 });
  const uc = {};
  const oval = (id, cx, cy, t) => { uc[id] = [cx, cy]; return `<ellipse cx="${cx}" cy="${cy}" rx="${RX}" ry="${RY}" fill="#fff" stroke="${LINE}" stroke-width="1.5"/>` + txt(cx, cy, t, { size: 14 }); };
  const edge = (id, tx, ty) => { const [cx, cy] = uc[id], dx = tx - cx, dy = ty - cy, t = 1 / Math.sqrt((dx / RX) ** 2 + (dy / RY) ** 2); return [cx + dx * t, cy + dy * t]; };
  b += rect(250, 30, 1000, 870, { rx: 4, fill: LANE, stroke: BORDER }) + txt(750, 58, 'Gestion de projets et des temps passés', { size: 15, weight: 600, fill: MUTED });
  [['UC1', 120, 'Saisir ses heures'], ['UC2', 190, 'Modifier ou supprimer\nune saisie'], ['UC3', 260, 'Soumettre ses heures'], ['UC4', 330, 'Consulter ses saisies'],
   ['UC5', 430, 'Consulter les saisies\nà valider'], ['UC6', 500, 'Approuver une saisie'], ['UC7', 570, 'Rejeter une saisie'], ['UC9', 630, "Suivre l'avancement\ndes projets"], ['UC13', 720, 'Consulter la\nrentabilité des projets']]
    .forEach(([id, y, t]) => b += oval(id, 470, y, t));
  b += oval('UC16', 800, 430, 'Alerter en cas de\ndépassement de budget') + oval('UC14', 800, 535, 'Notifier le résultat\nde la validation') + oval('UC8', 800, 640, 'Saisir un commentaire\nde rejet');
  [['UC15', 230, 'Relancer les heures\nnon soumises'], ['UC11', 590, 'Gérer les ressources'], ['UC10', 710, 'Gérer clients, projets,\ntâches et budgets'], ['UC12', 800, 'Facturer les heures\napprouvées']]
    .forEach(([id, y, t]) => b += oval(id, 1110, y, t));
  const A = { EMP: [130, 225], CDP: [130, 560], CPT: [1370, 662], SYS: [1370, 242] };
  const link = (a, id) => { const [ax, ay] = A[a]; const [ex, ey] = edge(id, ax, ay); const sx = ax + (ax < 700 ? 26 : -26); return arrow([[sx, ay - 12], [ex, ey]], { head: false }); };
  ['UC1', 'UC2', 'UC3', 'UC4'].forEach(u => b += link('EMP', u));
  ['UC5', 'UC6', 'UC7', 'UC9', 'UC13'].forEach(u => b += link('CDP', u));
  ['UC10', 'UC11', 'UC12', 'UC13'].forEach(u => b += link('CPT', u));
  ['UC14', 'UC15', 'UC16'].forEach(u => b += link('SYS', u));
  const dep = (a, z, t, lx, ly) => { const [x1, y1] = edge(a, ...uc[z]); const [x2, y2] = edge(z, ...uc[a]); return arrow([[x1, y1], [x2, y2]], { dash: true, open: true }) + txt(lx, ly, t, { size: 12, fill: '#44403c', italic: true }); };
  b += dep('UC6', 'UC14', '«include»', 640, 497) + dep('UC7', 'UC14', '«include»', 640, 578) + dep('UC7', 'UC8', '«include»', 645, 628) + dep('UC16', 'UC6', '«extend»', 640, 445);
  b += actor(A.EMP[0], A.EMP[1], 'Employé') + actor(A.CDP[0], A.CDP[1], 'Chef de projet') + actor(A.CPT[0], A.CPT[1], 'Comptable') + actor(A.SYS[0], A.SYS[1], 'Système\n(Power Automate)');
  D['uml-cas-utilisation'] = svg(1500, 920, b);
}

// 2. Processus BPMN
{
  let b = ''; const W = 1800, LW = 56;
  const lanes = [['Employé', 0, 160], ['Système (Dataverse,\nPower Automate)', 160, 400], ['Chef de projet', 400, 560], ['Comptable', 560, 720]];
  lanes.forEach(([n, y1, y2], i) => { b += `<rect x="0" y="${y1}" width="${W}" height="${y2 - y1}" fill="${i % 2 ? '#fff' : LANE}" stroke="${BORDER}"/><rect x="0" y="${y1}" width="${LW}" height="${y2 - y1}" fill="#f5f5f4" stroke="${BORDER}"/>`; b += `<g transform="translate(${LW / 2} ${(y1 + y2) / 2}) rotate(-90)">${txt(0, 0, n, { size: 14, weight: 600 })}</g>`; });
  const T = (cx, cy, t, w = 170) => task(cx, cy, w, 54, t, { rx: 10 });
  b += circle(115, 80, 18) + T(250, 80, 'Saisir les heures') + T(440, 80, 'Soumettre') + T(1250, 80, 'Corriger la saisie');
  b += diamond(440, 230) + txt(440, 274, 'Contrôles RG01,\nRG02 valides ?', { size: 12.5, fill: MUTED });
  b += T(620, 230, 'Statut Soumis,\ndemande d\'approbation', 190) + T(860, 230, 'Statut Rejeté\n+ commentaire') + T(1060, 230, 'Notifier l\'employé\n(e-mail)');
  b += T(1060, 335, 'Statut Approuvé,\ncumul des heures');
  b += diamond(1250, 335) + txt(1282, 305, 'Budget ≥ 80 % ?', { size: 12.5, fill: MUTED });
  b += T(620, 480, 'Examiner la saisie') + diamond(860, 480) + txt(860, 524, 'Décision', { size: 12.5, fill: MUTED }) + T(1250, 480, 'Recevoir une alerte\nbudget');
  b += T(1450, 640, 'Sélectionner les heures\napprouvées, facturables', 200) + T(1660, 640, 'Marquer comme\nfacturée') + circle(1772, 640, 16, { sw: 4 });
  b += arrow([[133, 80], [165, 80]]) + arrow([[335, 80], [355, 80]]) + arrow([[440, 107], [440, 204]]);
  b += arrow([[414, 230], [250, 230], [250, 107]], { label: 'non', lx: 330, ly: 230 });
  b += arrow([[466, 230], [525, 230]], { label: 'oui', lx: 495, ly: 230 });
  b += arrow([[620, 257], [620, 453]]) + arrow([[705, 480], [834, 480]]);
  b += arrow([[860, 454], [860, 257]], { label: 'rejeter', lx: 860, ly: 400 });
  b += arrow([[945, 230], [975, 230]]);
  b += arrow([[886, 480], [1060, 480], [1060, 362]], { label: 'approuver', lx: 970, ly: 480 });
  b += arrow([[1060, 308], [1060, 257]]);
  b += arrow([[1145, 230], [1250, 230], [1250, 107]], { dash: true, label: 'si rejet', lx: 1195, ly: 230 });
  b += arrow([[1250, 53], [1250, 24], [440, 24], [440, 53]], { label: 'resoumettre', lx: 845, ly: 24, lbg: LANE });
  b += arrow([[1145, 335], [1224, 335]]);
  b += arrow([[1250, 361], [1250, 453]], { label: 'oui', lx: 1250, ly: 420 });
  b += arrow([[1276, 335], [1490, 335], [1490, 613]], { label: 'non', lx: 1380, ly: 335 });
  b += arrow([[1335, 480], [1410, 480], [1410, 613]]);
  b += arrow([[1550, 640], [1575, 640]]) + arrow([[1745, 640], [1756, 640]]);
  D['bpmn-processus'] = svg(W, 720, b);
}

// 3. Cycle de vie
{
  let b = ''; const S = (cx, cy, t, o = {}) => task(cx, cy, 150, 50, t, { rx: 22, weight: 600, size: 15, ...o });
  b += `<circle cx="70" cy="170" r="11" fill="${INK}"/>` + S(220, 170, 'Brouillon') + S(480, 170, 'Soumis') + S(740, 170, 'Approuvé', { fill: TEAL_BG, stroke: TEAL }) + S(1000, 170, 'Facturé') + S(480, 360, 'Rejeté');
  b += circle(1130, 170, 13) + `<circle cx="1130" cy="170" r="7" fill="${INK}"/>` + circle(220, 360, 13) + `<circle cx="220" cy="360" r="7" fill="${INK}"/>`;
  b += arrow([[81, 170], [145, 170]], { label: 'créer', lx: 112, ly: 145 });
  b += arrow([[295, 170], [405, 170]], { label: 'soumettre', lx: 350, ly: 145 });
  b += arrow([[555, 170], [665, 170]], { label: 'approuver', lx: 610, ly: 145 });
  b += arrow([[815, 170], [925, 170]], { label: 'facturer', lx: 870, ly: 145 });
  b += arrow([[1075, 170], [1117, 170]]);
  b += arrow([[455, 195], [455, 335]], { label: 'rejeter\n+ commentaire', lx: 390, ly: 265 });
  b += arrow([[505, 335], [505, 195]], { label: 'corriger\npuis resoumettre', lx: 580, ly: 265 });
  b += arrow([[220, 195], [220, 347]], { label: 'supprimer', lx: 220, ly: 265 });
  b += arrow([[405, 360], [233, 360]], { label: 'supprimer', lx: 320, ly: 360 });
  b += `<path d="M190 145 C 175 95, 265 95, 250 145" fill="none" stroke="${LINE}" stroke-width="1.5" marker-end="url(#arr)"/>` + label(220, 92, 'modifier');
  b += txt(740, 225, 'compté dans le budget du projet', { size: 12.5, fill: TEAL, italic: true });
  b += txt(620, 410, 'Modifiable seulement en Brouillon ou Rejeté (RG03)', { size: 12.5, fill: MUTED, italic: true, anchor: 'start' });
  D['etats-cycle-de-vie'] = svg(1200, 440, b);
}

// 4. Modèle de données
{
  let b = ''; const RH = 25, HW = 380;
  const table = (x, y, name, tech, cols) => {
    const h = 46 + cols.length * RH + 10; let s = rect(x, y, HW, h, { rx: 6 }) + `<path d="M${x} ${y + 46} H${x + HW}" stroke="${LINE}"/>` + `<rect x="${x + .75}" y="${y + .75}" width="${HW - 1.5}" height="45" rx="6" fill="#f5f5f4"/>`;
    s += txt(x + 14, y + 23, name, { size: 16, weight: 700, anchor: 'start' }) + txt(x + HW - 14, y + 23, tech, { size: 12.5, fill: MUTED, anchor: 'end' });
    cols.forEach(([c, t, k], i) => { const yy = y + 46 + 18 + i * RH; s += txt(x + 14, yy, (k ? k + '  ' : '') + c, { size: 13.5, anchor: 'start', weight: k === 'PK' ? 600 : 400, fill: k ? INK : '#292524' }) + txt(x + HW - 14, yy, t, { size: 12.5, fill: MUTED, anchor: 'end' }); });
    return [s, h];
  };
  const tabs = [
    [40, 40, 'Client', 'tps_client', [['Nom', 'texte', 'PK'], ['E-mail', 'e-mail'], ['Téléphone', 'téléphone'], ['Adresse', 'texte']]],
    [560, 40, 'Projet', 'tps_projet', [['Numéro PRJ-0001', 'numérotation', 'PK'], ['Nom du projet', 'texte'], ['Client', 'recherche', 'FK'], ['Chef de projet', 'recherche', 'FK'], ['Budget en heures', 'décimal'], ['Heures consommées', 'cumul'], ['% du budget', 'formule'], ['Statut du projet', 'choix']]],
    [1080, 40, 'Tâche', 'tps_tache', [['Nom de la tâche', 'texte', 'PK'], ['Projet', 'recherche', 'FK'], ['Heures prévues', 'décimal'], ['Facturable', 'oui/non']]],
    [40, 470, 'Ressource', 'tps_ressource', [['Nom complet', 'texte', 'PK'], ['Utilisateur Microsoft', 'recherche'], ['E-mail', 'e-mail'], ['Fonction', 'texte'], ['Taux horaire facturé', 'devise'], ['Coût horaire', 'devise'], ['Actif', 'oui/non']]],
    [560, 420, 'Saisie de temps', 'tps_saisietemps', [['Numéro TPS-0001', 'numérotation', 'PK'], ['Ressource', 'recherche', 'FK'], ['Projet', 'recherche', 'FK'], ['Tâche', 'recherche', 'FK'], ['Date', 'date'], ['Heures (0,25 à 12)', 'décimal'], ['Description', 'texte'], ['Facturable', 'oui/non'], ['Statut', 'choix'], ['Date de décision', 'date et heure'], ['Commentaire de rejet', 'texte']]]];
  const card = (x, y, t) => txt(x, y, t, { size: 13, weight: 600, fill: TEAL });
  // relations (dessinées avant les tables)
  b += arrow([[420, 100], [560, 100]], { head: false, label: 'commande', lx: 490, ly: 100 }) + card(432, 86, '1') + card(540, 86, 'N');
  b += arrow([[420, 520], [470, 520], [470, 155], [560, 155]], { head: false, label: 'dirige', lx: 470, ly: 330 }) + card(432, 506, '1') + card(540, 141, 'N');
  b += arrow([[940, 100], [1080, 100]], { head: false, label: 'contient', lx: 1010, ly: 100 }) + card(952, 86, '1') + card(1060, 86, 'N');
  b += arrow([[750, 300], [750, 420]], { head: false, label: 'reçoit', lx: 750, ly: 362 }) + card(764, 314, '1') + card(764, 406, 'N');
  b += arrow([[1270, 192], [1270, 560], [940, 560]], { head: false, label: 'détaille', lx: 1270, ly: 380 }) + card(1284, 208, '1') + card(956, 546, 'N');
  b += arrow([[420, 600], [560, 600]], { head: false, label: 'déclare', lx: 490, ly: 600 }) + card(432, 586, '1') + card(540, 586, 'N');
  tabs.forEach(t => b += table(...t)[0]);
  b += txt(1080, 760, 'PK : colonne principale   FK : colonne de recherche (relation N:1)', { size: 13, fill: MUTED, anchor: 'start' });
  D['modele-donnees'] = svg(1500, 790, b);
}

// 5. Architecture
{
  let b = ''; const col = (x, t) => txt(x, 32, t, { size: 13, weight: 600, fill: MUTED });
  b += col(130, 'UTILISATEURS') + col(460, 'INTERFACES') + col(860, 'PROCESSUS') + col(1330, 'DONNÉES');
  const U = (y, t) => task(130, y, 170, 46, t, { rx: 23 });
  b += U(130, 'Employé') + U(230, 'Chef de projet') + U(330, 'Comptable') + U(560, 'Direction');
  const C = (x, y, w, h, title, sub, o = {}) => rect(x, y, w, h, { rx: 10, ...o }) + txt(x + w / 2, y + 30, title, { size: 17, weight: 700 }) + txt(x + w / 2, y + 30 + 18 + (sub.split('\n').length - 1) * 8, sub, { size: 13, fill: MUTED });
  b += C(320, 90, 280, 120, 'Power Apps', 'Application Canvas\n5 écrans, profils');
  b += C(320, 290, 280, 110, 'Approbations · Outlook', 'Demande au chef de projet\nE-mail du résultat');
  b += C(320, 500, 280, 110, 'Power BI Desktop', 'Rentabilité par projet\nfiltres, rôle Employé');
  b += C(720, 250, 280, 110, 'Power Automate', 'Flux « Approbation\ndes heures »');
  b += rect(1100, 60, 460, 600, { rx: 12, fill: TEAL_BG, stroke: TEAL }) + txt(1330, 92, 'Microsoft Dataverse', { size: 18, weight: 700, fill: TEAL }) + txt(1330, 116, 'solution « Gestion des temps » · préfixe tps', { size: 12.5, fill: MUTED });
  [['Tables', 'Client, Ressource, Projet, Tâche,\nSaisie de temps'], ['Logique métier', 'règles RG01 à RG05, cumul des heures,\npourcentage du budget'], ['Sécurité', 'rôles TPS Employé, Chef de projet,\nComptable'], ['API Web OData v4', 'exposition par Web Services']]
    .forEach(([t, s], i) => { const y = 145 + i * 125; b += rect(1130, y, 400, 100, { rx: 8 }) + txt(1150, y + 30, t, { size: 15.5, weight: 600, anchor: 'start' }) + txt(1150, y + 66, s, { size: 13, fill: '#57534e', anchor: 'start' }); });
  b += arrow([[215, 130], [320, 140]]) + arrow([[215, 230], [320, 170]]) + arrow([[215, 330], [320, 195]]);
  b += arrow([[215, 240], [320, 330]]);
  b += arrow([[215, 560], [320, 555]]);
  b += arrow([[600, 130], [1100, 130]], { label: 'connecteur Dataverse : lecture et écriture', lx: 850, ly: 130 });
  b += arrow([[600, 180], [720, 270]], { dash: true, label: 'appel du flux\n(SaisieId)', lx: 650, ly: 232 });
  b += arrow([[1000, 300], [1100, 300]]) + txt(1050, 278, 'lire / écrire', { size: 13, fill: '#44403c' });
  b += arrow([[720, 340], [600, 340]]) + txt(660, 322, 'demande', { size: 13, fill: '#44403c' });
  b += arrow([[1100, 555], [600, 555]], { label: 'import des tables', lx: 850, ly: 555 });
  b += txt(320, 690, 'Trait plein : réalisé et testé.   Pointillé : prévu (l\'application change le statut directement ; le flux est déclenché à part).', { size: 12.5, fill: MUTED, anchor: 'start' });
  D['architecture'] = svg(1600, 720, b);
}

// 6. Séquence
{
  let b = ''; const P = [['Employé', 100], ['Power Apps', 320], ['Dataverse', 560], ['Power Automate', 880], ['Approbations', 1140], ['Chef de projet', 1380]];
  const X = Object.fromEntries(P); let y = 125, n = 1; const Y = {}; let m = '';
  const msg = (a, z, t, o = {}) => { const xa = X[a], xz = X[z], dir = xz > xa ? 1 : -1;
    m += arrow([[xa + dir * 7, y], [xz - dir * 9, y]], { dash: o.ret, open: o.ret }) + label((xa + xz) / 2, y - 15, (o.ret ? '' : (n++) + '. ') + t, { lsize: 13.5, lfill: o.ret ? MUTED : INK });
    if (o.key) Y[o.key] = y; y += o.gap || 56; };
  msg('Employé', 'Power Apps', 'Soumettre la saisie', { key: 'a1' });
  msg('Power Apps', 'Dataverse', 'Statut = Soumis', { key: 'd1' });
  msg('Dataverse', 'Power Apps', 'ligne mise à jour', { ret: true, key: 'd2' });
  msg('Power Apps', 'Power Automate', 'Exécuter le flux (SaisieId)', { key: 'f1' });
  msg('Power Automate', 'Dataverse', 'Obtenir la ligne par ID', { key: 'd3' });
  msg('Dataverse', 'Power Automate', 'saisie (projet, heures, ressource)', { ret: true, key: 'd4' });
  msg('Power Automate', 'Approbations', "Démarrer l'approbation", { key: 'p1' });
  msg('Approbations', 'Chef de projet', 'Demande (e-mail, centre)');
  msg('Chef de projet', 'Approbations', 'Approuver / Rejeter');
  msg('Approbations', 'Power Automate', 'résultat (outcome)', { ret: true, key: 'p2', gap: 40 });
  const L = X['Dataverse'] - 120, R = X['Power Automate'] + 150, top = y;
  y = top + 54; msg('Power Automate', 'Dataverse', 'Statut = Approuvé, date de décision', { key: 'd5', gap: 0 });
  const sep = y + 24; y = sep + 54; msg('Power Automate', 'Dataverse', 'Statut = Rejeté, date, commentaire', { key: 'd6', gap: 0 });
  const bot = y + 22; y = bot + 56;
  msg('Power Automate', 'Employé', 'E-mail du résultat (connecteur Courrier)', { key: 'e1' });
  const H = y + 10;
  P.forEach(([nm, x]) => { b += `<path d="M${x} 70 V${H - 10}" stroke="${BORDER}" stroke-width="1.5" stroke-dasharray="5 5"/>` + task(x, 42, 180, 48, nm, { rx: 6, weight: 600, fill: nm === 'Power Automate' ? TEAL_BG : '#fff', stroke: nm === 'Power Automate' ? TEAL : LINE }); });
  b += `<rect x="${L}" y="${top}" width="${R - L}" height="${bot - top}" fill="none" stroke="${MUTED}"/><path d="M${L} ${top} h46 v18 l-8 8 h-38 z" fill="#f5f5f4" stroke="${MUTED}"/>` + txt(L + 20, top + 13, 'alt', { size: 12.5, weight: 700 });
  b += txt(L + 58, top + 14, '[résultat = Approve]', { size: 12.5, fill: MUTED, italic: true, anchor: 'start' }) + `<path d="M${L} ${sep} H${R}" stroke="${MUTED}" stroke-dasharray="5 4"/>` + txt(L + 10, sep + 16, '[sinon]', { size: 12.5, fill: MUTED, italic: true, anchor: 'start' });
  const act = (w, y1, y2) => `<rect x="${X[w] - 6}" y="${y1}" width="12" height="${y2 - y1}" fill="#fff" stroke="${LINE}"/>`;
  b += act('Power Apps', Y.a1 - 8, Y.f1 + 10) + act('Power Automate', Y.f1 - 8, Y.e1 + 10) + act('Approbations', Y.p1 - 8, Y.p2 + 10) + act('Dataverse', Y.d1 - 8, Y.d2 + 10) + act('Dataverse', Y.d3 - 8, Y.d4 + 10);
  b += m;
  D['sequence-approbation'] = svg(1500, H, b);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const br = await chromium.launch({ channel: 'msedge' }); const p = await br.newPage({ deviceScaleFactor: 2 });
  for (const [k, s] of Object.entries(D)) {
    fs.writeFileSync(`${OUT}/${k}.svg`, s);
    await p.setContent(`<body style="margin:0">${s}</body>`); const el = await p.$('svg'); await el.screenshot({ path: `${OUT}/${k}.png` });
  }
  await br.close(); console.log('ok', Object.keys(D).join(' '));
})();
