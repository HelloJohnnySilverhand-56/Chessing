// --- WEB AUDIO SYNTHESIZER ---
let soundEnabled = true;
let audioCtx = null;

function playTone(freq, type, duration, delay = 0, vol = 0.14) {
  if (!soundEnabled) return;
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
  gain.gain.setValueAtTime(vol, audioCtx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(audioCtx.currentTime + delay);
  osc.stop(audioCtx.currentTime + delay + duration);
}

function playMoveSound(type) {
  if (type === "move") playTone(260, "triangle", 0.08);
  else if (type === "capture") { playTone(180, "sawtooth", 0.09); playTone(120, "triangle", 0.12, 0.03); }
  else if (type === "castle") { playTone(260, "triangle", 0.07); playTone(330, "triangle", 0.09, 0.08); }
  else if (type === "check") { playTone(520, "sine", 0.12); playTone(660, "sine", 0.15, 0.09); }
  else if (type === "promote") { playTone(440, "triangle", 0.08); playTone(554, "triangle", 0.08, 0.07); playTone(659, "triangle", 0.14, 0.14); }
  else if (type === "gameover") { playTone(440, "sine", 0.15); playTone(349, "sine", 0.15, 0.14); playTone(261, "sine", 0.25, 0.28); }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  document.getElementById("soundBtn").textContent = soundEnabled ? "Sound: ON" : "Sound: OFF";
}

// --- CACHED SVG PIECES (ZERO RE-GENERATION LAG) ---
const SVG_CACHE = {};
function getPieceSVG(piece) {
  if (SVG_CACHE[piece]) return SVG_CACHE[piece];
  const isW = piece === piece.toUpperCase();
  const fill = isW ? "#ffffff" : "#1f2937";
  const stroke = isW ? "#1f2937" : "#f9fafb";
  const detail = isW ? "#1f2937" : "#e5e7eb";
  const type = piece.toLowerCase();

  const shapes = {
    p: `<circle cx="22.5" cy="14" r="5" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/><path d="M15 35h15l-2-10c2-1.5 2-4.5 0-6h-11c-2 1.5-2 4.5 0 6l-2 10z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/><rect x="11" y="35" width="23" height="4" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>`,
    r: `<path d="M12 10h4v4h4.5v-4h4v4h4.5v-4h4v7l-3 3v13l3 3v3H12v-3l3-3V20l-3-3v-7z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/><line x1="15" y1="20" x2="30" y2="20" stroke="${detail}" stroke-width="1.8"/><line x1="15" y1="33" x2="30" y2="33" stroke="${detail}" stroke-width="1.8"/>`,
    n: `<path d="M13 38h19v-3l-2-3c1-6 1-13-4-17l1-5-4 2c-4-1-9 1-11 6l-2 5 5 2c1-2 3-3 5-3-1 4-5 6-7 10l-1 3v3z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="17.5" cy="18.5" r="1.3" fill="${detail}"/>`,
    b: `<circle cx="22.5" cy="9" r="2.5" fill="${fill}" stroke="${stroke}" stroke-width="2"/><path d="M22.5 12c-5 4-7 10-5 17l-2 4v3h14v-3l-2-4c2-7 0-13-5-17z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/><line x1="22.5" y1="17" x2="22.5" y2="24" stroke="${detail}" stroke-width="2"/><line x1="19.5" y1="20.5" x2="25.5" y2="20.5" stroke="${detail}" stroke-width="2"/><rect x="12" y="36" width="21" height="3.5" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>`,
    q: `<circle cx="10" cy="14" r="2.2" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/><circle cx="16.5" cy="11" r="2.2" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/><circle cx="22.5" cy="10" r="2.2" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/><circle cx="28.5" cy="11" r="2.2" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/><circle cx="35" cy="14" r="2.2" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/><path d="M11 16l4 17h15l4-17-6 7-5.5-10-5.5 10-6-7z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/><rect x="13" y="33" width="19" height="5" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>`,
    k: `<line x1="22.5" y1="6" x2="22.5" y2="13" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round"/><line x1="19" y1="9.5" x2="26" y2="9.5" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round"/><path d="M22.5 13c-6 2-10 7-8 14l2 6h13l2-6c2-7-2-12-9-14z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/><rect x="13" y="33" width="19" height="5" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>`
  };
  SVG_CACHE[piece] = `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">${shapes[type]}</svg>`;
  return SVG_CACHE[piece];
}

// --- CHESS ENGINE & EVALUATION ---
const VALUES = { p: 100, n: 320, b: 330, r: 500, q: 920, k: 20000 };
const PST = {
  p: [[0,0,0,0,0,0,0,0],[50,50,50,50,50,50,50,50],[10,10,20,30,30,20,10,10],[5,5,10,25,25,10,5,5],[0,0,0,22,22,0,0,0],[5,-5,-10,0,0,-10,-5,5],[5,10,10,-20,-20,10,10,5],[0,0,0,0,0,0,0,0]],
  n: [[-50,-40,-30,-30,-30,-30,-40,-50],[-40,-20,0,5,5,0,-20,-40],[-30,5,10,15,15,10,5,-30],[-30,5,15,22,22,15,5,-30],[-30,0,15,22,22,15,0,-30],[-30,5,10,15,15,10,5,-30],[-40,-20,0,5,5,0,-20,-40],[-50,-40,-30,-30,-30,-30,-40,-50]],
  b: [[-20,-10,-10,-10,-10,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,10,10,5,0,-10],[-10,5,5,10,10,5,5,-10],[-10,0,10,10,10,10,0,-10],[-10,10,10,10,10,10,10,-10],[-10,5,0,0,0,0,5,-10],[-20,-10,-10,-10,-10,-10,-10,-20]],
  r: [[0,0,0,0,0,0,0,0],[5,10,10,10,10,10,10,5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[0,0,0,5,5,0,0,0]],
  q: [[-20,-10,-10,-5,-5,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,5,5,5,0,-10],[-5,0,5,5,5,5,0,-5],[0,0,5,5,5,5,0,-5],[-10,5,5,5,5,5,0,-10],[-10,0,5,0,0,0,0,-10],[-20,-10,-10,-5,-5,-10,-10,-20]],
  k: [[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-20,-30,-30,-40,-40,-30,-30,-20],[-10,-20,-20,-20,-20,-20,-20,-10],[20,20,0,0,0,0,20,20],[20,30,10,0,0,10,30,20]]
};

let board = [];
let turn = "w";
let playerColor = "w";
let castling = { wK: true, wQ: true, bK: true, bQ: true };
let epTarget = null;
let history = [];
let positionCounts = {};
let selected = null;
let legalMovesForSelected = [];
let lastMove = null;
let lastBadge = null; // { r, c, label, symbol, cls }
let gameOver = false;
let drawCooldown = 0;
let dragState = null;
let pendingPromoMove = null;

// Build static 64-square DOM once for lag-free updates
const squareEls = [];
function buildBoardDOM() {
  const boardEl = document.getElementById("board");
  boardEl.innerHTML = "";
  squareEls.length = 0;
  for (let i = 0; i < 64; i++) {
    const sq = document.createElement("div");
    sq.className = "square";
    boardEl.appendChild(sq);
    squareEls.push(sq);
  }
}

function setBotMsg(text) {
  document.getElementById("botMsg").textContent = `Bot: "${text}"`;
}

function getPositionKey() {
  let key = turn + ":";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) key += board[r][c] || ".";
  }
  return key;
}

function recordPosition() {
  const key = getPositionKey();
  positionCounts[key] = (positionCounts[key] || 0) + 1;
  return positionCounts[key];
}

function initState() {
  board = [
    ["r","n","b","q","k","b","n","r"],
    ["p","p","p","p","p","p","p","p"],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    ["P","P","P","P","P","P","P","P"],
    ["R","N","B","Q","K","B","N","R"]
  ];
  turn = "w";
  castling = { wK: true, wQ: true, bK: true, bQ: true };
  epTarget = null;
  history = [];
  positionCounts = {};
  selected = null;
  legalMovesForSelected = [];
  lastMove = null;
  lastBadge = null;
  gameOver = false;
  drawCooldown = 0;
  dragState = null;
  pendingPromoMove = null;
  document.getElementById("promoModal").classList.add("hidden");
  document.getElementById("dragGhost").style.display = "none";
  document.getElementById("drawBtn").disabled = false;
  recordPosition();
}

const isWhite = p => p && p === p.toUpperCase();
const colorOf = p => !p ? null : (isWhite(p) ? "w" : "b");
const inBounds = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

function cloneState() {
  return {
    board: board.map(row => row.slice()),
    turn,
    castling: { ...castling },
    epTarget: epTarget ? { ...epTarget } : null,
    lastMove: lastMove ? { ...lastMove } : null,
    lastBadge: lastBadge ? { ...lastBadge } : null,
    positionCounts: { ...positionCounts }
  };
}

function restoreState(s) {
  board = s.board.map(row => row.slice());
  turn = s.turn;
  castling = { ...s.castling };
  epTarget = s.epTarget ? { ...s.epTarget } : null;
  lastMove = s.lastMove ? { ...s.lastMove } : null;
  lastBadge = s.lastBadge ? { ...s.lastBadge } : null;
  if (s.positionCounts) positionCounts = { ...s.positionCounts };
}

function getPseudoMoves(color, ignoreCastle = false) {
  const moves = [];
  const dir = color === "w" ? -1 : 1;
  const startRow = color === "w" ? 6 : 1;
  const promoRow = color === "w" ? 0 : 7;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || colorOf(p) !== color) continue;
      const type = p.toLowerCase();

      if (type === "p") {
        if (inBounds(r + dir, c) && !board[r + dir][c]) {
          moves.push({ fromR: r, fromC: c, toR: r + dir, toC: c, promo: r + dir === promoRow });
          if (r === startRow && !board[r + 2 * dir][c]) {
            moves.push({ fromR: r, fromC: c, toR: r + 2 * dir, toC: c, doublePawn: true });
          }
        }
        for (const dc of [-1, 1]) {
          const nr = r + dir, nc = c + dc;
          if (!inBounds(nr, nc)) continue;
          const target = board[nr][nc];
          if (target && colorOf(target) !== color) {
            moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, promo: nr === promoRow });
          } else if (epTarget && epTarget.r === nr && epTarget.c === nc) {
            moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, ep: true });
          }
        }
      } else if (type === "n") {
        const jumps = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
        for (const [dr, dc] of jumps) {
          const nr = r + dr, nc = c + dc;
          if (inBounds(nr, nc) && colorOf(board[nr][nc]) !== color) {
            moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
          }
        }
      } else if (type === "k") {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (!dr && !dc) continue;
            const nr = r + dr, nc = c + dc;
            if (inBounds(nr, nc) && colorOf(board[nr][nc]) !== color) {
              moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
            }
          }
        }
        if (!ignoreCastle) {
          const row = color === "w" ? 7 : 0;
          if (r === row && c === 4 && !isKingInCheck(color)) {
            if ((color === "w" ? castling.wK : castling.bK) &&
                !board[row][5] && !board[row][6] &&
                !isSquareAttacked(row, 5, color) && !isSquareAttacked(row, 6, color)) {
              moves.push({ fromR: row, fromC: 4, toR: row, toC: 6, castle: "K" });
            }
            if ((color === "w" ? castling.wQ : castling.bQ) &&
                !board[row][3] && !board[row][2] && !board[row][1] &&
                !isSquareAttacked(row, 3, color) && !isSquareAttacked(row, 2, color)) {
              moves.push({ fromR: row, fromC: 4, toR: row, toC: 2, castle: "Q" });
            }
          }
        }
      } else {
        const dirs = [];
        if (type === "r" || type === "q") dirs.push([-1,0],[1,0],[0,-1],[0,1]);
        if (type === "b" || type === "q") dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
        for (const [dr, dc] of dirs) {
          let nr = r + dr, nc = c + dc;
          while (inBounds(nr, nc)) {
            const target = board[nr][nc];
            if (!target) {
              moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
            } else {
              if (colorOf(target) !== color) moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
              break;
            }
            nr += dr; nc += dc;
          }
        }
      }
    }
  }
  return moves;
}

function isSquareAttacked(r, c, defenderColor) {
  const attacker = defenderColor === "w" ? "b" : "w";
  return getPseudoMoves(attacker, true).some(m => m.toR === r && m.toC === c);
}

function isKingInCheck(color) {
  const kingChar = color === "w" ? "K" : "k";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === kingChar) return isSquareAttacked(r, c, color);
    }
  }
  return false;
}

function applyMoveRaw(m) {
  const p = board[m.fromR][m.fromC];
  if (m.promo) {
    const choice = m.promoPiece || "q";
    board[m.toR][m.toC] = isWhite(p) ? choice.toUpperCase() : choice.toLowerCase();
  } else {
    board[m.toR][m.toC] = p;
  }
  board[m.fromR][m.fromC] = null;

  if (m.ep) board[m.fromR][m.toC] = null;
  if (m.castle === "K") {
    board[m.fromR][5] = board[m.fromR][7];
    board[m.fromR][7] = null;
  } else if (m.castle === "Q") {
    board[m.fromR][3] = board[m.fromR][0];
    board[m.fromR][0] = null;
  }

  if (p === "K") { castling.wK = false; castling.wQ = false; }
  if (p === "k") { castling.bK = false; castling.bQ = false; }
  if ((m.fromR === 7 && m.fromC === 0) || (m.toR === 7 && m.toC === 0)) castling.wQ = false;
  if ((m.fromR === 7 && m.fromC === 7) || (m.toR === 7 && m.toC === 7)) castling.wK = false;
  if ((m.fromR === 0 && m.fromC === 0) || (m.toR === 0 && m.toC === 0)) castling.bQ = false;
  if ((m.fromR === 0 && m.fromC === 7) || (m.toR === 0 && m.toC === 7)) castling.bK = false;

  epTarget = m.doublePawn ? { r: (m.fromR + m.toR) / 2, c: m.fromC } : null;
  turn = turn === "w" ? "b" : "w";
  lastMove = m;
}

function getLegalMoves(color) {
  const pseudo = getPseudoMoves(color);
  const legal = [];
  for (const m of pseudo) {
    const snap = cloneState();
    applyMoveRaw(m);
    if (!isKingInCheck(color)) legal.push(m);
    restoreState(snap);
  }
  return legal;
}

function evaluate() {
  let score = 0;
  let wBishops = 0, bBishops = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      const type = p.toLowerCase();
      const w = isWhite(p);
      if (type === "b") { if (w) wBishops++; else bBishops++; }
      let val = VALUES[type];
      if (PST[type]) val += w ? PST[type][r][c] : PST[type][7 - r][c];
      score += w ? val : -val;
    }
  }
  if (wBishops >= 2) score += 35;
  if (bBishops >= 2) score -= 35;
  return score;
}

function scoreMoveForOrdering(m) {
  let s = 0;
  const victim = board[m.toR][m.toC];
  const attacker = board[m.fromR][m.fromC];
  if (victim) s += 10 * VALUES[victim.toLowerCase()] - VALUES[attacker.toLowerCase()];
  if (m.promo) s += 800;
  if (m.castle) s += 60;
  return s;
}

function quiescence(alpha, beta, isMax, qDepth = 0) {
  const standPat = evaluate();
  if (qDepth >= 2) return standPat;
  if (isMax) {
    if (standPat >= beta) return beta;
    if (alpha < standPat) alpha = standPat;
    const moves = getLegalMoves("w").filter(m => board[m.toR][m.toC] || m.promo);
    moves.sort((a, b) => scoreMoveForOrdering(b) - scoreMoveForOrdering(a));
    for (const m of moves) {
      const snap = cloneState();
      applyMoveRaw(m);
      const score = quiescence(alpha, beta, false, qDepth + 1);
      restoreState(snap);
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  } else {
    if (standPat <= alpha) return alpha;
    if (beta > standPat) beta = standPat;
    const moves = getLegalMoves("b").filter(m => board[m.toR][m.toC] || m.promo);
    moves.sort((a, b) => scoreMoveForOrdering(b) - scoreMoveForOrdering(a));
    for (const m of moves) {
      const snap = cloneState();
      applyMoveRaw(m);
      const score = quiescence(alpha, beta, true, qDepth + 1);
      restoreState(snap);
      if (score <= alpha) return alpha;
      if (score < beta) beta = score;
    }
    return beta;
  }
}

function minimax(depth, alpha, beta, isMax) {
  const color = isMax ? "w" : "b";
  const moves = getLegalMoves(color);
  if (moves.length === 0) {
    return isKingInCheck(color) ? (isMax ? -99999 - depth : 99999 + depth) : 0;
  }
  if (depth === 0) return quiescence(alpha, beta, isMax, 0);

  moves.sort((a, b) => scoreMoveForOrdering(b) - scoreMoveForOrdering(a));
  if (isMax) {
    let best = -Infinity;
    for (const m of moves) {
      const snap = cloneState();
      applyMoveRaw(m);
      const key = getPositionKey();
      const val = (positionCounts[key] || 0) >= 2 ? 0 : minimax(depth - 1, alpha, beta, false);
      restoreState(snap);
      best = Math.max(best, val);
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const m of moves) {
      const snap = cloneState();
      applyMoveRaw(m);
      const key = getPositionKey();
      const val = (positionCounts[key] || 0) >= 2 ? 0 : minimax(depth - 1, alpha, beta, true);
      restoreState(snap);
      best = Math.min(best, val);
      beta = Math.min(beta, best);
      if (beta <= alpha) break;
    }
    return best;
  }
}

// --- MOVE CLASSIFICATION (BOOK, BRILLIANT, BEST, EXCELLENT, GOOD, INACCURACY, MISTAKE, BLUNDER) ---
function classifyPlayerMove(prevSnap, chosenMove) {
  const moveNum = history.length;
  const movedPiece = prevSnap.board[chosenMove.fromR][chosenMove.fromC];
  const wasCapture = prevSnap.board[chosenMove.toR][chosenMove.toC] || chosenMove.ep;

  // Book opening detection (first 6 ply standard central/developing moves)
  if (moveNum <= 6 && !wasCapture) {
    const type = movedPiece.toLowerCase();
    if (type === "p" && (chosenMove.toC === 2 || chosenMove.toC === 3 || chosenMove.toC === 4)) {
      return { label: "Book", symbol: "📖", cls: "badge-book" };
    }
    if ((type === "n" || type === "b") && (chosenMove.toR >= 2 && chosenMove.toR <= 5)) {
      return { label: "Book", symbol: "📖", cls: "badge-book" };
    }
    if (chosenMove.castle) {
      return { label: "Book", symbol: "📖", cls: "badge-book" };
    }
  }

  // Evaluate best possible move from previous state vs player's chosen move (fast depth-2 lookahead)
  const currentSnap = cloneState();
  restoreState(prevSnap);
  const allMoves = getLegalMoves(playerColor);
  const isPlayerWhite = playerColor === "w";
  let bestScore = isPlayerWhite ? -Infinity : Infinity;

  for (const m of allMoves) {
    const s = cloneState();
    applyMoveRaw(m);
    const sc = minimax(1, -Infinity, Infinity, !isPlayerWhite);
    restoreState(s);
    if (isPlayerWhite ? sc > bestScore : sc < bestScore) bestScore = sc;
  }

  restoreState(currentSnap);
  const playedScore = minimax(1, -Infinity, Infinity, !isPlayerWhite);

  const bestFromPlayer = isPlayerWhite ? bestScore : -bestScore;
  const playedFromPlayer = isPlayerWhite ? playedScore : -playedScore;
  const cpLoss = bestFromPlayer - playedFromPlayer;

  // Brilliant check: sacrifices material (lands on attacked square with higher value piece) yet maintains top evaluation
  const landedPieceVal = VALUES[board[chosenMove.toR][chosenMove.toC].toLowerCase()];
  const capturedVal = wasCapture ? (prevSnap.board[chosenMove.toR][chosenMove.toC] ? VALUES[prevSnap.board[chosenMove.toR][chosenMove.toC].toLowerCase()] : 100) : 0;
  const isSacrifice = landedPieceVal > capturedVal + 150 && isSquareAttacked(chosenMove.toR, chosenMove.toC, playerColor);

  if (isSacrifice && cpLoss <= 35 && playedFromPlayer >= -50) {
    return { label: "Brilliant", symbol: "!!", cls: "badge-brilliant" };
  }
  if (cpLoss <= 15) return { label: "Best", symbol: "★", cls: "badge-best" };
  if (cpLoss <= 45) return { label: "Excellent", symbol: "!", cls: "badge-excellent" };
  if (cpLoss <= 95) return { label: "Good", symbol: "✓", cls: "badge-good" };
  if (cpLoss <= 180) return { label: "Inaccuracy", symbol: "?!", cls: "badge-inaccuracy" };
  if (cpLoss <= 320) return { label: "Mistake", symbol: "?", cls: "badge-mistake" };
  return { label: "Blunder", symbol: "??", cls: "badge-blunder" };
}

function aiTurn() {
  if (gameOver) return;
  const aiColor = playerColor === "w" ? "b" : "w";
  const moves = getLegalMoves(aiColor);
  if (moves.length === 0) { render(); return; }

  const depth = parseInt(document.getElementById("depth").value, 10);
  moves.sort(() => Math.random() - 0.5);
  moves.sort((a, b) => scoreMoveForOrdering(b) - scoreMoveForOrdering(a));

  let bestMove = moves[0];
  let bestVal = aiColor === "w" ? -Infinity : Infinity;

  for (const m of moves) {
    const snap = cloneState();
    applyMoveRaw(m);
    const key = getPositionKey();
    const val = (positionCounts[key] || 0) >= 2 ? 0 : minimax(depth - 1, -Infinity, Infinity, aiColor === "b");
    restoreState(snap);

    if (aiColor === "w" ? val > bestVal : val < bestVal) {
      bestVal = val;
      bestMove = m;
    }
  }

  const captured = board[bestMove.toR][bestMove.toC] || bestMove.ep;
  applyMoveRaw(bestMove);
  const reps = recordPosition();
  if (drawCooldown > 0) drawCooldown--;

  if (reps >= 3) {
    gameOver = true;
    playMoveSound("gameover");
    setBotMsg("Threefold repetition! Automatic draw.");
  } else if (isKingInCheck(playerColor)) {
    playMoveSound("check");
  } else if (bestMove.promo) {
    playMoveSound("promote");
  } else if (bestMove.castle) {
    playMoveSound("castle");
  } else if (captured) {
    playMoveSound("capture");
  } else {
    playMoveSound("move");
  }

  render();
}

function offerDraw() {
  if (gameOver || turn !== playerColor) return;
  if (drawCooldown > 0) {
    setBotMsg(`Play at least ${drawCooldown} more move(s) before offering a draw again.`);
    return;
  }
  const rawEval = evaluate();
  const aiColor = playerColor === "w" ? "b" : "w";
  const aiAdvantage = aiColor === "w" ? rawEval : -rawEval;

  if (history.length < 6 && aiAdvantage > -150) {
    drawCooldown = 3;
    setBotMsg("The game just started! Let's play a few more moves first.");
    return;
  }

  if (aiAdvantage <= 80) {
    gameOver = true;
    document.getElementById("drawBtn").disabled = true;
    playMoveSound("gameover");
    setBotMsg(aiAdvantage < -150 ? "You're clearly winning... I gladly accept the draw!" : "Balanced game—draw accepted!");
    render(true);
  } else {
    drawCooldown = 4;
    setBotMsg(aiAdvantage > 400 ? "No way! I'm way ahead—let's play this out." : "I think I have a slight edge here. Let's keep playing!");
  }
}

function promptPromotion(move) {
  pendingPromoMove = move;
  const modal = document.getElementById("promoModal");
  const choicesEl = document.getElementById("promoChoices");
  choicesEl.innerHTML = "";
  const pieces = ["q", "r", "b", "n"];
  for (const type of pieces) {
    const pChar = playerColor === "w" ? type.toUpperCase() : type;
    const btn = document.createElement("button");
    btn.className = "promo-btn";
    btn.innerHTML = getPieceSVG(pChar);
    btn.onclick = () => {
      modal.classList.add("hidden");
      const finalMove = { ...pendingPromoMove, promoPiece: type };
      pendingPromoMove = null;
      commitPlayerMove(finalMove);
    };
    choicesEl.appendChild(btn);
  }
  modal.classList.remove("hidden");
}

function executePlayerMove(chosenMove) {
  if (chosenMove.promo && !chosenMove.promoPiece) {
    promptPromotion(chosenMove);
    return;
  }
  commitPlayerMove(chosenMove);
}

function commitPlayerMove(chosenMove) {
  const prevSnap = cloneState();
  history.push(prevSnap);
  const captured = board[chosenMove.toR][chosenMove.toC] || chosenMove.ep;

  applyMoveRaw(chosenMove);
  const reps = recordPosition();
  selected = null;
  legalMovesForSelected = [];

  const aiColor = playerColor === "w" ? "b" : "w";
  if (isKingInCheck(aiColor)) playMoveSound("check");
  else if (chosenMove.promo) playMoveSound("promote");
  else if (chosenMove.castle) playMoveSound("castle");
  else if (captured) playMoveSound("capture");
  else playMoveSound("move");

  // Render piece movement immediately so UI feels instant (zero drag-drop lag)
  render();

  if (reps >= 3) {
    gameOver = true;
    playMoveSound("gameover");
    setBotMsg("Threefold repetition! The game is a draw.");
    render();
    return;
  }

  // Run move rating + AI response asynchronously on next frame
  setTimeout(() => {
    const rating = classifyPlayerMove(prevSnap, chosenMove);
    lastBadge = { r: chosenMove.toR, c: chosenMove.toC, ...rating };
    setBotMsg(`Your move: ${rating.label} (${rating.symbol})`);
    render();

    if (!gameOver) {
      document.getElementById("status").textContent = "AI is thinking...";
      setTimeout(aiTurn, 40);
    }
  }, 20);
}

// --- DRAG & DROP + CLICK HANDLERS ---
function getSquareFromCoords(clientX, clientY) {
  const rect = document.getElementById("board").getBoundingClientRect();
  if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return null;
  const vc = Math.floor(((clientX - rect.left) / rect.width) * 8);
  const vr = Math.floor(((clientY - rect.top) / rect.height) * 8);
  if (vr < 0 || vr > 7 || vc < 0 || vc > 7) return null;
  return { r: playerColor === "w" ? vr : 7 - vr, c: playerColor === "w" ? vc : 7 - vc };
}

function startDrag(e, r, c) {
  if (gameOver || turn !== playerColor || pendingPromoMove) return;
  const p = board[r][c];
  if (!p || colorOf(p) !== playerColor) return;

  e.preventDefault();
  const allLegal = getLegalMoves(playerColor);
  selected = { r, c };
  legalMovesForSelected = allLegal.filter(m => m.fromR === r && m.fromC === c);

  const sqSize = document.getElementById("board").getBoundingClientRect().width / 8;
  const ghost = document.getElementById("dragGhost");
  ghost.innerHTML = getPieceSVG(p);
  ghost.style.width = sqSize + "px";
  ghost.style.height = sqSize + "px";
  ghost.style.left = e.clientX + "px";
  ghost.style.top = e.clientY + "px";
  ghost.style.display = "block";

  dragState = { fromR: r, fromC: c, hoverIdx: -1 };
  render();
}

window.addEventListener("pointermove", (e) => {
  if (!dragState) return;
  const ghost = document.getElementById("dragGhost");
  ghost.style.left = e.clientX + "px";
  ghost.style.top = e.clientY + "px";

  const sq = getSquareFromCoords(e.clientX, e.clientY);
  const newIdx = sq ? (playerColor === "w" ? sq.r * 8 + sq.c : (7 - sq.r) * 8 + (7 - sq.c)) : -1;
  if (newIdx !== dragState.hoverIdx) {
    if (dragState.hoverIdx >= 0) squareEls[dragState.hoverIdx].classList.remove("drag-over");
    dragState.hoverIdx = newIdx;
    if (newIdx >= 0) squareEls[newIdx].classList.add("drag-over");
  }
});

window.addEventListener("pointerup", (e) => {
  if (!dragState) return;
  document.getElementById("dragGhost").style.display = "none";
  if (dragState.hoverIdx >= 0) squareEls[dragState.hoverIdx].classList.remove("drag-over");

  const dropSq = getSquareFromCoords(e.clientX, e.clientY);
  const { fromR, fromC } = dragState;
  dragState = null;

  if (dropSq && (dropSq.r !== fromR || dropSq.c !== fromC)) {
    const chosenMove = legalMovesForSelected.find(m => m.toR === dropSq.r && m.toC === dropSq.c);
    if (chosenMove) {
      executePlayerMove(chosenMove);
      return;
    }
  }
  render();
});

function handleSquareClick(r, c) {
  if (gameOver || turn !== playerColor || dragState || pendingPromoMove) return;
  const allLegal = getLegalMoves(playerColor);
  if (allLegal.length === 0) return;

  const chosenMove = legalMovesForSelected.find(m => m.toR === r && m.toC === c);
  if (chosenMove) {
    executePlayerMove(chosenMove);
    return;
  }

  const p = board[r][c];
  if (p && colorOf(p) === playerColor) {
    selected = { r, c };
    legalMovesForSelected = allLegal.filter(m => m.fromR === r && m.fromC === c);
  } else {
    selected = null;
    legalMovesForSelected = [];
  }
  render();
}

function render(agreedDraw = false) {
  const inCheck = isKingInCheck(turn);
  const kingChar = turn === "w" ? "K" : "k";
  const files = ["a","b","c","d","e","f","g","h"];

  for (let i = 0; i < 64; i++) {
    const vr = Math.floor(i / 8);
    const vc = i % 8;
    const r = playerColor === "w" ? vr : 7 - vr;
    const c = playerColor === "w" ? vc : 7 - vc;
    const sq = squareEls[i];

    let cls = "square " + ((r + c) % 2 === 0 ? "light" : "dark");
    if (selected && selected.r === r && selected.c === c) cls += " selected";
    if (lastMove && ((lastMove.fromR === r && lastMove.fromC === c) || (lastMove.toR === r && lastMove.toC === c))) {
      cls += " last-move";
    }
    if (inCheck && board[r][c] === kingChar) cls += " in-check";

    const moveHint = legalMovesForSelected.find(m => m.toR === r && m.toC === c);
    if (moveHint) cls += (board[r][c] || moveHint.ep) ? " capture-hint" : " hint";

    sq.className = cls;
    sq.onclick = () => handleSquareClick(r, c);

    let html = "";
    if (vc === 0) html += `<span class="coord-rank">${8 - r}</span>`;
    if (vr === 7) html += `<span class="coord-file">${files[c]}</span>`;

    if (lastBadge && lastBadge.r === r && lastBadge.c === c) {
      html += `<span class="move-badge ${lastBadge.cls}" title="${lastBadge.label}">${lastBadge.symbol}</span>`;
    }

    const p = board[r][c];
    if (p) {
      const originCls = (dragState && dragState.fromR === r && dragState.fromC === c) ? " dragging-origin" : "";
      html += `<div class="piece-wrap${originCls}">${getPieceSVG(p)}</div>`;
    }
    sq.innerHTML = html;

    if (p && colorOf(p) === playerColor) {
      const wrap = sq.querySelector(".piece-wrap");
      if (wrap) wrap.onpointerdown = (e) => startDrag(e, r, c);
    }
  }

  const legal = getLegalMoves(turn);
  const statusEl = document.getElementById("status");
  if (agreedDraw) {
    statusEl.textContent = "Game Over — Draw by Agreement!";
  } else if (gameOver) {
    statusEl.textContent = "Game Over — Draw by Repetition!";
  } else if (legal.length === 0) {
    gameOver = true;
    document.getElementById("drawBtn").disabled = true;
    playMoveSound("gameover");
    if (inCheck) {
      const winnerIsPlayer = turn !== playerColor;
      statusEl.textContent = winnerIsPlayer ? "Checkmate! You win!" : "Checkmate! AI wins.";
      setBotMsg(winnerIsPlayer ? "Well played! You checkmated me." : "Checkmate! Good game.");
    } else {
      statusEl.textContent = "Stalemate — Draw!";
      setBotMsg("Stalemate! Neither of us wins.");
    }
  } else {
    const isYourTurn = turn === playerColor;
    const sideName = turn === "w" ? "White" : "Black";
    const who = isYourTurn ? `Your turn (${sideName})` : `AI's turn (${sideName})`;
    statusEl.textContent = inCheck ? `${who} — Check!` : who;
  }
}

function changeSide() {
  playerColor = document.getElementById("sideSelect").value;
  resetGame();
}

function resetGame() {
  initState();
  if (playerColor === "b") {
    setBotMsg("You chose Black—I'll make the opening move!");
    render();
    document.getElementById("status").textContent = "AI is thinking...";
    setTimeout(aiTurn, 120);
  } else {
    setBotMsg("Good luck! Drag or click a piece to move.");
    render();
  }
}

function undoMove() {
  if (turn === playerColor && history.length > 0 && !pendingPromoMove) {
    restoreState(history.pop());
    gameOver = false;
    document.getElementById("drawBtn").disabled = false;
    selected = null;
    legalMovesForSelected = [];
    setBotMsg("Move taken back. Try another line!");
    render();
  }
}

buildBoardDOM();
initState();
render();
