'use strict';
// Lazy view adapter. All listeners and animation work belong to one mounted panel.
globalThis.createQP2Lab = ({
  t,
  floors,
  hyperEntryRank,
  levelColor,
  modIcon,
  modLabel,
  modName,
  boosterArt,
  boostFillPolygon,
  createTowerView,
  createWindupView,
  syncMusic,
  setReversedTheme,
  chargeDelay,
}) => {
  const R = QP2Rules(floors, hyperEntryRank),
    C = QPControls;
  const session = new QP2Session.Session(R);
  const codes = ['ex', 'nh', 'ms', 'gv', 'vl', 'dh', 'in', 'as', '2p'];
  const iconOrder = ['ex', '2p', 'dh', 'vl', 'gv', 'nh', 'ms', 'in', 'as'];
  const iconPriority = key => iconOrder.indexOf(key.replace(/^r/, ''));
  const colors = {
    I: '#59dcea',
    5: '#40edcf',
    J: '#688cff',
    L: '#ff993c',
    O: '#ffda46',
    S: '#7fd055',
    T: '#c68aff',
    Z: '#f85b6c',
    G: '#9296a8',
    '#': '#564b58',
  };
  const names = {
    new: '新实验|New run',
    reset: '结束游戏|End game',
    restart: '重开|Restart',
    play: '开始|Start',
    run: '运行中|Running',
    pause: '暂停|Pause',
    paused: '已暂停|Paused',
    ready: '未开局|Ready',
    resume: '继续|Resume',
    dead: '已死亡|Top out',
    tick: '子帧|Tick',
    step: '下一帧|Step',
    research: '研究模式|Research mode',
    researchMode: '研究模式|Research mode',
    simulation: '模拟设置|Simulation',
    battle: '模拟对战|Simulate battle',
    rpm: '平均 RPM|Base RPM',
    stability: '稳定性 (%)|Stability (%)',
    batchSize: '每组上限|Batch size',
    wave: '敌方出手|Enemy wave',
    enemyBank: '敌方蓄攻|Stored',
    enemySent: '累计发来|Sent total',
    autoKO: '模拟击杀|Simulate KOs',
    koCharge: '击杀蓄力|KO charge',
    koDelay: '击杀延迟|KO delay',
    koRisk: '蓄力减半|Charge halved',
    koDifficulty: '击杀难度 (%)|KO difficulty (%)',
    koBuffer: '待结算击杀|Queued KOs',
    koCount: '模拟击杀数|Simulated KOs',
    quick: '快捷事件|Quick events',
    board: '场地|Board',
    system: '规则|Rules',
    input: '按键|Key',
    left: '左移|Left',
    right: '右移|Right',
    soft: '软降|Soft drop',
    hard: '硬降|Hard drop',
    cw: '顺时针|Clockwise',
    ccw: '逆时针|Counterclockwise',
    half: '180°|180°',
    hold: '暂存|Hold',
    single: '消一|Single',
    double: '消二|Double',
    triple: '消三|Triple',
    quad: '消四|Quad',
    tsd: 'TSD|TSD',
    mini: 'Mini|Mini',
    pc: '全消|PC',
    zero: 'Spin 0|Spin 0',
    spin: '旋转|Spin',
    kill: '击杀|KO',
    ally: '队友|Ally',
    down: '队友失能|Disable ally',
    revive: '复活队友|Revive ally',
    difficulty: '复活难度|Revive tier',
    noRevive: '禁用复活|No revives',
    backfire: '反击|Backfire',
    config: '设置|Settings',
    save: '保存|Save',
    load: '读档|Load',
    replay: '回放|Replay',
    cancelBtn: '取消|Cancel',
    seed: '种子|Seed',
    mods: '模组|Mods',
    edit: '编辑状态|Edit state',
    paint: '编辑场地|Paint',
    current: '当前块|Piece',
    height: '高度|Altitude',
    rank: '浮点等级|Rank',
    xp: '原始经验|Raw XP',
    drain: '经验流失|XP drain',
    bonus: '待释放高度|Buffered',
    fatigue: '疲劳|Fatigue',
    promote: '升级|Promoted',
    demote: '降级|Demoted',
    booster: '推进器|Booster',
    grace: '受击保护|Grace',
    weight: '受击权重|Weight',
    interval: '衰减倒计时|Decay in',
    hit: '受击|Hit',
    receive: '受击倍率|Incoming',
    red: '红条|Pending',
    windup: '多段攻击|Windup',
    streak: '连续抵消|Cancel streak',
    penalty: '抵消惩罚|Penalty',
    wait: '等待时间|Wait',
    lines: '消行|Lines',
    base: '基础|Base',
    raw: '攻击|Attack',
    cancel: '抵消|Cancel',
    send: '发送|Send',
    out: '对外|Out',
    b2b: 'B2B|B2B',
    combo: 'Combo|Combo',
    surge: 'Surge|Surge',
    mess: '混乱度|Messiness',
    favor: '易挖度|Favor',
    center: '垃圾集中|Center',
    lock: '锁定剩余|Lock left',
    dig: '挖掘|Dig',
    rise: '上涨|Rise',
    stale: '超时|Stale',
    column: '换列|Column',
    stack: '重复堆叠|Stack',
    scatter: '全散|Scatter',
    permanent: '实心行|Solid rows',
    rng: '随机状态|RNG',
    next: '后续序列|Next',
    piece: '当前块|Piece',
    das: '移动延迟|DAS',
    arr: '移动间隔|ARR',
    conflict: '方向冲突|Conflict',
    neutral: '抵消|Neutral',
    last: '后按优先|Last pressed',
    lockedUntil: '保护截止帧|Protected until',
    limit: '日志上限|Log limit',
    precision: '小数位|Decimals',
    ghost: '彩色影子|Colored ghost',
    addB2b: '长按增加 B2B|Hold to increase B2B',
    release: '释放|Release',
    on: '开|On',
    off: '关|Off',
    start: '局内时间|Run time',
    frame: '帧|Frame',
  };
  const L = (k) => (names[k] ? t(...names[k].split('|').reverse()) : k);
  const escape = (v) =>
    String(v)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const keycap = (k) =>
    ({ ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Space: 'Space', Period: '.' })[k] ||
    k.replace(/^Key/, '');
  const fmt = (v, d = session.preferences.precision) => {
    if (typeof v === 'boolean') return L(v ? 'on' : 'off');
    if (typeof v !== 'number') return typeof v === 'object' ? JSON.stringify(v) : String(v);
    if (!Number.isFinite(v)) return String(v);
    return Math.abs(v) >= 1e7 ? v.toExponential(3) : String(Number(v.toFixed(d)));
  };
  const time = (s, precise = true) =>
    [Math.floor(s.frame / 3600), Math.floor(s.frame / 60) % 60]
      .map((v) => String(v).padStart(2, '0'))
      .join(':') +
    (precise ? '.' + String(Math.floor((s.tick % 600) / 6)).padStart(2, '0') : '');
  const modList = (s) => s.mods.map(modLabel).join(' + ') || t('Standard', '标准');
  const btn = (id, label, cls = '') =>
    `<button type="button" data-do="${id}" class="${cls}">${label}</button>`;
  const out = (k) => `<b data-value="${k}">—</b>`;
  const meter = (k, label = L(k)) => `<div><span>${label}</span>${out(k)}</div>`;
  const number = (id, value, min, max, step = 1) =>
    `<input type="number" name="${id}" value="${value}" min="${min}" max="${max}" step="${step}" required>`;
  const toggle = (key, hint) =>
    `<button type="button" data-do="${key}" role="switch" aria-checked="false" aria-describedby="lab-${hint}">${L(key)}<i aria-hidden="true"></i></button>`;
  const simInput = (key) => `<label>${L(key)}${number(key, session.s.sim[key], ...R.simLimits[key])}</label>`;
  const rngName = (key) => L({ bag: 'next', hole: 'board', round: 'raw' }[key] || key);
  const steps = [0.1, 0.25, 0.5, 1, 2, 4, 8, 16];
  let panel,
    abort,
    drawTower,
    raf,
    dialog,
    charging,
    modPress = null,
    painting = false,
    brush = 'G',
    musicKey = '';
  const cursor = { x: 4, y: 0 };
  const logFilters = { controls: false, clears: true, booster: true, other: true };
  const clearEvents = new Set([...Object.keys(R.eventNames), 'spin', 'zero', 'lines', 'addB2b']);
  const boosterEvents = new Set(['booster', 'promote', 'demote']);
  function logCategory({ source, name }) {
    if (source === 'input' || name === 'lock') return 'controls';
    if (clearEvents.has(name)) return 'clears';
    if (boosterEvents.has(name)) return 'booster';
    return 'other';
  }
  let boardKey, controlsKey, visibleLogs, logs,
    displayCount = 20,
    reading,
    paintPointer,
    breakFrame = 0,
    batching = false;
  const $ = (q) => panel.querySelector(q);
  const el = (id) => $('#lab-' + id);
  const control = (id) => $('[data-do="' + id + '"]');
  const listen = (node, event, handler) => node.addEventListener(event, handler, { signal: abort.signal });
  const set = (node, str) => {
    if (node.textContent !== String(str)) node.textContent = str;
  };
  const hide = (node, hidden) => {
    if (node.hidden !== hidden) node.hidden = hidden;
  };
  const warn = (text) => {
    el('notice').textContent = text;
  };
  const confirmChange = () =>
    !session.dirty || confirm(t('Replace the unsaved experiment?', '替换尚未保存的实验？'));
  const reverseHoldMs = 600;
  function markup() {
    return `<p id="lab-notice" role="status"></p>
    <div class="lab-layout">
      <div class="lab-readings">
        <div class="lab-box lab-stats">
          <strong class="lab-state-title">${t('States', '状态参数')}</strong>
          <div class="lab-row lab-rank"><strong>${L('booster')}</strong> <span>${out('level')} ${out('mult')}</span> ${out('xp')}</div>
          <div class="lab-pairs">${meter('climb', t('Climb', '自动爬升'))}${meter('bonus')}
            ${meter('drain')}${meter('shield', t('XP lock', '经验保护'))}
            ${meter('fatigue', t('Promo fatigue', '升级疲劳'))}${meter('change', t('Rank change', '等级变化'))}</div>
          <div class="lab-row lab-section"><strong>${t('Incoming damage', '受击与保护')}</strong>${out('receive')}</div>
          <div class="lab-pairs">${meter('weight')}${meter('interval')}</div>
          <div class="lab-row"><span>${L('grace')}</span><div class="lab-meter"><i></i></div>${out('grace')}</div>
          <div class="lab-pairs lab-section">${meter('streak')}${meter('penalty')}${meter('reason', t('Last change', '最近变化'))}${meter('wait')}
            ${meter('mess', 'X / Y')}${meter('favor')}${meter('center')}${meter('dig')}</div>
          <div class="lab-section lab-actions lab-board-actions">
            <button type="button" data-do="research" aria-pressed="false" title="${t('Show bag boundaries, extra pieces in green and the rotation center. Allow repeated Hold when available. Gravity stays active, with infinite lock delay.', '显示包分界线、额外块绿边和旋转中心。允许连续暂存（禁用暂存的 Mod 除外），保留重力，锁定延迟无限。')}">${L('research')}</button>
            ${btn('edit', L('edit'))}${btn('paint', L('paint'))}
          </div>
          <div id="lab-paint" hidden></div>
        </div>
        <div class="lab-box lab-snapshots">
          <div class="lab-row"><strong>${t('Snapshots', '实验快照')}</strong><span>${t('Cleared on refresh', '刷新页面后清空')}</span></div>
          <div class="lab-row lab-save"><input id="lab-slot" maxlength="36" aria-label="${t('Slot name', '栏位名')}" placeholder="${t('Slot name', '栏位名')}">${btn('save', L('save'))}
            <select id="lab-slots" aria-label="${t('Snapshots', '实验快照')}"></select>${btn('load', L('load'))}${btn('replay', L('replay'))}</div>
          <div id="lab-slotinfo"></div>
        </div>
      </div>
      <div class="lab-center">
        <div class="lab-box lab-stage">
          <div class="tower-view" aria-hidden="true"></div>
          <svg class="lab-pause" viewBox="0 0 500 500" aria-hidden="true">
            <circle cx="250" cy="250" r="42" fill="#080a10" fill-opacity=".4"/>
            <g fill="white" opacity=".68">
              <rect x="232" y="228" width="12" height="44" rx="3"/>
              <rect x="256" y="228" width="12" height="44" rx="3"/>
            </g>
          </svg>
          <div class="lab-row lab-floor"><div id="lab-status" role="status"></div>
            <span id="lab-blighted" role="status" hidden>BLIGHTED</span>${out('special')}
          </div>
          <div class="lab-field">
            <div class="lab-rail">
              <div id="lab-hold-area">
                <span class="lab-caption">HOLD</span>
                <div class="lab-hold-slot">
                  <canvas id="lab-hold" width="250" height="130" role="img"></canvas>
                </div>
              </div>
              <div class="lab-history-slot">
                <div class="lab-history">
                  <div>${out('lastResult')}</div>
                  <div>${out('combo')} combo</div>
                  <div>B2B x ${out('b2b')}</div>
                </div>
              </div>
              <div class="lab-surge">
                <svg viewBox="-180 -180 360 360" aria-hidden="true">
                  ${[0, 30, 60].map((angle) => `<polygon points="180,0 0,180 -180,0 0,-180" transform="rotate(${angle})"/>`).join('')}
                </svg>
                <span class="lab-sr">Surge </span>${out('surge')}
              </div>
            </div>
            <div class="lab-well">
              <div class="lab-time"><span>${L('frame')} ${out('frame')}</span>${out('clock')}</div>
              <div id="lab-danger" role="meter" aria-label="${L('red')}" aria-valuemin="0"></div>
              <div id="lab-grace" role="meter" aria-label="${L('grace')}" aria-valuemin="0" aria-valuemax="18"></div>
              <div id="lab-board" tabindex="0" role="img" aria-describedby="lab-help">
                <canvas id="lab-blocks" width="500" height="1150" aria-hidden="true"></canvas>
                <svg class="lab-game-over" viewBox="0 0 650 130" aria-hidden="true">
                  <text x="325" y="65" text-anchor="middle" dominant-baseline="central" textLength="650" lengthAdjust="spacingAndGlyphs">GAME OVER</text>
                </svg>
                <svg id="lab-floor" viewBox="0 0 500 360" lang="en" aria-hidden="true">
                  <text x="250" y="192" text-anchor="middle">FLOOR <tspan id="lab-floor-number" dy="36" font-size="150"></tspan></text>
                  <text id="lab-floor-name" x="250" y="327" text-anchor="middle"></text>
                </svg>
                <div id="lab-all-clear" lang="en" aria-hidden="true">ALL<br>CLEAR</div>
                <canvas id="lab-windup" width="256" height="256" aria-hidden="true" hidden></canvas>
                <span id="lab-holes" aria-hidden="true" hidden><i></i><i></i></span>
              </div>
              <span id="lab-help" class="lab-sr"></span>
            </div>
            <div class="lab-mods" role="group" aria-label="${L('mods')}">
              <div id="lab-modgrid" style="--hold-time:${reverseHoldMs}ms"></div>
            </div>
            <div class="lab-rail">
              <span class="lab-caption">NEXT</span>
              <canvas id="lab-next" width="250" height="620" role="img"></canvas>
              <div id="lab-active-mods" role="img" hidden></div>
            </div>
          </div>
          <div class="lab-alt">
            ${boosterArt()}
          </div>
        </div>
      </div>
      <div class="lab-events">
        <div class="lab-box lab-tools">
          <div>${btn('new', '＋ ' + L('new'))}${btn('reset', L('reset'))}${btn('settings', '⚙ ' + L('config'))}</div>
          <div>${btn('play', '▶ ' + L('play'), 'primary')}
            <select id="lab-speed" aria-label="${t('Playback speed', '播放速度')}">${steps.map((v) => `<option value="${v}" ${session.speed === v ? 'selected' : ''}>${v}×</option>`).join('')}</select>
          </div>
          <div>${btn('tick', '+0.1f')}${btn('step', '+1f')}${btn('second', '+1s')}</div>
        </div>
        <div class="lab-box lab-quick">
          <div class="lab-row"><strong>${L('quick')}</strong>${out('pending')}</div>
          <div class="lab-grid">${Object.keys(R.eventNames)
            .map((k) => btn(k, L(k)))
            .join('')}</div>
          <div class="lab-row lab-actions">${btn('kill', L('kill'))}${btn('ally', L('down'))}${btn('addB2b', L('addB2b'))}</div>
          <p id="lab-duo"></p>
          <div class="lab-row lab-hit">
            <label><span class="lab-sr">${t('Attack', '攻击量')}</span>${number('damage', 11, 1, 100000)}</label>
            ${btn('hit', t('Receive attack', '接收攻击'), 'danger')}
          </div>
        </div>
        <div class="lab-box lab-sim">
          ${toggle('battle', 'battle-hint')}
          <div class="lab-options">${['rpm', 'stability', 'batchSize'].map(simInput).join('')}</div>
          <div class="lab-pairs lab-live">
            ${meter('rate', t('Live RPM', '实际 RPM'))}${meter('waveIn', t('Next wave', '下次出手'))}
            ${meter('enemyBank')}${meter('enemySent')}
          </div>
          <div class="lab-section">${toggle('autoKO', 'ko-hint')}</div>
          <div class="lab-row lab-risk">${simInput('koDifficulty')}<span>${t('Chance to halve charge each second', '每秒蓄力减半概率')}</span></div>
          <div class="lab-row lab-charge"><span>${L('koCharge')}</span><div class="lab-meter"><i></i></div>${out('koCharge')}</div>
          <div class="lab-pairs">${meter('koBuffer')}${meter('koCount')}</div>
        </div>
      </div>
    </div>
    <details class="lab-box lab-bottom">
      <summary>${t('State & frame inspection', '内部变量与逐帧检查')}</summary>
      <div id="lab-inspect"></div>
      <div class="lab-row lab-advance"><label>${t('Frames', '步进帧数')} ${number('frames', 60, 1, 36000)}</label>${btn('advance', t('Advance', '步进'))}
        <label>${t('Stop at frame (0 = off)', '断点帧（0 关闭）')} ${number('stop', breakFrame, 0, 99999999)}</label></div>
    </details>
    <details class="lab-box lab-bottom" id="lab-event-log">
      <summary>${t('Event log', '帧级事件记录')}</summary>
      ${out('range')}
      <div id="lab-log-filters" role="group" aria-label="${t('Filter events', '筛选事件')}">
        ${Object.entries({ controls: t('Piece controls', '方块控制'), clears: t('Clears', '消除相关'),
          booster: t('Booster', '推进器事件'), other: t('Other mechanics', '其他机制') })
          .map(([key, label]) => `<label><input type="checkbox" value="${key}" ${logFilters[key] ? 'checked' : ''}>${label}</label>`).join('')}
      </div>
      <div id="lab-log"></div>${btn('more', t('Show older entries', '显示更早记录'), 'plain')}
    </details>
    <p class="lab-note">${t('Local simulation. No server targeting. Consecutive hits in a frame use one attacker. PC represents a double. Select a log entry for calculations.', '本地模拟，不推测服务器目标分配。同帧连续受击按同一攻击者合并。快捷全消按消二计算。点开日志可查看结算过程。')}</p>
    <dialog id="lab-dialog" aria-labelledby="lab-title"></dialog>`;
  }
  function drawBlock(ctx, x, y, size, cell, ghost = false) {
    const color = ghost && !session.preferences.ghost ? '#aaaaaa' : colors[cell] || '#f9b35d';
    ctx.fillStyle = ghost ? color + '22' : color;
    ctx.fillRect(x + 1, y + 1, size - 2, size - 2);
    if (ghost) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 2, y + 2, size - 4, size - 4);
    } else {
      ctx.fillStyle = '#fff4';
      ctx.fillRect(x + 2, y + 1, size - 4, size * 0.1);
      ctx.fillStyle = '#0003';
      ctx.fillRect(x + 2, y + size * 0.87, size - 4, size * 0.1);
      if (typeof cell === 'number') {
        ctx.font = 'bold 27px system-ui';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#431f0a';
        ctx.fillText(cell, x + size / 2, y + size * 0.7);
      }
    }
  }
  // A regular preview canvas is five cells across, exactly half the well.
  // Cache its piece list so normal playback need not repaint unchanged previews.
  function outlineExtra(ctx, cells) {
    ctx.save();
    ctx.strokeStyle = '#56ff75';
    ctx.lineWidth = 5;
    ctx.lineCap = 'square';
    ctx.beginPath();
    for (const [x, y] of cells) {
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (cells.some(([u, v]) => u === x + dx * 50 && v === y + dy * 50)) continue;
        const a = x + 25 + dx * 22.5, b = y + 25 + dy * 22.5;
        ctx.moveTo(a - dy * 25, b - dx * 25);
        ctx.lineTo(a + dy * 25, b + dx * 25);
      }
    }
    ctx.stroke();
    ctx.restore();
  }
  function preview(canvas, list, label, bagEnds = [], extras = []) {
    const key = [list.join(''), bagEnds.join(','), extras.join(',')].join(':');
    if (canvas.dataset.pieces === key) return;
    canvas.dataset.pieces = key;
    canvas.setAttribute('aria-label', label + ' · ' + (list.filter(Boolean).join(' ') || t('Empty', '空')));
    const pitch = 130;
    const padding = 8;
    canvas.hidden = list.length === 0;
    canvas.height = pitch * list.length + 2 * padding;
    if (canvas.hidden) return;
    const ctx = canvas.getContext('2d');
    let previousBottom;
    list.forEach((type, i) => {
      if (!type) return;
      const pts = C.cells({ type, rot: 0, x: 0, y: 0 });
      const xs = pts.map(([x]) => x),
        ys = pts.map(([, y]) => y);
      const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
      const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
      const w = 50;
      const cells = pts.map(([x, y]) => {
        const px = canvas.width / 2 + (x - cx - 0.5) * w;
        const py = padding + (i + 0.5) * pitch + (cy - y - 0.5) * w;
        drawBlock(ctx, px, py, w, type);
        return [px, py];
      });
      if (extras.includes(i + 1)) outlineExtra(ctx, cells);
      // Center the separator in the visible gap, including one-row I and I5 pieces.
      if (i && bagEnds.includes(i)) {
        const top = Math.min(...cells.map(([, y]) => y));
        ctx.fillStyle = '#999';
        ctx.fillRect(10, (previousBottom + top) / 2 - 2, canvas.width - 20, 4);
      }
      previousBottom = Math.max(...cells.map(([, y]) => y)) + w;
    });
    if (bagEnds.includes(list.length)) {
      ctx.fillStyle = '#999';
      ctx.fillRect(10, canvas.height - 4, canvas.width - 20, 4);
    }
  }
  function lastResult(result) {
    if (!result) return '';
    const { lines, type, kind, b2b } = result;
    const prefix = b2b && (kind || lines >= 4) ? 'B2B ' : '';
    if (!kind) return prefix + (['', 'Single', 'Double', 'Triple', 'Quad'][lines] || lines + ' lines');
    const mini = kind === 'mini';
    if (!lines) return prefix + type + (mini ? '-spin Mini' : '-spin');
    if (lines <= 3 && (b2b || lines > 1)) {
      return prefix + (mini ? 'M' : '') + type + 'S' + 'SDT'[lines - 1];
    }
    return prefix + type + (mini ? '-spin Mini ' : '-spin ') + lines;
  }
  function fadeBanner(node, visible, age) {
    const alpha = visible && age < 120 ? Math.min(1, (120 - age) / 60) : 0;
    if (node.style.opacity !== String(alpha)) node.style.opacity = alpha;
  }
  function drawHistory(s) {
    const result = s.lastResult;
    hide(reading.lastResult.parentElement, !result);
    const spinType = result?.kind ? result.type : '';
    if (reading.lastResult.dataset.spin !== spinType) {
      reading.lastResult.dataset.spin = spinType;
      reading.lastResult.style.color = colors[spinType] || '';
    }
    for (const k of ['combo', 'b2b', 'surge']) hide(reading[k].parentElement, s[k] <= 0);
    if (s.surge <= 0) return;
    const badge = reading.surge.parentElement;
    const n = s.surge;
    // The rail is five cells wide. Grow from 1.2 to 4 cells over Surge 1–26.
    const diameter = 24 + 56 * Math.min(1, (n - 1) / 25);
    badge.style.setProperty('--surge-size', diameter + '%');
    // A monospace digit is about 0.6em wide. Fit the whole number, not each digit.
    const fontScale = n < 10 ? 0.6 : 1;
    badge.style.setProperty('--surge-font', diameter * fontScale / String(n).length + 'cqw');
    const reversed = s.mods.includes('ras');
    // Full-saturation HSV at value 1 is HSL at lightness 0.5.
    const hue = reversed
      ? 0.76 + (0.926 - 0.76) * Math.max(0, Math.min(1, (n - 4) / 22))
      : 26 / (n + 22) + 1.3;
    const lightness = reversed ? 0.5 : Math.min(1, (n + 260) / 680);
    const alpha = reversed ? 0.16 : n < 8 ? 0.26 : 1;
    badge.style.setProperty('--surge-color', `hsl(${hue}turn 100% ${lightness * 100}%)`);
    badge.style.setProperty('--surge-alpha', alpha * 0.62);
    badge.dataset.fill = n >= 8 ? 'solid' : 'light';
    badge.style.setProperty('--surge-angle', (s.tick / 600) * 2.6 + 'rad');
  }
  function drawMeters(s) {
    const bar = el('danger');
    const red = R.red(s);
    const packets = R.redPackets(s);
    const signature = [s.rows, ...packets.map(p => p.amount + ':' + p.phase)].join(',');
    if (bar.dataset.groups !== signature) {
      bar.dataset.groups = signature;
      let left = s.rows;
      const parts = [];
      for (const { amount: n, phase } of packets) {
        const rows = Math.min(left, n);
        parts.push(`<i class="${phase}" style="height:${(100 * rows) / s.rows}%"><span>${n >= 3 ? n : ''}</span></i>`);
        left -= rows;
        if (!left) break;
      }
      bar.innerHTML = parts.join('');
      bar.style.height = s.rows * 5 + '%';
      bar.setAttribute('aria-valuemax', s.rows);
      bar.setAttribute('aria-valuenow', Math.min(red, s.rows));
      const desc =
        t(red + ' pending lines', '待上涨 ' + red + ' 行') +
        (packets.length > 1 ? ' · ' + packets.map(p => p.amount).join(' + ') : '');
      bar.setAttribute('aria-valuetext', desc);
      bar.title = desc;
    }
    const grace = el('grace');
    if (grace.style.height === bar.style.height && grace.getAttribute('aria-valuetext') === String(s.grace)) return;
    const value = Math.max(0, Math.min(18, s.grace));
    grace.style.height = bar.style.height;
    grace.style.setProperty('--fill', (100 * value) / 18 + '%');
    grace.setAttribute('aria-valuenow', value);
    grace.setAttribute('aria-valuetext', s.grace);
    grace.title = L('grace') + ' · ' + s.grace;
  }
  let windupView;
  function drawWindupCue(s) {
    const cue = s.windupCues[0];
    if (!cue && !windupView.visible) return;
    const elapsed = cue ? (s.frame - cue.start) / 60 : -1;
    const visible = elapsed >= 0 && elapsed < windupView.windupDuration(cue.segments);
    if (visible !== windupView.visible) {
      windupView.visible = visible;
      el('windup').hidden = !visible;
    }
    if (visible && (windupView.cue !== cue || windupView.frame !== s.frame)) {
      windupView.drawWindup(cue.segments, elapsed);
      windupView.cue = cue;
      windupView.frame = s.frame;
    }
  }
  function drawBoard(s, next, alpha) {
    const field = el('board'),
      canvas = el('blocks'),
      ctx = canvas.getContext('2d');
    // Clip above the fixed spawn area without truncating the simulation board.
    const p = s.piece;
    // IN/rIN fade with time. Painting also updates the cursor independently of the board.
    const animated = painting || R.mod(s, 'in');
    const key = animated ? null : [alpha, s.rows, p?.type, p?.x, p?.y, p?.rot, p?.extra, s.researchMode,
      session.preferences.ghost, s.mods.includes('rnh'), next[0], R.red(s),
      s.board.map(row => row.join(',')).join(';')].join('|');
    if (key !== null && key === boardKey) return;
    boardKey = key;
    const active = p ? C.cells(p) : [];
    const stack = s.board.findLastIndex((row) => row.some(Boolean)) + 1;
    const offset = 3 * 50;
    if (canvas.height !== s.rows * 50 + offset) canvas.height = s.rows * 50 + offset;
    field.style.aspectRatio = '10 / ' + s.rows;
    field.parentElement.style.setProperty('--board-height', s.rows * 5 + '%');
    ctx.setTransform(1, 0, 0, 1, 0, offset);
    ctx.clearRect(0, -offset, 500, canvas.height);
    ctx.fillStyle = '#fff1';
    for (let x = 1; x < 10; x++) ctx.fillRect(x * 50, 0, 1, s.rows * 50);
    for (let y = 1; y < s.rows; y++) ctx.fillRect(0, y * 50, 500, 1);
    let depth = 0;
    for (let y = stack - 1; y >= 0; y--) {
      const r = s.board[y];
      if (r.includes('G')) depth++;
      r.forEach((c, x) => {
        if (!c) return;
        const alpha = painting ? 1 : R.cellAlpha(s, x, y, depth);
        if (!alpha) return;
        ctx.globalAlpha = alpha;
        drawBlock(ctx, x * 50, (s.rows - y - 1) * 50, 50, c);
      });
    }
    ctx.globalAlpha = 1;
    if (s.piece) {
      const piece = (cells, ghost) =>
        cells.forEach(([x, y]) => drawBlock(ctx, x * 50, (s.rows - y - 1) * 50, 50, s.piece.type, ghost));
      if (!s.mods.includes('rnh')) piece(C.cells(C.landing(s)), true);
      ctx.globalAlpha = alpha;
      piece(active, false);
      ctx.globalAlpha = 1;
      if (s.researchMode) {
        if (s.piece.extra || s.piece.type === '5')
          outlineExtra(ctx, active.map(([x, y]) => [x * 50, (s.rows - y - 1) * 50]));
        const [cx, cy] = C.pivot(s.piece);
        ctx.fillStyle = '#fff';
        ctx.fillRect(cx * 50 - 7.5, (s.rows - cy) * 50 - 7.5, 15, 15);
      }
    }
    if (next.length && R.inDanger(s, stack)) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 55, 55, .72)';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (const [x, y] of C.cells(C.spawnPiece(next[0], s.rows))) {
        const cx = x * 50 + 25, cy = (s.rows - y) * 50 - 25;
        for (const d of [-13, 13]) {
          ctx.moveTo(cx - 13, cy - d);
          ctx.lineTo(cx + 13, cy + d);
        }
      }
      ctx.stroke();
      ctx.restore();
    }
    const piece = s.piece;
    if (painting) {
      const { x, y } = cursor;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 4;
      ctx.strokeRect(x * 50 + 3, (s.rows - y - 1) * 50 + 3, 44, 44);
      const content = s.board[y][x] || t('Empty', '空');
      set(
        el('cursor'),
        t(`Column ${x + 1}, row ${y + 1}`, `第 ${x + 1} 列，第 ${y + 1} 行`) + ' · ' + content
      );
      field.setAttribute('aria-label', L('paint'));
    } else {
      const position = piece ? `${piece.type} · x${piece.x} y${piece.y} R${piece.rot}` : '—';
      field.setAttribute(
        'aria-label',
        L('board') + ' · 10 × ' + s.rows + ' · ' + L('current') + ' ' + position
      );
    }
  }

  function draw(s, params = R.parameters(s)) {
    const next = C.previewNext(s, 5);
    const fading = (session.running || batching) && !s.researchMode && params.lock > 0;
    drawBoard(s, next, fading ? 1 - Math.min(1, s.lock / params.lock) / 2 : 1);
    el('board').classList.toggle('blighted', s.blighted);
    hide(el('blighted'), !s.blighted);
    const holes = el('holes');
    hide(holes, !s.ahead.length);
    s.ahead.forEach((col, i) => { holes.children[i].style.left = (col + 0.5) * 10 + '%'; });
    const noHold = R.mod(s, 'nh');
    hide(el('hold-area'), noHold);
    if (!noHold) {
      const holdExtra = s.researchMode && (s.holdExtra || s.hold === '5');
      preview(el('hold'), [s.hold], L('hold'), [], holdExtra ? [1] : []);
      el('hold').classList.toggle('used', s.held && !s.researchMode);
    }
    const ends = s.researchMode && !s.mods.includes('rnh') ? s.bagEnds : [];
    const extras = s.researchMode ? next.flatMap((type, i) =>
      type === '5' || s.extraNext.includes(i + 1) ? [i + 1] : []) : [];
    preview(el('next'), next, L('next'), ends, extras);
    drawHistory(s);
    drawMeters(s);
  }

  function renderMods() {
    const s = session.s;
    cancelModPress();
    el('modgrid').innerHTML = codes
      .map((code) => {
        const key = s.mods.includes('r' + code) ? 'r' + code : code,
          name = modName(key);
        return `<button type="button" data-mod="${key}" aria-pressed="${s.mods.includes(key)}" aria-label="${modLabel(key)} · ${escape(name)}">${modIcon(key)}${modLabel(key)}</button>`;
      })
      .join('');
    const icons = el('active-mods');
    const ordered = [...s.mods].sort((a, b) => iconPriority(a) - iconPriority(b));
    icons.innerHTML = ordered.map(modIcon).join('');
    icons.style.setProperty('--columns', Math.ceil(ordered.length / 2) + 1);
    Array.from(icons.children).forEach((icon, i) => {
      const x = Math.floor(i / 2);
      const y = (i % 2) * 2 + x % 2;
      icon.style.gridArea = `${y + 1} / ${x + 1} / span 2 / span 2`;
    });
    icons.setAttribute('aria-label', ordered.map(modLabel).join(' · '));
    icons.title = ordered.map(modName).join(' · ');
    updateModLock();
  }
  function updateModLock() {
    const locked = !session.canChangeMods;
    if (locked) cancelModPress();
    for (const b of panel.querySelectorAll('.lab-mods button')) b.disabled = locked;
  }
  function renderKeyHelp() {
    const bindings = session.preferences.bindings;
    set(
      el('help'),
      Object.entries(bindings)
        .map(([k, v]) => L(k) + ' ' + keycap(v))
        .join(' · ')
    );
  }
  function renderSlots(selected) {
    el('slots').innerHTML = [...session.slots.keys()]
      .map((name) => `<option>${escape(name)}</option>`)
      .join('');
    if (selected) el('slots').value = selected;
    slotInfo();
  }
  function slotInfo() {
    const name = el('slots').value,
      state = session.slots.get(name)?.state;
    control('load').disabled = !state;
    control('replay').disabled = !session.canReplay(name);
    set(
      el('slotinfo'),
      state
        ? `${L('frame')} ${state.frame}.${state.tick % 10}　${time(state)}　${fmt(state.height)} m　Lv.${fmt(state.rank)}　${modList(state)}`
        : t(
            'Save a starting point, then replay the inputs since that snapshot.',
            '先保存起点，再回放从该快照开始的操作。'
          )
    );
  }
  function renderLog(s) {
    set(reading.range, `${L('frame')} ${s.log[0]?.frame ?? 0}–${s.frame} · ${s.log.length}/${s.limit}`);
    if (logs === s.log.at(-1)) return;
    logs = s.log.at(-1);
    const box = el('log');
    const filtered = s.log.filter(event => logFilters[logCategory(event)]);
    hide(control('more'), filtered.length <= displayCount);
    const visible = filtered.slice(-displayCount);
    if (visibleLogs?.length === visible.length && visible.every((event, i) => event === visibleLogs[i])) return;
    visibleLogs = visible;
    const opened = new Set([...box.querySelectorAll('details[open]')].map(d => d.dataset.id));
    const rows = visible.slice().reverse()
      .map((event) => {
        const { tick, frame, order, source, steps, name } = event;
        const id = frame + '-' + order;
        const detail = steps
          .map(
            ([k, a, expr, b]) =>
              `<div><span>${L(k)}</span><code>${escape(fmt(a))}　${escape(L(expr))}　→　${escape(fmt(b))}</code></div>`
          )
          .join('');
        return `<details data-id="${id}" ${opened.has(id) ? 'open' : ''}><summary><code>${frame}.${tick % 10}　#${order}</code><span>${L(source)}</span><b>${L(name)}</b></summary>
        <div class="lab-trace"><div>${L('tick')} ${tick}</div>${detail}</div></details>`;
      });
    box.innerHTML = rows.join('') || `<p>${t('No matching events.', '暂无符合筛选条件的事件。')}</p>`;
  }
  function inspect(s, p) {
    const last = s.lastFrame,
      q = s.rng;
    const fields = [
      [L('seed'), s.seed],
      [L('permanent'), s.permanent],
      [t('AS penalty rows', 'AS 惩罚行'), s.asSolid],
      [t('Gravity', '重力'), p.g.toFixed(2) + ' G'],
      ...(!session.running && !batching ? [[L('lock'), !s.piece ? '—' : s.researchMode ? '∞' : Math.max(0, p.lock - s.lock) + 'f']] : []),
      [L('rank'), fmt(s.rank, 6)],
      [
        'XP',
        last ? `${fmt(last.xp)} − ${fmt(last.loss)} → ${fmt(last.afterDrain)} → ${fmt(s.xp)}` : fmt(s.xp),
      ],
      [L('height'), fmt(s.height, 6) + ' m'],
      [L('release'), fmt(last?.release ?? 0) + ' m'],
      [L('current'), s.piece ? `${s.piece.type} · x${s.piece.x} y${s.piece.y} R${s.piece.rot}` : '—'],
      [L('next'), s.next.join(' ')],
      ...Object.entries(q).map(([key, value]) => ['RNG · ' + rngName(key), value]),
      [L('koBuffer'), s.koBuffer.map((due) => due - s.frame + 'f').join(' · ') || '—'],
      [
        'DAS / ARR / ' + L('soft'),
        [s.config.das, s.config.arr, s.config.soft].map((n) => n / 10 + 'f').join(' / '),
      ],
      [L('wait'), p.wait + 'f'],
      [L('tick'), s.tick],
      ['X / Y', fmt(p.inner * 100) + '% / ' + fmt(p.outer * 100) + '%'],
      [
        L('rise'),
        s.rising.map((_, i) => Math.max(0, s.riseAt + i * s.entryDelay - s.frame) + 'f').join(' · ') || '—',
      ],
      [t('Penalty cap', '惩罚上限'), p.cap === Infinity ? '∞' : p.cap],
      [
        t('Columns · I / SZ / JL', '列记录 · I / SZ / JL'),
        Object.values(s.columns)
          .map((a) => a.map((x) => x + 1).join(',') || '—')
          .join(' / '),
      ],
      [L('fatigue'), s.effects.map(([k, v]) => L(k) + ' ' + v).join(' · ') || '—'],
      [t('Rank history', '跳级记录'), s.jumps.map((x) => fmt(x)).join(' → ') || '—'],
      [t('Hyperspeed eligible', '速通资格'), L(s.speedrun ? 'on' : 'off')],
      [
        t('Pending inputs', '待结算输入'),
        [...s.pending, ...s.edges].map((e) => L(e.key || e.action)).join(' · ') || '—',
      ],
    ];
    if (s.ahead.length) fields.push([t('Holes', '洞位'), s.ahead.map((n) => n + 1).join(' → ')]);
    if (s.mods.includes('rdh')) fields.push(['BLIGHTED', L(s.blighted ? 'on' : 'off')]);
    if (R.mod(s, '2p'))
      fields.push(
        [t('Ally send', '队友对外'), s.allyOut],
        [L('bonus'), s.contribution.map((n) => fmt(n)).join(' / ')]
      );
    const box = el('inspect');
    if (s.wow) fields.push(['', t('…Wow!', '……哇！')]);
    // Keep rows mounted: replacing the whole inspector also destroys text selections.
    if (box.childElementCount !== fields.length || box.lastElementChild?.matches('.lab-error') !== s.wow) {
      box.innerHTML = fields.map(([label]) => label ? '<div><span></span><b></b></div>' : '<b class="lab-error"></b>').join('');
    }
    fields.forEach(([label, value], i) => {
      const row = box.children[i];
      if (label) set(row.firstElementChild, label);
      set(label ? row.lastElementChild : row, value);
    });
  }
  function musicState() {
    if (!panel) return null;
    const s = session.s;
    const active = session.active && !s.dead;
    return {
      floor: active ? R.floor(s) : 0,
      hyper: active && s.hyper,
      expert: s.mods.some((m) => m === 'ex' || m.startsWith('r')),
    };
  }
  function render() {
    if (!panel) return;
    const { s, running, active, replay } = session,
      p = R.parameters(s),
      f = R.floor(s),
      l = Math.floor(s.rank);
    const floor = floors[f - 1],
      ally = R.mod(s, '2p');
    const state = s.dead
      ? 'dead'
      : replay && running
        ? 'replay'
        : running || batching
          ? 'run'
          : active
            ? 'paused'
            : 'ready';
    const blocked = !!(s.dead || replay || batching);
    const modsLocked = !session.canChangeMods;
    const key = [state, blocked, modsLocked, painting, s.mods.join(','), s.researchMode,
      s.sim.battle, s.sim.autoKO, s.allyDown, running, batching, active].join('|');
    if (key !== controlsKey) {
      controlsKey = key;
      setReversedTheme(s.mods.some(m => m.startsWith('r')));
      set(el('status'), L(state));
      panel.dataset.state = state;
      const play = s.dead ? 'restart' : running || batching ? 'pause' : active ? 'resume' : 'play';
      set(control('play'), (running || batching ? 'Ⅱ ' : '▶ ') + L(play));
      for (const k of ['tick', 'step', 'second', 'advance']) control(k).disabled = running || batching || s.dead;
      for (const b of panel.querySelectorAll('.lab-quick button')) b.disabled = blocked;
      $('.lab-mods').hidden = modsLocked || painting;
      el('active-mods').hidden = !modsLocked || !s.mods.length;
      updateModLock();
      for (const k of ['research', 'battle', 'autoKO']) {
        control(k).disabled = blocked;
        control(k).setAttribute(k === 'research' ? 'aria-pressed' : 'aria-checked', String(k === 'research' ? s.researchMode : s.sim[k]));
      }
      for (const input of panel.querySelectorAll('.lab-sim input')) input.disabled = blocked;
      control('ally').disabled = !ally || blocked;
      control('edit').disabled = control('paint').disabled = blocked;
      control('addB2b').disabled = blocked || s.mods.includes('rdh');
    }
    for (const input of panel.querySelectorAll('.lab-sim input')) {
      const value = s.sim[input.name];
      if (document.activeElement !== input && input.valueAsNumber !== value) input.value = value;
    }
    set(control('ally'), L(s.allyDown ? 'revive' : 'down'));
    set(
      el('duo'),
      ally
        ? `${L('difficulty')} ${s.difficulty + f} · ${s.noRevive ? L('noRevive') : s.allyDown ? t('Solo', '单人行动') : t('Mirroring', '同步行动')}`
        : ''
    );
    const coarseClock = running || batching;
    hide(reading.frame.parentElement, coarseClock);
    if (!coarseClock) set(reading.frame, s.frame + '.' + (s.tick % 10));
    const values = {
      clock: time(s, !coarseClock),
      level: 'Lv.' + fmt(l),
      mult: '(x' + fmt(l / 4) + ')',
      xp: s.xp.toFixed(1) + '/' + fmt(4 * l),
      climb: fmt(R.climb(s)) + ' m/s',
      bonus: fmt(s.bonus) + ' m',
      drain: fmt(R.drain(s) * 60) + '/s',
      shield: Math.max(0, s.lockedUntil - s.frame) + 'f',
      fatigue: s.fatigue,
      change: s.promoted === null ? '—' : L(s.promoted ? 'promote' : 'demote'),
      receive: '×' + fmt(p.receive),
      grace: s.grace + ' / 18',
      weight: s.weight,
      rate: fmt(R.incomingRate(s), 2),
      waveIn: s.sim.battle && s.sim.rpm && s.waveIn ? fmt(s.waveIn / 60, 2) + ' s' : '—',
      enemyBank: fmt(R.banked(s), 2),
      enemySent: s.enemySent,
      koCharge: fmt(s.koCharge, 2) + ' / ' + R.koThreshold,
      koBuffer: s.koBuffer.length,
      koCount: s.koCount,
      interval: s.grace ? Math.max(0, p.interval - s.frame + s.hitAt) + 'f' : '—',
      streak: s.streak,
      reason: L(s.reason) || '—',
      penalty: '+' + fmt(p.penalty),
      wait: p.wait + 'f',
      mess: fmt(p.inner * 100, 1) + '/' + fmt(p.outer * 100, 1) + '%',
      favor: p.favor,
      center: L(p.center ? 'on' : 'off'),
      dig: s.dig,
      lastResult: lastResult(s.lastResult),
      b2b: Math.max(0, s.b2b),
      combo: Math.max(0, s.combo),
      surge: s.surge,
      pending: `${t('Queued', '待结算')} ${s.edges.length + s.pending.length}`,
      special: s.delay
        ? 'ARE ' + s.delay + 'f'
        : s.hyper ? 'HYPER' : '',
    };
    for (const [key, v] of Object.entries(values)) {
      if (!reading[key]) continue;
      set(reading[key], v);
      reading[key].classList.toggle('lab-error', /NaN|Infinity/.test(v) || (key === 'xp' && s.xp < 0));
    }
    drawTower(s.height);
    if (panel.dataset.floor !== String(f)) {
      panel.dataset.floor = f;
      panel.style.setProperty('--floor', floor[4]);
      set(el('floor-number'), f);
      const name = el('floor-name');
      set(name, floor[1].toUpperCase());
      name.setAttribute('textLength', Math.min(464, floor[1].length * 26));
      name.setAttribute('lengthAdjust', 'spacingAndGlyphs');
    }
    // Hold for one second, then fade for one second on the simulation clock.
    const showBanner = active && !s.dead && !painting;
    fadeBanner(el('floor'), showBanner, s.frame - s.floorSince);
    fadeBanner(el('all-clear'), showBanner && s.allClearFrame !== null, s.frame - s.allClearFrame);
    const art = $('.booster-art');
    if (art.dataset.level !== String(l)) {
      art.style.setProperty('--level-color', levelColor(l));
      art.dataset.level = l;
      art.style.setProperty('--xp-color', levelColor(l + 1));
      for (const shape of art.querySelectorAll('[data-tier]'))
        shape.classList.toggle('lit', l >= +shape.dataset.tier);
    }
    art.classList.toggle('sign-mismatch', l * s.xp < 0);
    const text = $('#boost-altitude');
    set(text, s.height.toFixed(1));
    text.style.fontSize = Math.min(76, 600 / text.textContent.length) + 'px';
    const fill = $('#boost-fill polygon');
    const points = boostFillPolygon(Number.isFinite(s.rank) ? s.rank - l : 0);
    if (fill.getAttribute('points') !== points) fill.setAttribute('points', points);
    $('.lab-stats .lab-meter i').style.width = (100 * s.grace) / 18 + '%';
    $('.lab-charge .lab-meter i').style.width = (100 * s.koCharge) / R.koThreshold + '%';
    draw(s, p);
    drawWindupCue(s);
    if (el('inspect').parentElement.open) inspect(s, p);
    if (el('event-log').open) renderLog(s);
    const music = JSON.stringify(musicState());
    if (musicKey !== music) {
      musicKey = music;
      syncMusic(false);
    }
  }

  function form(title, html, onSave, footer = '') {
    pause();
    dialog.innerHTML = `<form><div class="lab-row"><h2 id="lab-title">${title}</h2>${btn('close', '×')}</div>
      ${html}<p class="lab-error" role="alert"></p>
      <div class="lab-row lab-footer">${footer}${btn('close', L('cancelBtn'))}<button class="primary">${L('save')}</button></div></form>`;
    const f = dialog.querySelector('form');
    control('close').setAttribute('aria-label', t('Close', '关闭'));
    for (const b of f.querySelectorAll('[data-do=close]')) b.onclick = () => dialog.close();
    f.onsubmit = (event) => {
      event.preventDefault();
      const error = onSave(f.elements);
      if (error) f.querySelector('[role=alert]').textContent = error;
      else {
        dialog.close();
        refresh();
      }
    };
    if (!dialog.open) dialog.showModal();
  }
  function settings(reset = false) {
    const prefs = reset ? QP2Session.defaults : session.preferences;
    const binds = { ...prefs.bindings };
    const fields = [
      ['das', 0, 50],
      ['arr', 0, 20],
      ['soft', 0, 20],
      ['precision', 1, 6],
      ['limit', 20, 1000],
    ];
    form(
      '⚙ ' + L('config'),
      `<div class="lab-form">${fields
        .map(([k, min, max], i) => {
          const scale = i < 3 ? 10 : 1;
          return `<label>${L(k)} ${scale === 10 ? '(f)' : ''}${number(k, prefs[k] / scale, min, max, 1 / scale)}
        <span>${min}–${max} · ${t('default', '默认')} ${QP2Session.defaults[k] / scale}</span></label>`;
        })
        .join('')}
      <label>${L('conflict')}<select name="conflict">${['last', 'neutral'].map((k) => `<option value="${k}" ${prefs.conflict === k ? 'selected' : ''}>${L(k)}</option>`).join('')}</select></label>
      <label>${L('ghost')}<input name="ghost" type="checkbox" ${prefs.ghost ? 'checked' : ''}></label></div>
      <p>${t('0f repeats instantly. Held 0f soft drop or rGV 20G settles the piece after each sideways step. Click a binding and press a key. Changes apply at the current tick.', '间隔为 0 时立即重复。按住 0 帧软降或启用 rGV 的 20G 时，每横移一格都会先落到底。点击键位后按下新键，保存后在当前刻生效。')}</p>
      <div class="lab-bindings">${Object.keys(binds)
        .map((k) => `<label>${L(k)}${btn('bind-' + k, keycap(binds[k]))}</label>`)
        .join('')}</div>`,
      (v) => {
        if (new Set(Object.values(binds)).size !== Object.keys(binds).length)
          return t(
            'Duplicate keys. Set a different key for each action.',
            '键位冲突，请为每个动作设置不同按键。'
          );
        const next = { bindings: binds, conflict: v.conflict.value, ghost: v.ghost.checked };
        fields.forEach(([k], i) => (next[k] = Math.round(v[k].valueAsNumber * (i < 3 ? 10 : 1))));
        session.settings(next);
        warn(
          session.persistent
            ? ''
            : t('Settings are available until refresh only.', '无法写入本地存储，设置仅本次有效。')
        );
      },
      btn('defaults', t('Restore defaults', '恢复默认'))
    );
    control('defaults').onclick = () => settings(true);
    for (const k of Object.keys(binds)) {
      const b = control('bind-' + k);
      b.onclick = () => {
        b.textContent = '…';
        b.focus();
      };
      b.onblur = () => set(b, keycap(binds[k]));
      b.onkeydown = (e) => {
        if (['Escape', 'Tab', 'Unidentified'].includes(e.code) || e.repeat) return;
        e.preventDefault();
        binds[k] = e.code;
        set(b, keycap(e.code));
      };
    }
  }
  function edit(fresh = false) {
    const s = session.s;
    const text = (k, v) => `<input name="${k}" value="${escape(v)}" autocomplete="off">`;
    const initial = {
      rank: 1,
      xp: 0,
      height: 0,
      bonus: 0,
      streak: 0,
      grace: 0,
      b2b: -1,
      combo: -1,
      surge: 0,
      fatigue: 0,
      lockedUntil: 0,
    };
    const fields = Object.keys(initial);
    const values = fresh ? initial : s;
    form(
      fresh ? L('new') : L('edit'),
      `
      <p>${modList(s)} · ${t('Altitude and buffered altitude can be negative. Zero XP is allowed. Rank and XP also accept NaN and ±Infinity.', '高度和待释放高度可填负数。允许空经验，等级与经验也可填 NaN、±Infinity。')}</p>
      <div class="lab-form">
      ${fresh ? `<label>${t('Seed (−1: random)', '种子（−1 随机）')}${number('seed', s.seedInput, -1, 4294967295)}</label>` : ''}
      ${fields.map((k) => `<label>${k === 'fatigue' ? t('Promotion fatigue', '升级疲劳') : L(k)}${text(k, values[k])}</label>`).join('')}
      <label>${L('current')}${text('current', fresh ? '' : s.piece?.type || '')}</label>
      <label>${L('hold')}${text('hold', fresh ? '' : s.hold)}</label>
      <label>${L('next')}${text('next', fresh ? '' : s.next.join(''))}</label>
      ${
        fresh
          ? ''
          : Object.entries(s.rng)
              .map(([k, v]) => `<label>RNG · ${rngName(k)}${number(k, v, 0, 4294967295)}</label>`)
              .join('')
      }
      </div><p>${t('Pieces: IJLOSTZ, 5 = I5. Empty next queue uses the seed. −1 starts a fresh Combo or B2B chain.', '方块可填 IJLOSTZ，5 代表 I5。序列留空时按种子生成。Combo 和 B2B 填 −1 表示尚未起连。')}</p>`,
      (v) => {
        const data = {};
        for (const k of fields) {
          const str = v[k].value.trim(),
            n = Number(str);
          const valid = ['rank', 'xp'].includes(k)
            ? !Number.isNaN(n) || str === 'NaN'
            : ['height', 'bonus'].includes(k)
              ? Number.isFinite(n)
              : Number.isSafeInteger(n) &&
                n >= (['b2b', 'combo'].includes(k) ? -1 : 0) &&
                (k !== 'grace' || n <= 18);
          if (!str || !valid) return L(k) + ' · ' + t('Invalid value', '数值无效');
          if (fresh || !Object.is(s[k], n)) data[k] = n;
        }
        const pieces = (k) => v[k].value.toUpperCase().replace(/\s/g, '');
        const cur = pieces('current'),
          hold = pieces('hold'),
          next = pieces('next');
        if (!/^[IJLOSTZ5]{0,512}$/.test(next) || !/^[IJLOSTZ5]?$/.test(cur) || !/^[IJLOSTZ5]?$/.test(hold))
          return t('Invalid piece sequence.', '方块序列无效。');
        if (fresh) {
          if (!confirmChange()) return t('Cancelled', '已取消');
          session.reset({
            ...data,
            mods: s.mods,
            seed: v.seed.valueAsNumber,
            hold,
            current: cur,
            next: [...next],
          });
        } else {
          if (cur !== s.piece?.type && (cur || s.piece)) {
            if (!cur || !s.piece)
              return t(
                'A piece is required outside line delay.',
                '消行延迟期间不能换块，其余时间当前块不能为空。'
              );
            data.piece = session.active
              ? { ...s.piece, type: cur, extra: false, rot: 0, kick: -1 }
              : C.spawnPiece(cur, s.rows);
            if (C.blocked(s, data.piece)) return t('Piece overlaps the board.', '方块与场地重叠。');
          }
          if (hold !== s.hold) data.hold = hold;
          if (next !== s.next.join('')) data.next = [...next];
          const rng = Object.fromEntries(Object.keys(s.rng).map((k) => [k, v[k].valueAsNumber]));
          if (Object.keys(rng).some((k) => rng[k] !== s.rng[k])) data.rng = rng;
          if (Object.keys(data).length) session.command({ action: 'edit', values: data });
        }
      },
      btn('negative', t('EX · Lv.6000', '专家 · Lv.6000'))
    );
    control('negative').onclick = () => {
      if (!confirmChange()) return;
      session.reset({ rank: 6000, mods: ['ex'], seed: s.seedInput });
      dialog.close();
      refresh();
    };
  }

  function paintMode(on) {
    painting = on;
    $('.lab-mods').hidden = on || !session.canChangeMods;
    paintPointer = null;
    el('paint').hidden = !on;
    el('board').classList.toggle('painting', on);
    control('paint').setAttribute('aria-pressed', on);
    if (on) {
      cursor.y = Math.min(cursor.y, session.s.rows - 1);
      const help = t(
        'Arrows move, Space paints, Delete erases. Esc finishes.',
        '方向键移动，空格绘制，Delete 擦除，Esc 完成。'
      );
      set(el('help'), help);
      el('paint').innerHTML =
        ['G', ...'IJLOSTZ', '#', '']
          .map(
            (c) =>
              `<button type="button" data-brush="${c}" aria-pressed="${c === brush}" aria-label="${c === 'G' ? t('Garbage', '垃圾格') : c === '#' ? L('permanent') : c || t('Eraser', '橡皮擦')}" style="--brush:${colors[c] || '#fff'}">${c || '×'}</button>`
          )
          .join('') +
        btn('done', t('Done', '完成')) +
        `<p>${help}</p><span id="lab-cursor" role="status"></span>`;
      pause();
      el('board').focus({ preventScroll: true });
    } else renderKeyHelp();
  }
  function paint(e) {
    const s = session.s,
      rect = el('board').getBoundingClientRect();
    const x = Math.floor((10 * (e.clientX - rect.left)) / rect.width),
      y = s.rows - 1 - Math.floor((s.rows * (e.clientY - rect.top)) / rect.height);
    if (x < 0 || x >= 10 || y < 0 || y >= s.rows) return;
    Object.assign(cursor, { x, y });
    paintCell(e.buttons === 2 ? '' : brush);
  }
  function paintCell(cell) {
    const { x, y } = cursor,
      s = session.s;
    if (s.board[y][x] !== cell && !(s.piece && C.cells(s.piece).some(([a, b]) => a === x && b === y)))
      session.command({ action: 'paint', x, y, cell });
    render();
  }
  function refresh() {
    clearTimeout(charging);
    boardKey = controlsKey = visibleLogs = logs = null;
    paintMode(false);
    renderMods();
    slotInfo();
    render();
  }
  function pause() {
    cancelAnimationFrame(raf);
    batching = false;
    clearTimeout(charging);
    session.pause();
    render();
  }
  function syncClock(now) {
    if (!session.running) return;
    const remaining = breakFrame * 10 - session.s.tick;
    if (
      remaining > 0 &&
      session.last !== null &&
      remaining <= 600 &&
      session.budget + (now - session.last) * 0.6 * session.speed >= remaining
    ) {
      session.advance(remaining);
      pause();
      return;
    }
    session.pump(now);
  }
  function frame(now) {
    if (!panel || !session.running) return;
    syncClock(now);
    render();
    if (session.running) raf = requestAnimationFrame(frame);
  }
  function play() {
    if (session.s.dead) return resetRun(true);
    if (session.running || batching) pause();
    else {
      paintMode(false);
      session.play();
      render();
      raf = requestAnimationFrame(frame);
    }
  }
  function advance(ticks) {
    if (session.running || session.s.dead) return;
    const s = session.s;
    const remaining = breakFrame * 10 - s.tick;
    if (remaining > 0) ticks = Math.min(remaining, ticks);
    session.advance(Math.min(600, ticks));
    batching = ticks > 600 && !s.dead && s === session.s;
    render();
    if (batching && panel) {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => advance(ticks - 600));
    }
  }
  function resetRun(startImmediately) {
    cancelAnimationFrame(raf);
    batching = false;
    const { mods, seedInput: seed, researchMode } = session.s;
    session.reset({ mods, seed, ...(startImmediately ? { researchMode } : {}) });
    refresh();
    if (startImmediately) play();
  }
  function cancelModPress() {
    if (!modPress) return;
    clearTimeout(modPress.timer);
    modPress.button.classList.remove('reversing');
    modPress = null;
  }
  function chooseMod(mod, focus) {
    if (!session.canChangeMods) return;
    const current = session.s.mods;
    if (!confirmChange()) return;
    const mods = current.includes(mod) ? current.filter(m => m !== mod)
      : mod.startsWith('r') || current[0]?.startsWith('r') ? [mod] : [...current, mod];
    session.changeMods(mods);
    refresh();
    if (mod.startsWith('r') && mods.includes(mod)) {
      el('modgrid').querySelector('[aria-pressed="true"]').classList.add('stamping');
    }
    if (focus) el('modgrid').children[codes.indexOf(mod.replace(/^r/, ''))].focus({ preventScroll: true });
  }
  function bindModPress() {
    const grid = el('modgrid');
    function start(button, id) {
      if (!button || button.disabled || modPress || button.dataset.mod.startsWith('r')) return;
      button.classList.add('reversing');
      const timer = setTimeout(() => {
        cancelModPress();
        if (!button.isConnected || dialog.open || !session.canChangeMods) return;
        chooseMod('r' + button.dataset.mod, typeof id === 'string');
      }, reverseHoldMs);
      modPress = { button, id, timer };
    }
    listen(grid, 'pointerdown', e => {
      if (e.isPrimary && e.button === 0) start(e.target.closest('[data-mod]'), e.pointerId);
    });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture'])
      listen(window, event, e => { if (modPress?.id === e.pointerId) cancelModPress(); });
    listen(grid, 'pointerout', e => {
      if (modPress?.id === e.pointerId && !modPress.button.contains(e.relatedTarget)) cancelModPress();
    });
    listen(grid, 'contextmenu', e => e.preventDefault());
    listen(grid, 'keydown', e => {
      if (!['Space', 'Enter'].includes(e.code)) return;
      e.preventDefault();
      if (e.repeat) return;
      const button = e.target.closest('[data-mod]');
      if (button?.dataset.mod.startsWith('r')) button.click();
      else start(button, e.code);
    });
    listen(grid, 'keyup', e => {
      if (modPress?.id !== e.code) return;
      const { button } = modPress;
      cancelModPress();
      button.click();
    });
    listen(grid, 'focusout', e => { if (modPress?.button === e.target) cancelModPress(); });
    listen(window, 'blur', cancelModPress);
  }
  function click(e) {
    const b = e.target.closest('button');
    if (!b || dialog.open || b.disabled || dialog.contains(b)) return;
    if (batching && b !== control('play')) pause();
    syncClock(performance.now());
    const { s } = session,
      { do: id, mod, brush: cell } = b.dataset;
    if (id === 'research') {
      session.command({ action: 'edit', values: { researchMode: !s.researchMode } });
      return render();
    }
    if (id === 'battle' || id === 'autoKO') {
      session.command({ action: 'simulation', key: id, value: !s.sim[id] });
      return render();
    }
    if (cell !== undefined) {
      brush = cell;
      paintMode(true);
      return;
    }
    if (mod) return chooseMod(mod, !e.detail);
    const name = el('slots').value;
    const input = (k) => $('[name="' + k + '"]');
    if (id === 'play') return play();
    if (id === 'settings') return settings();
    if (id === 'edit' || id === 'new') return edit(id === 'new');
    if (id === 'reset') return resetRun(false);
    if (id === 'paint' || id === 'done') paintMode(!painting);
    if (id === 'tick') advance(1);
    if (id === 'step') advance(10 - (s.tick % 10));
    if (id === 'second') advance(600);
    if (id === 'advance' && input('frames').reportValidity())
      advance(+input('frames').value * 10 - (s.tick % 10));
    if (id === 'hit') {
      if (!input('damage').reportValidity()) return;
      session.command({ action: 'hit', amount: +input('damage').value });
    }
    if (id in R.eventNames || id === 'ally' || id === 'kill') session.command({ action: id });
    if (id === 'addB2b' && !e.detail) session.command({ action: id, amount: 1 });
    if (id === 'save') {
      const label = el('slot').value.trim() || t('Slot ', '快照 ') + (session.slots.size + 1);
      if (session.slots.has(label) && !confirm(t('Overwrite this slot?', '覆盖该快照？'))) return;
      session.save(label);
      el('slot').value = '';
      renderSlots(label);
    }
    if (id === 'load' || id === 'replay') {
      pause();
      if (id === 'load') {
        if (!confirmChange()) return;
        session.load(name);
      } else {
        session.replayFrom(name);
        if (session.running) raf = requestAnimationFrame(frame);
      }
      return refresh();
    }
    if (id === 'more') {
      displayCount += 30;
      logs = null;
    }
    render();
  }

  function press(key, down) {
    if (batching) pause();
    syncClock(performance.now());
    if (session.replay || session.s.dead || painting) return;
    session.command({ action: 'key', key, down });
    if (!session.running) render();
  }
  function keyboard(e) {
    if (dialog.open || e.ctrlKey || e.altKey || e.metaKey) return;
    const down = e.type === 'keydown';
    if (painting && down && e.target === el('board')) {
      switch (e.code) {
        case 'ArrowLeft':
          cursor.x = Math.max(0, cursor.x - 1);
          break;
        case 'ArrowRight':
          cursor.x = Math.min(9, cursor.x + 1);
          break;
        case 'ArrowUp':
          cursor.y = Math.min(session.s.rows - 1, cursor.y + 1);
          break;
        case 'ArrowDown':
          cursor.y = Math.max(0, cursor.y - 1);
          break;
        case 'Space':
          paintCell(brush);
          break;
        case 'Delete':
        case 'Backspace':
          paintCell('');
          break;
        case 'Escape':
          paintMode(false);
          break;
        default:
          return;
      }
      e.preventDefault();
      draw(session.s);
      return;
    }
    const key = Object.keys(session.preferences.bindings).find(
      (k) => session.preferences.bindings[k] === e.code
    );
    if (!key) return;
    const active = panel.contains(e.target) || e.target === document.body;
    if (down && (!active || e.target.closest('input,select,textarea,[contenteditable]'))) return;
    if (!down && !session.s.keys[key] && !session.s.edges.some((v) => v.key === key)) return;
    if (down && e.target.closest('button,summary,a') && (e.code === 'Space' || e.code === 'Enter')) return;
    e.preventDefault();
    if (e.repeat) return;
    if (key === 'restart') {
      if (down) resetRun(true);
    } else if (key === 'pause') {
      if (down) play();
    } else if (key === 'step') {
      if (down) advance(10 - (session.s.tick % 10));
    } else press(key, down);
  }
  function mount(node) {
    panel = node;
    abort = new window.AbortController();
    panel.classList.add('lab');
    panel.innerHTML = markup();
    windupView = { ...createWindupView(el('windup')), visible: false };
    drawTower = createTowerView($('.tower-view'), { endless: true });
    dialog = el('dialog');
    reading = Object.fromEntries(
      [...panel.querySelectorAll('[data-value]')].map((b) => [b.dataset.value, b])
    );
    control('tick').title = t('Next tick (1/600 s)', '下一子帧（1/600 秒）');
    control('step').title = t('Next rule frame', '下一规则帧');
    control('second').title = t('Advance exactly 600 ticks', '前进 600 刻');
    for (const id of ['tick', 'step', 'second']) {
      const button = control(id);
      button.setAttribute('aria-label', button.textContent + ' · ' + button.title);
    }
    if (!session.persistent)
      warn(t('Settings cannot be stored on this device.', '本地存储不可用，设置仅本次有效。'));
    renderSlots();
    refresh();
    bindModPress();
    listen(el('log-filters'), 'change', ({ target }) => {
      logFilters[target.value] = target.checked;
      displayCount = 20;
      logs = null;
      renderLog(session.s);
      el('log').scrollTop = 0;
    });
    listen(panel, 'click', (e) => {
      click(e);
      if (
        (e.detail || e.target.closest('[data-do="play"],[data-do="done"]')) &&
        !dialog.open &&
        e.target.closest('button') &&
        panel.isConnected
      )
        el('board').focus({ preventScroll: true });
    });
    const b2b = control('addB2b');
    const stopCharging = () => clearTimeout(charging);
    const startCharging = () => {
      stopCharging();
      const start = performance.now();
      const add = () => {
        syncClock(performance.now());
        if (b2b.disabled || session.s.dead || session.replay || batching) return stopCharging();
        session.command({ action: 'addB2b', amount: 1 });
        charging = setTimeout(add, chargeDelay(performance.now() - start));
        render();
      };
      add();
    };
    listen(b2b, 'pointerdown', (e) => {
      if (b2b.disabled || e.button !== 0 || !e.isPrimary) return;
      b2b.setPointerCapture(e.pointerId);
      startCharging();
    });
    for (const event of ['pointerup', 'lostpointercapture', 'pointercancel', 'blur']) listen(b2b, event, stopCharging);
    for (const event of ['keydown', 'keyup'])
      listen(b2b, event, (e) => {
        if (e.code !== 'Space' && e.code !== 'Enter') return;
        e.preventDefault();
        if (event === 'keyup') stopCharging();
        else if (!e.repeat) startCharging();
      });
    listen(el('board'), 'pointerdown', (e) => {
      if (!painting) return;
      el('board').setPointerCapture(e.pointerId);
      paintPointer = e.pointerId;
      paint(e);
    });
    listen(el('board'), 'pointermove', (e) => {
      if (painting && e.pointerId === paintPointer) paint(e);
    });
    listen(el('board'), 'lostpointercapture', () => (paintPointer = null));
    listen(el('board'), 'contextmenu', (e) => {
      if (painting) e.preventDefault();
    });
    listen(b2b, 'contextmenu', (e) => e.preventDefault());
    listen(el('slots'), 'change', slotInfo);
    const inspector = el('inspect').parentElement;
    const eventLog = el('event-log');
    listen(eventLog, 'toggle', () => {
      if (eventLog.open) renderLog(session.s);
    });
    listen(inspector, 'toggle', () => {
      if (inspector.open) inspect(session.s, R.parameters(session.s));
    });
    listen($('.lab-sim'), 'change', ({ target }) => {
      const key = target.name;
      if (!Object.hasOwn(R.simLimits, key)) return;
      syncClock(performance.now());
      if (!target.reportValidity() || session.s.dead || session.replay || batching) {
        target.value = session.s.sim[key];
        return;
      }
      if (target.valueAsNumber !== session.s.sim[key]) {
        session.command({ action: 'simulation', key, value: target.valueAsNumber });
        render();
      }
    });
    listen(el('speed'), 'change', () => {
      session.speed = Number(el('speed').value);
      el('board').focus({ preventScroll: true });
    });
    listen($('[name="stop"]'), 'change', (e) => {
      if (e.target.reportValidity()) breakFrame = e.target.valueAsNumber;
    });
    listen(document, 'keydown', keyboard);
    listen(document, 'keyup', keyboard);
    listen(window, 'blur', pause);
    listen(document, 'visibilitychange', () => {
      if (document.hidden) pause();
    });
  }
  function unmount() {
    if (!panel) return;
    cancelModPress();
    batching = false;
    cancelAnimationFrame(raf);
    clearTimeout(charging);
    session.pause();
    abort.abort();
    windupView = null;
    drawTower = null;
    panel = null;
    musicKey = '';
  }
  return { mount, unmount, musicState };
};
