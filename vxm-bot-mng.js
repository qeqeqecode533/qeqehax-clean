// ==UserScript==
// @name         Voxiom Bot Manager — Protocol Corrected
// @namespace    http://tampermonkey.net/
// @version      6.0.0
// @description  BSG CTG LAG + Pillar Bot + Farm + Swarm — corrected packet protocol from sniffer analysis
// @author       Claude
// @match        *://voxiom.io/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    // ══════════════════════════════════════════════════════════════
    // ── Swarm: hook main game WebSocket BEFORE anything loads ────
    // ══════════════════════════════════════════════════════════════
    const swarmState = { mainSocket: null, listeners: [] };
    const _OrigWebSocket = window.WebSocket;

    window.WebSocket = function (...args) {
        const ws = new _OrigWebSocket(...args);
        if (args[0] && typeof args[0] === 'string' && args[0].includes('voxiom')) {
            console.log('[BotMgr] Main game WebSocket detected:', args[0]);
            swarmState.mainSocket = ws;
            const origSend = ws.send.bind(ws);
            ws.send = function (data) {
                if (data instanceof ArrayBuffer && swarmState.listeners.length > 0) {
                    const copy = data.slice(0);
                    for (let i = swarmState.listeners.length - 1; i >= 0; i--) {
                        const entry = swarmState.listeners[i];
                        if (entry.ws.readyState === 1) {
                            if (entry.delayMs <= 0) {
                                try { entry.ws.send(copy); } catch(e) {}
                            } else {
                                (function(tw, buf, ms) {
                                    setTimeout(function() {
                                        if (tw.readyState === 1) try { tw.send(buf); } catch(e) {}
                                    }, ms);
                                })(entry.ws, copy, entry.delayMs);
                            }
                        } else if (entry.ws.readyState > 1) {
                            swarmState.listeners.splice(i, 1);
                        }
                    }
                }
                return origSend(data);
            };
        }
        return ws;
    };
    Object.assign(window.WebSocket, _OrigWebSocket);
    window.WebSocket.prototype = _OrigWebSocket.prototype;

    // ══════════════════════════════════════════════════════════════
    // ── Wait for DOM then build UI ──────────────────────────────
    // ══════════════════════════════════════════════════════════════
    function initUI() {

    // ── Styles (unchanged from v5.1) ────────────────────────────
    const style = document.createElement('style');
    style.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Orbitron:wght@700;900&display=swap');
        #vbm-panel{position:fixed;top:20px;right:20px;width:360px;background:#060b14;border:1px solid #0f2040;border-radius:3px;z-index:999999;font-family:'Share Tech Mono',monospace;box-shadow:0 0 40px rgba(0,0,0,0.8),0 0 20px rgba(0,212,255,0.05);user-select:none;transition:border-color .3s}
        #vbm-panel.mode-pillar{border-color:#2a0f40;box-shadow:0 0 40px rgba(0,0,0,0.8),0 0 20px rgba(180,0,255,0.07)}
        #vbm-panel.mode-farm{border-color:#0f4020;box-shadow:0 0 40px rgba(0,0,0,0.8),0 0 20px rgba(0,255,136,0.07)}
        #vbm-panel.mode-swarm{border-color:#40200f;box-shadow:0 0 40px rgba(0,0,0,0.8),0 0 20px rgba(255,136,0,0.07)}
        #vbm-panel::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,#00d4ff,transparent);opacity:.6;transition:background .3s}
        #vbm-panel.mode-pillar::before{background:linear-gradient(90deg,transparent,#b400ff,transparent)}
        #vbm-panel.mode-farm::before{background:linear-gradient(90deg,transparent,#00ff88,transparent)}
        #vbm-panel.mode-swarm::before{background:linear-gradient(90deg,transparent,#ff8800,transparent)}
        #vbm-header{padding:10px 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #0f2040;cursor:move}
        #vbm-title{font-family:'Orbitron',monospace;font-size:11px;font-weight:900;letter-spacing:.2em;color:#00d4ff;text-shadow:0 0 10px rgba(0,212,255,0.5);transition:color .3s,text-shadow .3s}
        #vbm-panel.mode-pillar #vbm-title{color:#b400ff;text-shadow:0 0 10px rgba(180,0,255,0.5)}
        #vbm-panel.mode-farm #vbm-title{color:#00ff88;text-shadow:0 0 10px rgba(0,255,136,0.5)}
        #vbm-panel.mode-swarm #vbm-title{color:#ff8800;text-shadow:0 0 10px rgba(255,136,0,0.5)}
        #vbm-title span{color:#ff3c6e}
        #vbm-header-right{display:flex;align-items:center;gap:8px}
        #vbm-toggle{background:none;border:none;color:#3a5275;cursor:pointer;font-size:14px;padding:0 4px;line-height:1;font-family:monospace}
        #vbm-toggle:hover{color:#00d4ff}
        #vbm-mode-select{padding:3px 6px;border-radius:2px;cursor:pointer;font-family:'Share Tech Mono',monospace;font-size:9px;letter-spacing:.1em;text-transform:uppercase;border:1px solid #00d4ff;color:#00d4ff;background:#060b14;outline:none;transition:all .2s}
        #vbm-mode-select option{background:#060b14;color:#00d4ff;font-family:'Share Tech Mono',monospace}
        #vbm-panel.mode-pillar #vbm-mode-select{border-color:#b400ff;color:#b400ff}
        #vbm-panel.mode-farm #vbm-mode-select{border-color:#00ff88;color:#00ff88}
        #vbm-panel.mode-swarm #vbm-mode-select{border-color:#ff8800;color:#ff8800}
        #vbm-body{padding:14px}#vbm-body.collapsed{display:none}
        .vbm-label{font-size:9px;letter-spacing:.3em;color:#3a5275;text-transform:uppercase;margin-bottom:5px;display:block}
        .vbm-field{margin-bottom:12px}
        .vbm-input{width:100%;background:rgba(0,212,255,0.03);border:1px solid #0f2040;border-radius:2px;padding:8px 10px;color:#00d4ff;font-family:'Share Tech Mono',monospace;font-size:11px;outline:none;box-sizing:border-box;transition:border-color .3s,color .3s}
        #vbm-panel.mode-pillar .vbm-input{color:#b400ff;background:rgba(180,0,255,0.03)}
        #vbm-panel.mode-farm .vbm-input{color:#00ff88;background:rgba(0,255,136,0.03)}
        #vbm-panel.mode-swarm .vbm-input{color:#ff8800;background:rgba(255,136,0,0.03)}
        .vbm-input:focus{border-color:#00d4ff;box-shadow:0 0 10px rgba(0,212,255,0.2)}
        .vbm-input::placeholder{color:#3a5275}
        .vbm-row{display:flex;gap:8px;margin-bottom:4px}.vbm-sublabels{display:flex;gap:8px;margin-bottom:10px}
        .vbm-sublabel{width:70px;text-align:center;font-size:8px;letter-spacing:.15em;color:#3a5275;flex-shrink:0}
        .vbm-count{width:70px;background:rgba(0,255,136,0.03);border:1px solid #0f2040;border-radius:2px;padding:8px 10px;color:#00ff88;font-family:'Orbitron',monospace;font-size:14px;font-weight:700;outline:none;text-align:center;flex-shrink:0}
        .vbm-count:focus{border-color:#00ff88}
        .vbm-timer-input{width:70px;background:rgba(255,170,0,0.03);border:1px solid #3a2800;border-radius:2px;padding:8px 10px;color:#ffaa00;font-family:'Orbitron',monospace;font-size:14px;font-weight:700;outline:none;text-align:center;flex-shrink:0}
        .vbm-timer-input:focus{border-color:#ffaa00}
        .vbm-btn{flex:1;padding:9px 12px;border:1px solid;border-radius:2px;font-family:'Share Tech Mono',monospace;font-size:10px;letter-spacing:.15em;text-transform:uppercase;cursor:pointer;background:transparent;transition:all .15s}
        .vbm-deploy{border-color:#00ff88;color:#00ff88}.vbm-deploy:hover{background:rgba(0,255,136,0.08);box-shadow:0 0 15px rgba(0,255,136,0.2)}
        .vbm-kill{border-color:#ff3c6e;color:#ff3c6e}.vbm-kill:hover{background:rgba(255,60,110,0.08);box-shadow:0 0 15px rgba(255,60,110,0.2)}
        .vbm-kill:disabled{opacity:.3;cursor:not-allowed}
        .vbm-cycle-row{display:flex;align-items:center;margin-bottom:12px}
        .vbm-cycle-label{display:flex;align-items:center;gap:8px;cursor:pointer;font-size:10px;letter-spacing:.2em;color:#3a5275;text-transform:uppercase}
        .vbm-cycle-label input[type="checkbox"]{appearance:none;width:14px;height:14px;border:1px solid #3a5275;border-radius:2px;background:transparent;cursor:pointer;position:relative;flex-shrink:0}
        .vbm-cycle-label input[type="checkbox"]:checked{border-color:#00ff88;background:rgba(0,255,136,0.15)}
        .vbm-cycle-label input[type="checkbox"]:checked::after{content:'v';position:absolute;top:-2px;left:1px;font-size:11px;color:#00ff88}
        .vbm-cycle-label input[type="checkbox"]:checked ~ .vbm-cycle-text{color:#00ff88}
        #vbm-mode-info{background:rgba(0,212,255,0.04);border:1px solid #0f2040;border-radius:2px;padding:6px 10px;margin-bottom:12px;font-size:8px;letter-spacing:.15em;color:#3a5275;line-height:1.8;transition:background .3s,border-color .3s}
        #vbm-mode-info span{color:#00d4ff}
        #vbm-panel.mode-pillar #vbm-mode-info{background:rgba(180,0,255,0.04);border-color:#2a0f40}
        #vbm-panel.mode-pillar #vbm-mode-info span{color:#b400ff}
        #vbm-panel.mode-farm #vbm-mode-info{background:rgba(0,255,136,0.04);border-color:#0f4020}
        #vbm-panel.mode-farm #vbm-mode-info span{color:#00ff88}
        #vbm-panel.mode-swarm #vbm-mode-info{background:rgba(255,136,0,0.04);border-color:#40200f}
        #vbm-panel.mode-swarm #vbm-mode-info span{color:#ff8800}
        .vbm-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px}
        .vbm-stat{background:rgba(0,212,255,0.03);border:1px solid #0f2040;border-radius:2px;padding:8px 6px;text-align:center}
        .vbm-stat-val{font-family:'Orbitron',monospace;font-size:16px;font-weight:700;display:block;color:#00d4ff}
        .vbm-stat-val.g{color:#00ff88}.vbm-stat-val.r{color:#ff3c6e}
        .vbm-stat-lbl{font-size:8px;letter-spacing:.2em;color:#3a5275;display:block;margin-top:2px}
        #vbm-bot-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(55px,1fr));gap:5px;max-height:120px;overflow-y:auto;margin-bottom:10px;scrollbar-width:thin;scrollbar-color:#0f2040 transparent}
        .vbm-bot{background:rgba(0,255,136,0.05);border:1px solid rgba(0,255,136,0.2);border-radius:2px;padding:6px 4px;text-align:center;font-size:9px;color:#00ff88;cursor:pointer;position:relative;transition:all .15s}
        .vbm-bot:hover{background:rgba(255,60,110,0.08);border-color:rgba(255,60,110,0.3);color:#ff3c6e}
        .vbm-bot.connecting{color:#00d4ff;border-color:rgba(0,212,255,0.2);background:rgba(0,212,255,0.04)}
        .vbm-bot.dead{color:#ff3c6e;border-color:rgba(255,60,110,0.2);opacity:.5}
        .vbm-bot.swarm{color:#ff8800;border-color:rgba(255,136,0,0.3);background:rgba(255,136,0,0.05)}
        .vbm-bot-id{font-family:'Orbitron',monospace;font-size:11px;font-weight:700;display:block}
        .vbm-bot-st{font-size:7px;letter-spacing:.1em;color:#3a5275;display:block}
        .vbm-bot-cd{font-size:7px;color:#ffaa00;display:block}
        .vbm-empty{grid-column:1/-1;text-align:center;padding:16px;color:#3a5275;font-size:9px;letter-spacing:.3em}
        #vbm-log{height:90px;overflow-y:auto;font-size:7px;line-height:1.7;color:#3a5275;border-top:1px solid #0f2040;padding-top:8px;scrollbar-width:thin;scrollbar-color:#0f2040 transparent}
        .vbm-li.info{color:#00d4ff}.vbm-li.success{color:#00ff88}.vbm-li.error{color:#ff3c6e}.vbm-li.warn{color:#ffaa00}.vbm-li.mode{color:#b400ff}.vbm-li.swarm{color:#ff8800}
        #vbm-spread-row{display:none;align-items:center;gap:8px;margin-bottom:12px}
        #vbm-panel.mode-swarm #vbm-spread-row{display:flex}
        #vbm-spread-slider{flex:1;accent-color:#ff8800;cursor:pointer}
        #vbm-spread-val{font-family:'Orbitron',monospace;font-size:12px;font-weight:700;color:#ff8800;min-width:48px;text-align:right}
    `;
    document.head.appendChild(style);

    // ── HTML (unchanged) ────────────────────────────────────────
    const panel = document.createElement('div');
    panel.id = 'vbm-panel';
    panel.innerHTML = `
        <div id="vbm-header">
            <div id="vbm-title">VOXIOM <span>BOT</span> MGR</div>
            <div id="vbm-header-right">
                <select id="vbm-mode-select">
                    <option value="lag">BSG CTG LAG</option>
                    <option value="pillar">PILLAR BOT</option>
                    <option value="farm">FARM</option>
                    <option value="swarm">SWARM</option>
                </select>
                <button id="vbm-toggle">&#8722;</button>
            </div>
        </div>
        <div id="vbm-body">
            <div class="vbm-field">
                <span class="vbm-label">Server URL</span>
                <input class="vbm-input" id="vbm-url" type="text" value="wss://game-server-1234.voxiom.io:443" placeholder="wss://game-server-XXXXX.voxiom.io:443" />
            </div>
            <div class="vbm-row">
                <input class="vbm-count" id="vbm-count" type="number" min="1" max="100" value="20" title="Bot count">
                <input class="vbm-timer-input" id="vbm-timer" type="number" min="1" max="3600" value="30" title="Seconds per bot">
                <button class="vbm-btn vbm-deploy" id="vbm-deploy">DEPLOY</button>
                <button class="vbm-btn vbm-kill" id="vbm-kill" disabled>KILL ALL</button>
            </div>
            <div class="vbm-sublabels"><span class="vbm-sublabel">BOTS</span><span class="vbm-sublabel">SECS/BOT</span></div>
            <div class="vbm-cycle-row">
                <label class="vbm-cycle-label">
                    <input type="checkbox" id="vbm-cycle">
                    <span class="vbm-cycle-text">CYCLE <span class="vbm-cycle-ind" id="vbm-cycle-ind"></span></span>
                </label>
            </div>
            <div id="vbm-spread-row">
                <span class="vbm-label" style="margin-bottom:0">SPREAD</span>
                <input type="range" id="vbm-spread-slider" min="0" max="200" value="100" step="5">
                <span id="vbm-spread-val">100ms</span>
            </div>
            <div id="vbm-mode-info"><span id="vbm-mode-line-1"></span><br><span id="vbm-mode-line-2"></span></div>
            <div class="vbm-stats">
                <div class="vbm-stat"><span class="vbm-stat-val g" id="vbm-active">0</span><span class="vbm-stat-lbl">ACTIVE</span></div>
                <div class="vbm-stat"><span class="vbm-stat-val" id="vbm-total">0</span><span class="vbm-stat-lbl">TOTAL</span></div>
                <div class="vbm-stat"><span class="vbm-stat-val r" id="vbm-dead">0</span><span class="vbm-stat-lbl">DEAD</span></div>
            </div>
            <div id="vbm-bot-grid"><div class="vbm-empty">NO BOTS DEPLOYED</div></div>
            <div id="vbm-log"></div>
        </div>`;
    document.body.appendChild(panel);

    document.getElementById('vbm-spread-slider').addEventListener('input', function () {
        document.getElementById('vbm-spread-val').textContent = this.value + 'ms';
    });

    // ── Drag ─────────────────────────────────────────────────
    let dragging = false, ox = 0, oy = 0;
    panel.querySelector('#vbm-header').addEventListener('mousedown', e => {
        if (e.target.id === 'vbm-toggle' || e.target.id === 'vbm-mode-select') return;
        dragging = true; ox = e.clientX - panel.offsetLeft; oy = e.clientY - panel.offsetTop;
    });
    document.addEventListener('mousemove', e => { if (!dragging) return; panel.style.left = (e.clientX-ox)+'px'; panel.style.top = (e.clientY-oy)+'px'; panel.style.right = 'auto'; });
    document.addEventListener('mouseup', () => { dragging = false; });

    // ── Collapse ─────────────────────────────────────────────
    let collapsed = false;
    document.getElementById('vbm-toggle').addEventListener('click', () => {
        collapsed = !collapsed;
        document.getElementById('vbm-body').className = collapsed ? 'collapsed' : '';
        document.getElementById('vbm-toggle').textContent = collapsed ? '+' : '\u2212';
    });

    // ── Log ──────────────────────────────────────────────────
    function log(msg, type) {
        type = type || 'info';
        var el = document.getElementById('vbm-log'), line = document.createElement('div');
        line.className = 'vbm-li ' + type;
        line.textContent = '[' + new Date().toTimeString().slice(0,8) + '] ' + msg;
        el.appendChild(line); el.scrollTop = el.scrollHeight;
        while (el.children.length > 150) el.removeChild(el.firstChild);
    }

    // ══════════════════════════════════════════════════════════════
    // ── Protocol constants (from sniffer analysis) ──────────────
    // ══════════════════════════════════════════════════════════════
    // Action bitmask bits (byte 20 of outgoing tick)
    var ACT_JUMP   = 0x01;
    var ACT_SHOOT  = 0x02;
    var ACT_AIM    = 0x04;
    var ACT_CROUCH = 0x08;
    var ACT_SPRINT = 0x10;
    var ACT_RELOAD = 0x20;
    var ACT_DROP   = 0x40;

    // Weapon slots: 0=shovel, 1=main weapon, 2=secondary weapon, 3=blocks (with full loadout)
    var WEAPON_SLOTS = [1, 2];  // main + secondary
    var BLOCK_SLOT   = 3;       // blocks (assumes both weapons equipped)

    // ── Mode config ──────────────────────────────────────────
    let currentMode = 'lag';

    const MODES = {
        farm: {
            label: 'FARM', handshake: new Uint8Array([0x03, 0x87, 0x05, 0x02, 0x06]),
            heartbeatMs: 2500, noTick: true,
            info1: 'HANDSHAKE \u203a 03 87 05 02 06',
            info2: 'BEHAVIOR \u203a IDLE \u00b7 NO PACKETS SENT'
        },
        lag: {
            label: 'BSG CTG LAG', handshake: new Uint8Array([0x03, 0x87, 0x05, 0x02, 0x06]),
            heartbeatMs: 2500, tickMs: 50, jumpEvery: 20,
            info1: 'HANDSHAKE \u203a 03 87 05 02 06',
            info2: 'BEHAVIOR \u203a SHOOT \u00b7 DRIFT AIM \u00b7 JUMP/1s \u00b7 RANDOM LOADOUT'
        },
        pillar: {
            label: 'PILLAR BOT', handshake: new Uint8Array([0x03, 0x87, 0x03, 0x02, 0x05]),
            heartbeatMs: 50, tickMs: 50, placeEvery: 8,
            info1: 'HANDSHAKE \u203a 03 87 03 02 05',
            info2: 'BEHAVIOR \u203a LOOK DOWN \u00b7 HOLD JUMP \u00b7 PLACE BLOCK/400ms'
        },
        swarm: {
            label: 'SWARM', handshake: new Uint8Array([0x03, 0x87, 0x01, 0x00, 0x06]),
            heartbeatMs: null, noTick: true,
            info1: 'HANDSHAKE \u203a 03 87 01 00 06',
            info2: 'BEHAVIOR \u203a RELAYS ALL PACKETS \u00b7 PER-BOT DELAY'
        }
    };

    function applyModeUI() {
        panel.classList.remove('mode-pillar', 'mode-farm', 'mode-swarm');
        if (currentMode === 'pillar') panel.classList.add('mode-pillar');
        if (currentMode === 'farm')   panel.classList.add('mode-farm');
        if (currentMode === 'swarm')  panel.classList.add('mode-swarm');
        document.getElementById('vbm-mode-line-1').textContent = MODES[currentMode].info1;
        document.getElementById('vbm-mode-line-2').textContent = MODES[currentMode].info2;
    }
    document.getElementById('vbm-mode-select').addEventListener('change', function () {
        currentMode = this.value; applyModeUI();
        log('Switched to ' + MODES[currentMode].label, currentMode === 'swarm' ? 'swarm' : 'mode');
    });
    applyModeUI();

    // ── State ────────────────────────────────────────────────
    const bots = {};
    let botIdCounter = 0, totalDeployed = 0, cycleEnabled = false;

    function updateStats() {
        var vals = Object.values(bots);
        document.getElementById('vbm-active').textContent = vals.filter(b => b.alive).length;
        document.getElementById('vbm-total').textContent  = totalDeployed;
        document.getElementById('vbm-dead').textContent   = vals.filter(b => !b.alive).length;
        document.getElementById('vbm-kill').disabled      = vals.length === 0;
    }

    // ── Bot cards ────────────────────────────────────────────
    function createCard(id) {
        var grid = document.getElementById('vbm-bot-grid'), empty = grid.querySelector('.vbm-empty');
        if (empty) empty.remove();
        var card = document.createElement('div');
        card.className = 'vbm-bot connecting'; card.id = 'vbm-b-' + id;
        card.innerHTML = '<span class="vbm-bot-id">#' + String(id).padStart(2,'0') + '</span><span class="vbm-bot-st" id="vbm-bs-' + id + '">CONN</span><span class="vbm-bot-cd" id="vbm-cd-' + id + '"></span>';
        card.addEventListener('click', function () { killBot(id); });
        grid.appendChild(card);
    }
    function setCardState(id, status, cls) {
        var card = document.getElementById('vbm-b-' + id), st = document.getElementById('vbm-bs-' + id);
        if (!card) return; card.className = 'vbm-bot ' + (cls || '');
        if (st) st.textContent = status;
    }
    function removeCard(id) {
        var c = document.getElementById('vbm-b-' + id); if (c) c.remove();
        var grid = document.getElementById('vbm-bot-grid');
        if (!grid.children.length) grid.innerHTML = '<div class="vbm-empty">NO BOTS DEPLOYED</div>';
    }

    // ══════════════════════════════════════════════════════════════
    // ── CORRECTED Packet Builder (from sniffer protocol analysis)
    // ══════════════════════════════════════════════════════════════
    function buildPacket(bot, opts) {
        opts = opts || {};
        var isSlot = (opts.slot !== undefined);
        var buf = new ArrayBuffer(isSlot ? 22 : 21);
        var dv  = new DataView(buf);
        var u8  = new Uint8Array(buf);

        // Bytes 0-4: sequence (5 bytes big-endian)
        dv.setUint8(0, (bot.seq / 0x100000000) >>> 0 & 0xFF);
        dv.setUint8(1, (bot.seq >>> 24) & 0xFF);
        dv.setUint8(2, (bot.seq >>> 16) & 0xFF);
        dv.setUint8(3, (bot.seq >>>  8) & 0xFF);
        dv.setUint8(4, (bot.seq >>>  0) & 0xFF);

        // Bytes 5-8: zeros (padding)
        u8[5] = 0; u8[6] = 0; u8[7] = 0; u8[8] = 0;

        // Bytes 9-12: pitch (float32 BE)
        dv.setFloat32(9, bot.pitch, false);

        // Bytes 13-16: yaw (float32 BE)
        dv.setFloat32(13, bot.yaw, false);

        // Bytes 17-18: movement axes
        u8[17] = opts.moveX !== undefined ? opts.moveX : 0x7f; // 0x00=LEFT, 0x7f=STILL, 0xfe=RIGHT
        u8[18] = opts.moveZ !== undefined ? opts.moveZ : 0x7f; // 0x00=BACK, 0x7f=STILL, 0xfe=FWD

        // Byte 19: packet subtype (0x00=normal tick, 0x01=slot select)
        // Byte 20: action bitmask (for normal ticks)
        // Byte 21: slot number (for slot select only)
        if (isSlot) {
            u8[19] = 0x01;
            u8[20] = 0x00;
            u8[21] = opts.slot & 0xFF;
        } else {
            u8[19] = 0x00;
            u8[20] = opts.actions || 0x00; // action bitmask
        }

        bot.seq++;
        return buf;
    }

    // ══════════════════════════════════════════════════════════════
    // ── Create Standard Bot (lag/pillar/farm) ───────────────────
    // ══════════════════════════════════════════════════════════════
    function createBot(id, url, mode) {
        var cfg = MODES[mode];
        var bot = {
            id: id, url: url, ws: null, alive: false, seq: 0, mode: mode,
            yaw: Math.random() * Math.PI * 2,
            pitch: (Math.random() - 0.5) * 1.0,
            loadoutSlot: WEAPON_SLOTS[Math.floor(Math.random() * WEAPON_SLOTS.length)],
            ht: null, tt: null, killTimer: null, timerStarted: false
        };

        // Pillar bots use block slot instead of weapon
        if (mode === 'pillar') {
            bot.loadoutSlot = BLOCK_SLOT; // blocks slot (3 with full loadout)
            bot.pitch = -Math.PI / 2;     // look straight down — locked
        }

        var tickCycle = 0;

        // ── Tick: LAG mode ───────────────────────────────────────
        function tickLag() {
            if (!bot.ws || bot.ws.readyState !== 1) return;
            bot.yaw   += (Math.random() - 0.5) * 0.15;
            bot.pitch += (Math.random() - 0.5) * 0.1;
            if (bot.pitch >  1.5) bot.pitch =  1.5;
            if (bot.pitch < -1.5) bot.pitch = -1.5;
            tickCycle++;
            var phase = tickCycle % cfg.jumpEvery;
            if (phase === 1) {
                bot.ws.send(buildPacket(bot, { actions: ACT_JUMP | ACT_SHOOT }));
            } else {
                bot.ws.send(buildPacket(bot, { actions: ACT_SHOOT }));
            }
        }

        // ── Tick: PILLAR mode — constant jump + periodic block place ─
        function tickPillar() {
            if (!bot.ws || bot.ws.readyState !== 1) return;
            bot.yaw += 0.008;
            if (bot.yaw > Math.PI * 2) bot.yaw -= Math.PI * 2;
            tickCycle++;
            // Always jumping; add SHOOT every placeEvery ticks to place block at peak
            var actions = ACT_JUMP;
            if (tickCycle % cfg.placeEvery === 0) {
                actions |= ACT_SHOOT;
            }
            bot.ws.send(buildPacket(bot, { actions: actions }));
        }

        function tickFarm() {}

        var tick = (mode === 'pillar') ? tickPillar : (mode === 'farm') ? tickFarm : tickLag;

        // ── WebSocket ─────────────────────────────────────────
        try {
            bot.ws = new _OrigWebSocket(url);
            bot.ws.binaryType = 'arraybuffer';
        } catch(e) {
            log('Bot #' + id + ' WS error: ' + e.message, 'error');
            setCardState(id, 'ERR', 'dead'); return bot;
        }

        bot.ws.onopen = function () {
            bot.alive = true; bot.seq = 0;
            bot.ws.send(cfg.handshake.buffer);
            setCardState(id, 'LIVE', '');
            log('Bot #' + String(id).padStart(2,'0') + ' connected [' + cfg.label + '] slot=' + bot.loadoutSlot, 'success');

            bot.ht = setInterval(function () {
                if (bot.ws && bot.ws.readyState === 1) bot.ws.send(new Uint8Array([0x06]).buffer);
            }, cfg.heartbeatMs);

            if (!cfg.noTick) {
                setTimeout(function () { bot.tt = setInterval(tick, cfg.tickMs); }, 600);
            }
            updateStats();
        };

        bot.ws.onmessage = function (e) {
            if (!(e.data instanceof ArrayBuffer)) return;
            if (bot.timerStarted) return;
            bot.timerStarted = true;

            // Select weapon slot (loadout)
            bot.ws.send(buildPacket(bot, { slot: bot.loadoutSlot }));
            var slotNames = { 0: 'shovel', 1: 'main wpn', 2: 'secondary', 3: 'blocks', 4: 'slot 4' };
            log('Bot #' + String(id).padStart(2,'0') + ' equipped slot ' + bot.loadoutSlot + ' (' + (slotNames[bot.loadoutSlot] || '?') + ')', 'success');

            var secsLeft = Math.max(1, parseInt(document.getElementById('vbm-timer').value) || 35);
            log('Bot #' + String(id).padStart(2,'0') + ' joined \u2014 ' + secsLeft + 's timer', 'success');

            var cdEl = function () { return document.getElementById('vbm-cd-' + id); };
            if (cdEl()) cdEl().textContent = secsLeft + 's';

            bot.killTimer = setInterval(function () {
                secsLeft--;
                var el = cdEl();
                if (el) el.textContent = secsLeft > 0 ? secsLeft + 's' : 'BYE';
                if (secsLeft <= 0) { clearInterval(bot.killTimer); killBot(id); }
            }, 1000);
        };

        bot.ws.onerror = function () { log('Bot #' + String(id).padStart(2,'0') + ' socket error', 'error'); };

        bot.ws.onclose = function (e) {
            bot.alive = false; clearInterval(bot.ht); clearInterval(bot.tt);
            setCardState(id, 'DEAD', 'dead');
            log('Bot #' + String(id).padStart(2,'0') + ' closed (' + e.code + ')', 'warn');
            updateStats();
        };

        bot.kill = function () {
            clearInterval(bot.ht); clearInterval(bot.tt); clearInterval(bot.killTimer);
            if (bot.ws) bot.ws.close(); bot.alive = false;
        };

        return bot;
    }

    // ══════════════════════════════════════════════════════════════
    // ── Create Swarm Bot ────────────────────────────────────────
    // ══════════════════════════════════════════════════════════════
    function createSwarmBot(id, url, delayMs) {
        var bot = { id: id, url: url, ws: null, alive: false, mode: 'swarm', delayMs: delayMs, ht: null, tt: null, killTimer: null, timerStarted: false };
        var handshake = MODES.swarm.handshake;

        try {
            bot.ws = new _OrigWebSocket(url);
            bot.ws.binaryType = 'arraybuffer';
        } catch(e) {
            log('Swarm #' + id + ' WS error: ' + e.message, 'error');
            setCardState(id, 'ERR', 'dead'); return bot;
        }

        bot.ws.onopen = function () {
            bot.alive = true;
            bot.ws.send(handshake.buffer);
            setCardState(id, 'LIVE', 'swarm');
            log('Swarm #' + String(id).padStart(2,'0') + ' connected \u2014 delay ' + delayMs + 'ms', 'swarm');
            swarmState.listeners.push({ ws: bot.ws, delayMs: delayMs });
            updateStats();
        };

        bot.ws.onmessage = function (e) {
            if (!(e.data instanceof ArrayBuffer)) return;
            if (bot.timerStarted) return;
            bot.timerStarted = true;
            log('Swarm #' + String(id).padStart(2,'0') + ' joined \u2014 mirroring +' + delayMs + 'ms', 'swarm');
            var secsLeft = Math.max(1, parseInt(document.getElementById('vbm-timer').value) || 35);
            var cdEl = function () { return document.getElementById('vbm-cd-' + id); };
            if (cdEl()) cdEl().textContent = secsLeft + 's';
            bot.killTimer = setInterval(function () {
                secsLeft--;
                var el = cdEl();
                if (el) el.textContent = secsLeft > 0 ? secsLeft + 's' : 'BYE';
                if (secsLeft <= 0) { clearInterval(bot.killTimer); killBot(id); }
            }, 1000);
        };

        bot.ws.onerror = function () { log('Swarm #' + String(id).padStart(2,'0') + ' socket error', 'error'); };

        bot.ws.onclose = function (e) {
            bot.alive = false;
            for (var i = swarmState.listeners.length - 1; i >= 0; i--) {
                if (swarmState.listeners[i].ws === bot.ws) { swarmState.listeners.splice(i, 1); break; }
            }
            setCardState(id, 'DEAD', 'dead');
            log('Swarm #' + String(id).padStart(2,'0') + ' closed (' + e.code + ')', 'warn');
            updateStats();
        };

        bot.kill = function () {
            clearInterval(bot.killTimer);
            for (var i = swarmState.listeners.length - 1; i >= 0; i--) {
                if (swarmState.listeners[i].ws === bot.ws) { swarmState.listeners.splice(i, 1); break; }
            }
            if (bot.ws) bot.ws.close(); bot.alive = false;
        };

        return bot;
    }

    // ── Deploy / Kill ────────────────────────────────────────
    function deployBot(url, mode, delayMs) {
        var id = ++botIdCounter; totalDeployed++; createCard(id);
        if (mode === 'swarm') { bots[id] = createSwarmBot(id, url, delayMs || 0); }
        else { bots[id] = createBot(id, url, mode || currentMode); }
        updateStats();
    }

    function killBot(id) {
        if (!bots[id]) return;
        bots[id].kill();
        log('Bot #' + String(id).padStart(2,'0') + ' left', 'warn');
        delete bots[id]; removeCard(id); updateStats();
        if (cycleEnabled) {
            var url = document.getElementById('vbm-url').value.trim();
            if (url.startsWith('wss://')) {
                log('Cycle: redeploying [' + MODES[currentMode].label + ']...', 'info');
                var maxSpread = parseInt(document.getElementById('vbm-spread-slider').value) || 0;
                var delay = (currentMode === 'swarm') ? Math.round(Math.random() * maxSpread) : 0;
                setTimeout(function () { deployBot(url, currentMode, delay); }, 500);
            }
        }
    }

    // ── Deploy button ────────────────────────────────────────
    document.getElementById('vbm-deploy').addEventListener('click', function () {
        var url = document.getElementById('vbm-url').value.trim();
        var count = Math.max(1, Math.min(100, parseInt(document.getElementById('vbm-count').value) || 1));
        if (!url.startsWith('wss://')) { log('URL must start with wss://', 'error'); return; }
        if (currentMode === 'swarm' && !swarmState.mainSocket) {
            log('Swarm requires active game \u2014 join a match first!', 'error'); return;
        }
        var maxSpread = parseInt(document.getElementById('vbm-spread-slider').value) || 0;
        log('Deploying ' + count + ' bot(s) in ' + MODES[currentMode].label + ' mode' +
            (currentMode === 'swarm' ? ' (spread 0\u2013' + maxSpread + 'ms)' : ''),
            currentMode === 'swarm' ? 'swarm' : 'info');
        for (var i = 0; i < count; i++) {
            (function (connDelay, m, botDelay) {
                setTimeout(function () { deployBot(url, m, botDelay); }, connDelay);
            })(i * 0, currentMode,
               (currentMode === 'swarm' && count > 1) ? Math.round((i / (count - 1)) * maxSpread) : 0);
        }
    });

    // ── Kill all button ──────────────────────────────────────
    document.getElementById('vbm-kill').addEventListener('click', function () {
        var ids = Object.keys(bots); if (!ids.length) return;
        log('Force killing all ' + ids.length + ' bot(s)', 'error');
        ids.forEach(function (id) { bots[id].kill(); removeCard(id); delete bots[id]; });
        updateStats();
    });

    // ── Cycle checkbox ───────────────────────────────────────
    document.getElementById('vbm-cycle').addEventListener('change', function () {
        cycleEnabled = this.checked;
        document.getElementById('vbm-cycle-ind').textContent = cycleEnabled ? '\u25cf' : '';
        log(cycleEnabled ? 'Cycle ON' : 'Cycle OFF', cycleEnabled ? 'success' : 'warn');
    });

    log('Bot Manager v6.0 \u2014 Protocol Corrected \u2014 5 slots, random loadouts', 'success');

    } // end initUI

    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', initUI); }
    else { initUI(); }

})();
