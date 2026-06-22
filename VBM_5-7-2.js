// ==UserScript==
// @name         VBM - BOT HACK
// @namespace    http://tampermonkey.net/
// @version      5.7.2
// @description  2kdm09 + z=±66 stop
// @author       You
// @match        *://voxiom.io/*
// @match        https://cuberealm.io/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';


    // ── Styles ───────────────────────────────────────────────────
    const style = document.createElement('style');
    style.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=VT323&family=Courier+Prime:wght@400;700&display=swap');

        :root {
            --amber: #ffb300;
            --amber-dim: #7a5500;
            --amber-hot: #ffd54f;
            --red: #ff3131;
            --green: #39ff14;
            --bg: #0a0800;
            --bg2: #110e00;
            --border: #3a2e00;
            --text: #c8960a;
            --text-dim: #5a4400;
        }

        #vbm-panel {
            position: fixed; top: 20px; right: 20px; width: 340px;
            background: var(--bg);
            border: 1px solid var(--amber-dim);
            z-index: 999999;
            font-family: 'Courier Prime', monospace;
            box-shadow:
                0 0 0 1px #1a1200,
                4px 4px 0 #1a1000,
                0 0 40px rgba(255,179,0,0.08);
            user-select: none;
        }
        #vbm-panel::before {
            content: '';
            position: absolute; inset: 0;
            background: repeating-linear-gradient(
                0deg, transparent, transparent 3px,
                rgba(255,179,0,0.018) 3px, rgba(255,179,0,0.018) 4px
            );
            pointer-events: none; z-index: 0;
        }

        /* ── Header ── */
        #vbm-header {
            padding: 8px 12px;
            display: flex; align-items: center; justify-content: space-between;
            border-bottom: 1px solid var(--border);
            cursor: move;
            background: var(--bg2);
            position: relative; z-index: 1;
        }
        #vbm-titleblock { display: flex; align-items: baseline; gap: 8px; }
        #vbm-title {
            font-family: 'VT323', monospace;
            font-size: 22px; line-height: 1;
            color: var(--amber);
            text-shadow: 0 0 12px rgba(255,179,0,0.6), 0 0 30px rgba(255,179,0,0.2);
            letter-spacing: 0.05em;
        }
        #vbm-subtitle {
            font-size: 9px; color: var(--amber-dim);
            letter-spacing: 0.3em; text-transform: uppercase;
        }
        #vbm-hdr-right { display: flex; align-items: center; gap: 6px; }
        #vbm-server-status {
            width: 7px; height: 7px; border-radius: 50%;
            background: var(--red);
            box-shadow: 0 0 6px var(--red);
            animation: vbm-blink 1.4s ease-in-out infinite;
            flex-shrink: 0;
        }
        #vbm-server-status.detected {
            background: var(--green);
            box-shadow: 0 0 6px var(--green);
            animation: vbm-blink-slow 3s ease-in-out infinite;
        }
        @keyframes vbm-blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
        @keyframes vbm-blink-slow { 0%,100%{opacity:1} 50%{opacity:0.5} }
        #vbm-toggle {
            background: none; border: 1px solid var(--border);
            color: var(--amber-dim); cursor: pointer;
            font-family: 'VT323', monospace; font-size: 16px;
            padding: 0 5px; line-height: 1.4;
            transition: all 0.15s;
        }
        #vbm-toggle:hover { color: var(--amber); border-color: var(--amber-dim); }

        /* ── Body ── */
        #vbm-body { padding: 12px; position: relative; z-index: 1; }
        #vbm-body.collapsed { display: none; }

        /* ── Section labels ── */
        .vbm-sec {
            font-size: 8px; letter-spacing: 0.35em; color: var(--amber-dim);
            text-transform: uppercase; margin-bottom: 5px;
            display: flex; align-items: center; gap: 6px;
        }
        .vbm-sec::after {
            content: ''; flex: 1; height: 1px; background: var(--border);
        }

        /* ── Server row ── */
        #vbm-server-row {
            display: flex; align-items: center; gap: 6px; margin-bottom: 10px;
        }
        #vbm-url {
            flex: 1; background: var(--bg2); border: 1px solid var(--border);
            padding: 6px 8px; color: var(--amber);
            font-family: 'Courier Prime', monospace; font-size: 9px;
            outline: none; transition: border-color 0.2s;
            min-width: 0;
        }
        #vbm-url:focus { border-color: var(--amber-dim); }
        #vbm-url.detected { border-color: var(--green) !important; color: var(--green); }
        #vbm-url::placeholder { color: var(--text-dim); }
        #vbm-url-label {
            font-size: 8px; color: var(--amber-dim); white-space: nowrap;
            letter-spacing: 0.1em;
        }

        /* ── Mode dropdown ── */
        #vbm-mode-row { margin-bottom: 10px; }
        #vbm-mode-select {
            width: 100%;
            background: var(--bg2); border: 1px solid var(--border);
            color: var(--amber);
            font-family: 'VT323', monospace; font-size: 18px;
            padding: 5px 8px; outline: none; cursor: pointer;
            appearance: none;
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%237a5500'/%3E%3C/svg%3E");
            background-repeat: no-repeat;
            background-position: right 10px center;
            transition: border-color 0.2s;
        }
        #vbm-mode-select:focus { border-color: var(--amber-dim); }
        #vbm-mode-select option {
            background: #0a0800; color: #ffb300; font-size: 16px;
        }
        #vbm-mode-desc {
            margin-top: 5px; padding: 5px 8px;
            background: var(--bg2); border-left: 2px solid var(--amber-dim);
            font-size: 8px; color: var(--text-dim); line-height: 1.7;
            letter-spacing: 0.05em;
        }

        /* ── Controls row ── */
        #vbm-ctrl-row {
            display: grid; grid-template-columns: 60px 60px 1fr 1fr;
            gap: 6px; margin-bottom: 8px; align-items: end;
        }
        .vbm-ctrl-block { display: flex; flex-direction: column; gap: 3px; }
        .vbm-ctrl-lbl {
            font-size: 7px; letter-spacing: 0.25em; color: var(--text-dim);
            text-transform: uppercase;
        }
        .vbm-num {
            background: var(--bg2); border: 1px solid var(--border);
            padding: 6px 4px; color: var(--amber);
            font-family: 'VT323', monospace; font-size: 20px;
            text-align: center; outline: none; width: 100%; box-sizing: border-box;
        }
        .vbm-num:focus { border-color: var(--amber-dim); }

        /* ── Buttons ── */
        .vbm-btn {
            padding: 8px 6px; border: 1px solid; cursor: pointer;
            font-family: 'VT323', monospace; font-size: 16px;
            letter-spacing: 0.1em; text-transform: uppercase;
            background: transparent; transition: all 0.12s;
            text-align: center;
        }
        .vbm-btn-deploy {
            border-color: var(--green); color: var(--green);
        }
        .vbm-btn-deploy:hover {
            background: rgba(57,255,20,0.1);
            box-shadow: 0 0 12px rgba(57,255,20,0.25);
            text-shadow: 0 0 8px var(--green);
        }
        .vbm-btn-kill {
            border-color: var(--red); color: var(--red);
        }
        .vbm-btn-kill:hover {
            background: rgba(255,49,49,0.1);
            box-shadow: 0 0 12px rgba(255,49,49,0.25);
        }
        .vbm-btn-kill:disabled { opacity: 0.25; cursor: not-allowed; }

        /* ── Cycle ── */
        #vbm-cycle-row {
            display: flex; align-items: center; gap: 8px;
            margin-bottom: 10px; padding: 5px 8px;
            border: 1px solid var(--border); background: var(--bg2);
            cursor: pointer;
        }
        #vbm-cycle-row:hover { border-color: var(--amber-dim); }
        #vbm-cycle-box {
            width: 12px; height: 12px; border: 1px solid var(--amber-dim);
            display: flex; align-items: center; justify-content: center;
            font-family: 'VT323', monospace; font-size: 12px; color: var(--green);
            flex-shrink: 0;
        }
        #vbm-cycle-lbl {
            font-size: 9px; letter-spacing: 0.2em; color: var(--text-dim);
            text-transform: uppercase;
        }
        #vbm-cycle-row.on #vbm-cycle-lbl { color: var(--green); }
        #vbm-cycle-row.on { border-color: rgba(57,255,20,0.3); }

        /* ── Stats ── */
        #vbm-stats {
            display: grid; grid-template-columns: repeat(3,1fr);
            gap: 5px; margin-bottom: 10px;
        }
        .vbm-stat {
            background: var(--bg2); border: 1px solid var(--border);
            padding: 6px 4px; text-align: center;
        }
        .vbm-stat-n {
            font-family: 'VT323', monospace; font-size: 28px; line-height: 1;
            display: block; color: var(--amber);
        }
        .vbm-stat-n.g { color: var(--green); }
        .vbm-stat-n.r { color: var(--red); }
        .vbm-stat-l {
            font-size: 7px; letter-spacing: 0.2em; color: var(--text-dim);
            text-transform: uppercase; display: block; margin-top: 1px;
        }

        /* ── Bot grid ── */
        #vbm-bot-grid {
            display: grid; grid-template-columns: repeat(auto-fill, minmax(52px,1fr));
            gap: 4px; max-height: 100px; overflow-y: auto;
            margin-bottom: 8px;
            scrollbar-width: thin; scrollbar-color: var(--border) transparent;
        }
        .vbm-bot {
            border: 1px solid rgba(57,255,20,0.25);
            background: rgba(57,255,20,0.04);
            padding: 5px 3px; text-align: center;
            cursor: pointer; transition: all 0.12s;
        }
        .vbm-bot:hover { background: rgba(255,49,49,0.08); border-color: rgba(255,49,49,0.4); }
        .vbm-bot.connecting { border-color: rgba(255,179,0,0.3); background: rgba(255,179,0,0.04); }
        .vbm-bot.dead { border-color: rgba(255,49,49,0.2); opacity: 0.4; }
        .vbm-bot-id {
            font-family: 'VT323', monospace; font-size: 14px;
            color: var(--green); display: block; line-height: 1;
        }
        .vbm-bot.connecting .vbm-bot-id { color: var(--amber); }
        .vbm-bot.dead .vbm-bot-id { color: var(--red); }
        .vbm-bot-st {
            font-size: 7px; letter-spacing: 0.05em; color: var(--text-dim);
            display: block;
        }
        .vbm-bot-cd { font-size: 7px; color: var(--amber-dim); display: block; }
        .vbm-empty {
            grid-column: 1/-1; text-align: center; padding: 14px;
            color: var(--text-dim); font-size: 8px; letter-spacing: 0.3em;
        }

        /* ── Log ── */
        #vbm-log {
            height: 80px; overflow-y: auto; font-size: 8px; line-height: 1.6;
            border-top: 1px solid var(--border); padding-top: 6px;
            scrollbar-width: thin; scrollbar-color: var(--border) transparent;
        }
        .vbm-li { color: var(--text-dim); }
        .vbm-li::before { content: '> '; color: var(--amber-dim); }
        .vbm-li.info    { color: var(--amber); }
        .vbm-li.success { color: var(--green); }
        .vbm-li.error   { color: var(--red); }
        .vbm-li.warn    { color: #ff8c00; }
        .vbm-li.mode    { color: #c084fc; }
        .vbm-li.multibox { color: var(--green); }
        .vbm-li.feed    { color: #4ade80; }
    `;
    document.head.appendChild(style);

    // ── HTML ─────────────────────────────────────────────────────
    const panel = document.createElement('div');
    panel.id = 'vbm-panel';
    panel.innerHTML = `
        <div id="vbm-header">
            <div id="vbm-titleblock">
                <div id="vbm-title">VBM</div>
                <div id="vbm-subtitle">BOT MANAGER</div>
            </div>
            <div id="vbm-hdr-right">
                <div id="vbm-server-status" title="Server status"></div>
                <button id="vbm-toggle">&#8722;</button>
            </div>
        </div>
        <div id="vbm-body">

            <div class="vbm-sec">SERVER</div>
            <div id="vbm-server-row">
                <input id="vbm-url" type="text"
                    placeholder="auto-detecting..."
                    value="" />
            </div>

            <div class="vbm-sec">MODE</div>
            <div id="vbm-mode-row">
                <select id="vbm-mode-select">
                    <option value="lag">BSG CTG LAG</option>
                    <option value="pillar">PILLAR BOT</option>
                    <option value="multibox">MULTIBOX</option>
                    <option value="roam">ROAM BOT</option>
                    <option value="feed">FEED</option>
                </select>
                <div id="vbm-mode-desc"></div>
            </div>

            <div class="vbm-sec">DEPLOY</div>
            <div id="vbm-ctrl-row">
                <div class="vbm-ctrl-block">
                    <div class="vbm-ctrl-lbl">BOTS</div>
                    <input class="vbm-num" id="vbm-count" type="number" min="1" max="50" value="1">
                </div>
                <div class="vbm-ctrl-block">
                    <div class="vbm-ctrl-lbl">SECS</div>
                    <input class="vbm-num" id="vbm-timer" type="number" min="1" max="300" value="35">
                </div>
                <button class="vbm-btn vbm-btn-deploy" id="vbm-deploy">DEPLOY</button>
                <button class="vbm-btn vbm-btn-kill" id="vbm-kill" disabled>KILL ALL</button>
            </div>

            <div id="vbm-cycle-row">
                <div id="vbm-cycle-box"></div>
                <span id="vbm-cycle-lbl">AUTO CYCLE</span>
            </div>

            <div id="vbm-stats">
                <div class="vbm-stat">
                    <span class="vbm-stat-n g" id="vbm-active">0</span>
                    <span class="vbm-stat-l">ACTIVE</span>
                </div>
                <div class="vbm-stat">
                    <span class="vbm-stat-n" id="vbm-total">0</span>
                    <span class="vbm-stat-l">TOTAL</span>
                </div>
                <div class="vbm-stat">
                    <span class="vbm-stat-n r" id="vbm-dead">0</span>
                    <span class="vbm-stat-l">DEAD</span>
                </div>
            </div>

            <div class="vbm-sec">BOTS</div>
            <div id="vbm-bot-grid"><div class="vbm-empty">NO BOTS DEPLOYED</div></div>
            <div id="vbm-log"></div>
        </div>
    `;
    document.body.appendChild(panel);

    // ── Drag ─────────────────────────────────────────────────────
    let dragging = false, ox = 0, oy = 0;
    panel.querySelector('#vbm-header').addEventListener('mousedown', e => {
        if (e.target.id === 'vbm-toggle') return;
        dragging = true; ox = e.clientX - panel.offsetLeft; oy = e.clientY - panel.offsetTop;
    });
    document.addEventListener('mousemove', e => {
        if (!dragging) return;
        panel.style.left  = (e.clientX - ox) + 'px';
        panel.style.top   = (e.clientY - oy) + 'px';
        panel.style.right = 'auto';
    });
    document.addEventListener('mouseup', () => { dragging = false; });

    // ── Collapse ─────────────────────────────────────────────────
    let collapsed = false;
    document.getElementById('vbm-toggle').addEventListener('click', () => {
        collapsed = !collapsed;
        document.getElementById('vbm-body').className = collapsed ? 'collapsed' : '';
        document.getElementById('vbm-toggle').textContent = collapsed ? '+' : '\u2212';
    });

    // ── Log ──────────────────────────────────────────────────────
    function log(msg, type) {
        type = type || 'info';
        const el   = document.getElementById('vbm-log');
        const line = document.createElement('div');
        line.className  = 'vbm-li ' + type;
        line.textContent = '[' + new Date().toTimeString().slice(0,8) + '] ' + msg;
        el.appendChild(line);
        el.scrollTop = el.scrollHeight;
        while (el.children.length > 150) el.removeChild(el.firstChild);
    }

    // ── Multibox: raw packet mirror ───────────────────────────────
    var lastGamePacket = null;
    var lastSlotPacket  = null;
    var packetCount    = 0;

    // ── Server auto-detect ───────────────────────────────────
    (function patchWSConstructor() {
        var _WS = window.WebSocket;
        window.WebSocket = function(url, protocols) {
            var ws = protocols ? new _WS(url, protocols) : new _WS(url);
            if (typeof url === 'string' && url.indexOf('game-server-') !== -1) {
                var fillInput = function() {
                    var el = document.getElementById('vbm-url');
                    if (el) {
                        el.value = url;
                        el.classList.add('detected');
                        var dot = document.getElementById('vbm-server-status');
                        if (dot) dot.classList.add('detected');
                        log('Auto-detected: ' + url.replace('wss://','').split(':')[0], 'success');
                    } else {
                        setTimeout(fillInput, 200);
                    }
                };
                setTimeout(fillInput, 100);
            }
            return ws;
        };
        window.WebSocket.prototype = _WS.prototype;
    })();

    (function patchWS() {
        var _send = WebSocket.prototype.send;
        WebSocket.prototype.send = function (data) {
            if (this._isBot) return _send.call(this, data);

            if (data instanceof ArrayBuffer) {
                var len = data.byteLength;
                if (len === 21) {
                    lastGamePacket = data.slice(0);
                    packetCount++;
                } else if (len === 22) {
                    var u8 = new Uint8Array(data);
                    if (u8[19] === 0x01) {
                        lastSlotPacket = data.slice(0);
                        if (typeof bots !== 'undefined') {
                            Object.values(bots).forEach(function(b) {
                                if (b.mode === 'multibox' && b.ws && b.ws.readyState === 1) {
                                    b.ws.send(lastSlotPacket);
                                }
                            });
                        }
                    }
                }
            }
            return _send.call(this, data);
        };
    })();

    function updateCameraDisplay() {
        var el = document.getElementById('vbm-cam-readout');
        if (!el) return;
        if (lastGamePacket) {
            var u8 = new Uint8Array(lastGamePacket);
            var lr     = u8[17] === 0x00 ? 'D' : u8[17] === 0xfe ? 'A' : '-';
            var fb     = u8[18] === 0x00 ? 'S' : u8[18] === 0xfe ? 'W' : '-';
            var sprint = (u8[20] & 0x10) ? '⚡' : ' ';
            var slotStr = lastSlotPacket ? ' SLOT=' + new Uint8Array(lastSlotPacket)[21] : '';
            el.textContent = 'W=' + (fb==='W'?'▮':'▯') + ' S=' + (fb==='S'?'▮':'▯') + ' A=' + (lr==='A'?'▮':'▯') + ' D=' + (lr==='D'?'▮':'▯') + ' SPRINT=' + sprint + slotStr;
            el.style.color = (u8[20] & 0x10) ? '#ffaa00' : (fb !== '-' || lr !== '-') ? '#00ff50' : '#3a8a50';
        } else {
            el.textContent = 'WAITING FOR GAME PACKETS...';
            el.style.color = '#3a5275';
        }
    }
    setInterval(updateCameraDisplay, 100);

    // ── Mode ─────────────────────────────────────────────────────
    let currentMode = 'lag';

    const MODES = {
        lag: {
            label:      'BSG CTG LAG',
            handshake:  new Uint8Array([0x03, 0x87, 0x05, 0x02, 0x06]),
            heartbeatMs: 2500,
            tickMs:      50,
            jumpEvery:   20,
            slot:        0,
            info1:       'HANDSHAKE › 03 87 05 02 06',
            info2:       'BEHAVIOR › DRIFT PITCH · HOLD CLICK · JUMP/1s'
        },
        pillar: {
            label:      'PILLAR BOT',
            handshake:  new Uint8Array([0x03, 0x87, 0x03, 0x02, 0x05]),
            heartbeatMs: 50,
            tickMs:      50,
            jumpEvery:   60,
            slot:        3,
            info1:       'HANDSHAKE › 03 87 03 02 05',
            info2:       'BEHAVIOR › LOOK DOWN · CONTINUOUS BLOCK PLACEMENT'
        },
        multibox: {
            label:      'MULTIBOX',
            handshake:  new Uint8Array([0x03, 0x87, 0x05, 0x02, 0x06]),
            heartbeatMs: 2500,
            tickMs:      50,
            slot:        1,
            info1:       'BEHAVIOR › FORWARD RAW PACKETS BYTE-FOR-BYTE',
            info2:       'BOTS SEND EXACT COPY OF EVERY GAME PACKET'
        },
        roam: {
            label:      'ROAM BOT',
            handshake:  new Uint8Array([0x03, 0x87, 0x05, 0x02, 0x06]),
            heartbeatMs: 2500,
            tickMs:      50,
            slot:        1,
            info1:       'BEHAVIOR › SLOT 2 · SPIN · SHOOT · RANDOM WALK',
            info2:       'ERRATIC YAW · SPIN BURSTS · CHAOTIC MOVEMENT'
        },
        feed: {
            label:      'FEED',
            handshake:  new Uint8Array([0x03, 0x87, 0x03, 0x02, 0x05]),
            heartbeatMs: 2500,
            tickMs:      50,
            slot:        1,
            info1:       'BEHAVIOR › AUTO EXIT SPAWN · SPRINT FORWARD',
            info2:       'DETECTS TEAM BY Z · STOPS AT Z=±66'
        }
    };

    const MODE_ORDER = ['lag', 'pillar', 'multibox', 'roam', 'feed'];

    function applyModeUI() {
        var m = MODES[currentMode];
        var sel = document.getElementById('vbm-mode-select');
        if (sel) sel.value = currentMode;
        var desc = document.getElementById('vbm-mode-desc');
        if (desc) desc.textContent = m.info1 + '  //  ' + m.info2;
    }

    document.getElementById('vbm-mode-select').addEventListener('change', function () {
        currentMode = this.value;
        applyModeUI();
        var cls = currentMode === 'multibox' ? 'multibox'
                : currentMode === 'feed'     ? 'feed'
                : 'mode';
        log('Mode: ' + MODES[currentMode].label, cls);
    });

    applyModeUI();

    // ── State ────────────────────────────────────────────────────
    const bots = {};
    let botIdCounter  = 0;
    let totalDeployed = 0;
    let cycleEnabled  = false;

    function updateStats() {
        const vals = Object.values(bots);
        document.getElementById('vbm-active').textContent = vals.filter(b => b.alive).length;
        document.getElementById('vbm-total').textContent  = totalDeployed;
        document.getElementById('vbm-dead').textContent   = vals.filter(b => !b.alive).length;
        document.getElementById('vbm-kill').disabled      = vals.length === 0;
    }

    // ── Bot cards ────────────────────────────────────────────────
    function createCard(id) {
        const grid  = document.getElementById('vbm-bot-grid');
        const empty = grid.querySelector('.vbm-empty');
        if (empty) empty.remove();
        const card  = document.createElement('div');
        card.className = 'vbm-bot connecting';
        card.id = 'vbm-b-' + id;
        card.innerHTML =
            '<span class="vbm-bot-id">#' + String(id).padStart(2,'0') + '</span>' +
            '<span class="vbm-bot-st" id="vbm-bs-' + id + '">CONN</span>' +
            '<span class="vbm-bot-cd" id="vbm-cd-' + id + '"></span>';
        card.addEventListener('click', function () { killBot(id); });
        grid.appendChild(card);
    }

    function setCardState(id, status, cls) {
        const card = document.getElementById('vbm-b-' + id);
        const st   = document.getElementById('vbm-bs-' + id);
        if (!card) return;
        card.className   = 'vbm-bot ' + (cls || '');
        if (st) st.textContent = status;
    }

    function removeCard(id) {
        const c = document.getElementById('vbm-b-' + id);
        if (c) c.remove();
        const grid = document.getElementById('vbm-bot-grid');
        if (!grid.children.length)
            grid.innerHTML = '<div class="vbm-empty">NO BOTS DEPLOYED</div>';
    }

    // ── Create bot ───────────────────────────────────────────────
    function createBot(id, url, mode) {
        const cfg = MODES[mode];

        const bot = {
            id: id, url: url, ws: null, alive: false, seq: 0,
            mode: mode,
            yaw:   Math.random() * Math.PI * 2,
            pitch: (Math.random() - 0.5) * 1.0,
            ht: null, tt: null, killTimer: null, timerStarted: false,
            pos: null
        };

        // ── Packet builder ────────────────────────────────────────
        function buildPacket(opts) {
            opts = opts || {};
            const isSlot = (opts.slot !== undefined);
            const buf = new ArrayBuffer(isSlot ? 22 : 21);
            const dv  = new DataView(buf);
            const u8  = new Uint8Array(buf);

            dv.setUint8(0, (bot.seq / 0x100000000) >>> 0 & 0xFF);
            dv.setUint8(1, (bot.seq >>> 24) & 0xFF);
            dv.setUint8(2, (bot.seq >>> 16) & 0xFF);
            dv.setUint8(3, (bot.seq >>>  8) & 0xFF);
            dv.setUint8(4, (bot.seq >>>  0) & 0xFF);

            u8[5] = 0; u8[6] = 0; u8[7] = 0; u8[8] = 0;

            if (mode === 'pillar') {
                u8[9]  = 0xbf; u8[10] = 0xc9; u8[11] = 0x0f; u8[12] = 0xdb;  // -PI/2 look down
            } else {
                dv.setFloat32(9, bot.pitch, false);
            }

            dv.setFloat32(13, bot.yaw, false);

            u8[17] = 0x7f;
            u8[18] = 0x7f;

            if (isSlot) {
                u8[19] = 0x01;
                u8[20] = 0x00;
                u8[21] = opts.slot & 0xFF;
            } else if (opts.jump) {
                if (mode === 'pillar') {
                    u8[19] = 0x02; u8[20] = 0x03;
                } else {
                    u8[19] = 0x02; u8[20] = 0x00;
                }
            } else if (opts.place) {
                u8[19] = 0x00; u8[20] = 0x00;
            } else if (opts.click) {
                u8[19] = 0x00; u8[20] = 0x00;
            } else {
                u8[19] = 0x00; u8[20] = 0x03;
            }

            bot.seq++;
            return buf;
        }

        // ── Tick logic ────────────────────────────────────────────
        var tickCycle = 0;

        function tickLag() {
            if (!bot.ws || bot.ws.readyState !== 1) return;
            bot.yaw   += (Math.random() - 0.5) * 0.15;
            bot.pitch += (Math.random() - 0.5) * 0.1;
            if (bot.pitch >  1.5) bot.pitch =  1.5;
            if (bot.pitch < -1.5) bot.pitch = -1.5;
            tickCycle++;
            var phase = tickCycle % cfg.jumpEvery;
            if (phase === 1) {
                bot.ws.send(buildPacket({ jump: true }));
            } else {
                bot.ws.send(buildPacket({ click: true }));
            }
        }

        function tickPillar() {
            if (!bot.ws || bot.ws.readyState !== 1) return;
            bot.yaw += 0.008;
            if (bot.yaw > Math.PI * 2) bot.yaw -= Math.PI * 2;
            tickCycle++;
            var phase = tickCycle % cfg.jumpEvery;
            if (phase === 1) {
                bot.ws.send(buildPacket({ jump: true }));
            } else if (tickCycle % 2 === 0) {
                bot.ws.send(buildPacket({ place: true }));
            } else {
                bot.ws.send(buildPacket());
            }
        }

        function tickMultibox() {
            if (!bot.ws || bot.ws.readyState !== 1) return;
            if (!lastGamePacket) return;
            bot.ws.send(lastGamePacket);
        }

        // ── Roam tick ────────────────────────────────────────────
        var roamDirChange = 0;
        var roamB17 = 0x7f;
        var roamB18 = 0xfe;
        var roamJumpEvery = 18;
        var roamTick = 0;
        var roamSpinSpeed = (Math.random() < 0.5 ? -1 : 1) * 0.4;

        function tickRoam() {
            if (!bot.ws || bot.ws.readyState !== 1) return;

            roamSpinSpeed += (Math.random() - 0.5) * 0.15;
            if (roamSpinSpeed >  0.8) roamSpinSpeed =  0.8;
            if (roamSpinSpeed < -0.8) roamSpinSpeed = -0.8;
            if (Math.random() < 0.02) roamSpinSpeed = -roamSpinSpeed;
            if (Math.abs(roamSpinSpeed) < 0.2) {
                roamSpinSpeed = (roamSpinSpeed < 0 ? -1 : 1) * 0.2;
            }

            bot.yaw += roamSpinSpeed;
            bot.pitch = Math.sin(roamTick * 0.1) * 1.3
                      + (Math.random() - 0.5) * 0.2;

            if (bot.yaw > Math.PI * 4)  bot.yaw -= Math.PI * 4;
            if (bot.yaw < -Math.PI * 4) bot.yaw += Math.PI * 4;

            roamDirChange--;
            if (roamDirChange <= 0) {
                roamDirChange = 15 + Math.floor(Math.random() * 35);
                var dirs = [
                    [0x7f, 0xfe],  // W
                    [0x7f, 0x00],  // S
                    [0xfe, 0x7f],  // A
                    [0x00, 0x7f],  // D
                    [0xfe, 0xfe],  // W+A
                    [0x00, 0xfe],  // W+D
                    [0xfe, 0x00],  // S+A
                    [0x00, 0x00],  // S+D
                ];
                var pick = dirs[Math.floor(Math.random() * dirs.length)];
                roamB17 = pick[0];
                roamB18 = pick[1];
            }

            roamTick++;

            var buf = new ArrayBuffer(21);
            var dv  = new DataView(buf);
            var u8  = new Uint8Array(buf);

            dv.setUint8(0, (bot.seq / 0x100000000) >>> 0 & 0xFF);
            dv.setUint8(1, (bot.seq >>> 24) & 0xFF);
            dv.setUint8(2, (bot.seq >>> 16) & 0xFF);
            dv.setUint8(3, (bot.seq >>>  8) & 0xFF);
            dv.setUint8(4, (bot.seq >>>  0) & 0xFF);
            bot.seq++;

            u8[5] = 0; u8[6] = 0; u8[7] = 0; u8[8] = 0;
            dv.setFloat32(9,  bot.pitch, false);
            dv.setFloat32(13, bot.yaw,   false);

            u8[17] = roamB17;
            u8[18] = roamB18;

            if (roamTick % roamJumpEvery === 0) {
                u8[19] = 0x02; u8[20] = 0x03;
            } else if (roamTick % 2 === 0) {
                u8[19] = 0x00; u8[20] = 0x00;
            } else {
                u8[19] = 0x00; u8[20] = 0x03;
            }

            bot.ws.send(buf);
        }

        // ── Feed tick ────────────────────────────────────────────
        // Bots already face the right way at spawn — DO NOT touch yaw/pitch.
        // Steer by strafing: if door is to our left, hold A; to our right,
        // hold D; lined up, just W. Sprint forward the whole time.
        // Stop at z=±66 (just past the door, before pushing into combat).
        //
        // Spawn geometry:
        //   Red  team: z ∈ [-115, -83],  doors at z = -83
        //   Blue team: z ∈ [  83, 116],  doors at z = +83
        //   Doors at x ≈ ±12.5
        var feedTeam      = null;
        var feedDoor      = null;
        var feedPhase     = 'wait';     // 'wait' | 'navigate' | 'sprint' | 'stop'
        var feedLastPos   = null;
        var feedStuckCnt  = 0;
        var feedStuckStrafe = 0;
        var feedStuckEnd  = 0;
        var feedTick      = 0;

        function pickDoor(px, pz) {
            if (pz < 0) {
                feedTeam = 'red';
                feedDoor = { x: (px < 0) ? -12.5 : 12.5, z: -83 };
            } else {
                feedTeam = 'blue';
                feedDoor = { x: (px < 0) ? -12.5 : 12.5, z: 83 };
            }
        }

        function tickFeed() {
            if (!bot.ws || bot.ws.readyState !== 1) return;

            if (!bot.pos) {
                bot.ws.send(buildPacket()); // idle keep-alive while waiting for pos
                return;
            }

            if (feedPhase === 'wait') {
                pickDoor(bot.pos.x, bot.pos.z);
                feedPhase = 'navigate';
                feedLastPos = { x: bot.pos.x, z: bot.pos.z };
                log('Bot #' + String(id).padStart(2,'0') + ' team=' + feedTeam +
                    ' pos=(' + bot.pos.x.toFixed(1) + ',' + bot.pos.z.toFixed(1) +
                    ') door=(' + feedDoor.x + ',' + feedDoor.z + ')', 'feed');
            }

            feedTick++;

            // ── Stuck detection (every 10 ticks ≈ 500ms) ────────
            if (feedTick % 10 === 0) {
                var movedX = bot.pos.x - feedLastPos.x;
                var movedZ = bot.pos.z - feedLastPos.z;
                var moved  = Math.sqrt(movedX*movedX + movedZ*movedZ);

                if (moved < 0.5) {
                    feedStuckCnt++;
                    if (feedStuckCnt >= 2 && feedStuckStrafe === 0) {
                        feedStuckStrafe = (Math.random() < 0.5) ? -1 : 1;
                        feedStuckEnd = feedTick + 15;
                        log('Bot #' + String(id).padStart(2,'0') + ' stuck — strafe ' +
                            (feedStuckStrafe < 0 ? 'A' : 'D'), 'feed');
                    }
                } else {
                    feedStuckCnt = 0;
                }
                feedLastPos = { x: bot.pos.x, z: bot.pos.z };
            }

            if (feedStuckStrafe !== 0 && feedTick >= feedStuckEnd) {
                feedStuckStrafe = 0;
                feedStuckCnt  = 0;
            }

            // ── Crossed through door? Switch to plain sprint ────
            if (feedPhase !== 'sprint' && feedPhase !== 'stop') {
                var crossedZ = (feedTeam === 'red')
                    ? (bot.pos.z > feedDoor.z + 2)
                    : (bot.pos.z < feedDoor.z - 2);
                if (crossedZ) {
                    feedPhase = 'sprint';
                    log('Bot #' + String(id).padStart(2,'0') + ' through door, sprinting', 'feed');
                }
            }

            // ── Stop at z = ±66 ─────────────────────────────────
            var stopZ = (feedTeam === 'red') ? -66 : 66;
            var reachedStop = (feedTeam === 'red')
                ? (bot.pos.z >= stopZ)
                : (bot.pos.z <= stopZ);
            if (reachedStop && feedPhase !== 'stop') {
                feedPhase = 'stop';
                log('Bot #' + String(id).padStart(2,'0') + ' reached z=' +
                    bot.pos.z.toFixed(1) + ' — stopping', 'feed');
            }

            // If stopped, send idle keep-alive and return
            if (feedPhase === 'stop') {
                bot.ws.send(buildPacket());
                return;
            }

            // ── Pick strafe direction ───────────────────────────
            // Stuck strafe takes priority. Otherwise steer toward door X.
            // Mapping:
            //   Red  facing +Z: door at +X is to the LEFT  (press A = 0xfe)
            //                   door at -X is to the RIGHT (press D = 0x00)
            //   Blue facing -Z: door at +X is to the RIGHT (press D)
            //                   door at -X is to the LEFT  (press A)
            var b17 = 0x7f;

            if (feedStuckStrafe !== 0) {
                b17 = (feedStuckStrafe < 0) ? 0xfe : 0x00;
            } else if (feedPhase === 'navigate') {
                var dx = feedDoor.x - bot.pos.x;
                if (Math.abs(dx) > 0.8) {
                    var dxSign = (dx > 0) ? 1 : -1;
                    if (feedTeam === 'red') {
                        b17 = (dxSign > 0) ? 0xfe : 0x00;
                    } else {
                        b17 = (dxSign > 0) ? 0x00 : 0xfe;
                    }
                }
            }

            // ── Build packet (no yaw/pitch writes — leave as 0) ─
            var buf = new ArrayBuffer(21);
            var dv  = new DataView(buf);
            var u8  = new Uint8Array(buf);

            dv.setUint8(0, (bot.seq / 0x100000000) >>> 0 & 0xFF);
            dv.setUint8(1, (bot.seq >>> 24) & 0xFF);
            dv.setUint8(2, (bot.seq >>> 16) & 0xFF);
            dv.setUint8(3, (bot.seq >>>  8) & 0xFF);
            dv.setUint8(4, (bot.seq >>>  0) & 0xFF);
            bot.seq++;

            u8[5] = 0; u8[6] = 0; u8[7] = 0; u8[8] = 0;
            // bytes 9-16 (pitch + yaw) left at 0

            u8[17] = b17;
            u8[18] = 0xfe;   // W
            u8[19] = 0x00;
            u8[20] = 0x10;   // SHIFT (sprint)

            bot.ws.send(buf);
        }

        const tick = mode === 'pillar'   ? tickPillar
                   : mode === 'multibox' ? tickMultibox
                   : mode === 'roam'     ? tickRoam
                   : mode === 'feed'     ? tickFeed
                   :                       tickLag;

        // ── WebSocket ─────────────────────────────────────────────
        try {
            bot.ws = new WebSocket(url);
            bot.ws.binaryType = 'arraybuffer';
            bot.ws._isBot = true;
        } catch(e) {
            log('Bot #' + id + ' WS error: ' + e.message, 'error');
            setCardState(id, 'ERR', 'dead');
            return bot;
        }

        bot.ws.onopen = function () {
            bot.alive = true;
            bot.seq   = 0;
            bot.ws.send(cfg.handshake.buffer);
            setCardState(id, 'LIVE', '');
            log('Bot #' + String(id).padStart(2,'0') + ' connected [' + cfg.label + ']', 'success');

            bot.ht = setInterval(function () {
                if (bot.ws && bot.ws.readyState === 1)
                    bot.ws.send(new Uint8Array([0x06]).buffer);
            }, cfg.heartbeatMs);

            setTimeout(function () { bot.tt = setInterval(tick, cfg.tickMs); }, 600);
            updateStats();
        };

        bot.ws.onmessage = function (e) {
            if (!(e.data instanceof ArrayBuffer)) return;

            // Parse position from incoming packets (op 0x01, len 32 or 112,
            // BE float32 at offsets 8/12/16). Runs every message.
            var u8 = new Uint8Array(e.data);
            if (u8[0] === 0x01 && (e.data.byteLength === 32 || e.data.byteLength === 112)) {
                var dv = new DataView(e.data);
                bot.pos = {
                    x: dv.getFloat32(8,  false),
                    y: dv.getFloat32(12, false),
                    z: dv.getFloat32(16, false),
                    t: performance.now()
                };
            }

            if (bot.timerStarted) return;
            bot.timerStarted = true;

            bot.ws.send(buildPacket({ slot: cfg.slot }));

            var secsLeft = Math.max(1, parseInt(document.getElementById('vbm-timer').value) || 35);
            log('Bot #' + String(id).padStart(2,'0') + ' joined — ' + secsLeft + 's timer', 'success');

            var cdEl = function () { return document.getElementById('vbm-cd-' + id); };
            if (cdEl()) cdEl().textContent = secsLeft + 's';

            bot.killTimer = setInterval(function () {
                secsLeft--;
                var el = cdEl();
                if (el) el.textContent = secsLeft > 0 ? secsLeft + 's' : 'BYE';
                if (secsLeft <= 0) {
                    clearInterval(bot.killTimer);
                    killBot(id);
                }
            }, 1000);
        };

        bot.ws.onerror = function () {
            log('Bot #' + String(id).padStart(2,'0') + ' socket error', 'error');
        };

        bot.ws.onclose = function (e) {
            bot.alive = false;
            clearInterval(bot.ht);
            clearInterval(bot.tt);
            setCardState(id, 'DEAD', 'dead');
            log('Bot #' + String(id).padStart(2,'0') + ' closed (' + e.code + ')', 'warn');
            updateStats();
        };

        bot.kill = function () {
            clearInterval(bot.ht);
            clearInterval(bot.tt);
            clearInterval(bot.killTimer);
            if (bot.ws) bot.ws.close();
            bot.alive = false;
        };

        return bot;
    }

    // ── Deploy one bot ───────────────────────────────────────────
    function deployBot(url, mode) {
        var id = ++botIdCounter;
        totalDeployed++;
        createCard(id);
        bots[id] = createBot(id, url, mode || currentMode);
        updateStats();
    }

    // ── Kill one bot ─────────────────────────────────────────────
    function killBot(id) {
        if (!bots[id]) return;
        bots[id].kill();
        log('Bot #' + String(id).padStart(2,'0') + ' left', 'warn');
        delete bots[id];
        removeCard(id);
        updateStats();

        if (cycleEnabled) {
            var url = document.getElementById('vbm-url').value.trim();
            if (url.startsWith('wss://')) {
                log('Cycle: redeploying [' + MODES[currentMode].label + ']...', 'info');
                setTimeout(function () { deployBot(url, currentMode); }, 500);
            }
        }
    }

    // ── Deploy button ─────────────────────────────────────────────
    document.getElementById('vbm-deploy').addEventListener('click', function () {
        var url   = document.getElementById('vbm-url').value.trim();
        var count = Math.max(1, Math.min(50, parseInt(document.getElementById('vbm-count').value) || 1));
        if (!url.startsWith('wss://')) { log('URL must start with wss://', 'error'); return; }
        log('Deploying ' + count + ' bot(s) in ' + MODES[currentMode].label + ' mode', 'info');
        for (var i = 0; i < count; i++) {
            (function (delay, m) {
                setTimeout(function () { deployBot(url, m); }, delay);
            })(i * 250, currentMode);
        }
    });

    // ── Kill all button ───────────────────────────────────────────
    document.getElementById('vbm-kill').addEventListener('click', function () {
        var ids = Object.keys(bots);
        if (!ids.length) return;
        log('Force killing all ' + ids.length + ' bot(s)', 'error');
        ids.forEach(function (id) { bots[id].kill(); removeCard(id); delete bots[id]; });
        updateStats();
    });

    // ── Cycle checkbox ────────────────────────────────────────────
    document.getElementById('vbm-cycle-row').addEventListener('click', function () {
        cycleEnabled = !cycleEnabled;
        var row = document.getElementById('vbm-cycle-row');
        var box = document.getElementById('vbm-cycle-box');
        if (cycleEnabled) { row.classList.add('on'); box.textContent = 'X'; }
        else { row.classList.remove('on'); box.textContent = ''; }
        log(cycleEnabled ? 'Cycle ON' : 'Cycle OFF', cycleEnabled ? 'success' : 'warn');
    });

    log('VBM v5.7.2 ready.', 'success'); applyModeUI();
})();
