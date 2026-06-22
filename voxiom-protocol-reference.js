#!/usr/bin/env node
// ══════════════════════════════════════════════════════════════════════════════
//
//  VOXIOM.IO WEBSOCKET PROTOCOL REFERENCE
//  Reverse-engineered from live game traffic via custom packet sniffer
//
//  This file is a runnable reference implementation. It documents every known
//  packet type, field layout, and interaction pattern in the voxiom.io game
//  protocol. Each section includes the raw byte format, a builder/parser
//  function, and usage examples.
//
//  Run:  npm install ws && node voxiom-protocol-reference.js <server-id>
//
// ══════════════════════════════════════════════════════════════════════════════

const WebSocket = require('ws');

// ╔════════════════════════════════════════════════════════════════════════════╗
// ║  1. CONNECTION                                                            ║
// ╚════════════════════════════════════════════════════════════════════════════╝
//
// The game uses a single WebSocket connection per player. The URL format:
//
//   wss://game-server-<ID>.voxiom.io:443
//
// Where <ID> is a numeric server identifier (e.g. 1234, 56789).
//
// When connecting from Node.js, set the Origin header to pass server validation:
//
//   const ws = new WebSocket(url, {
//       headers: { 'Origin': 'https://voxiom.io' },
//   });
//
// The connection lifecycle:
//
//   1. WebSocket opens
//   2. Client sends HANDSHAKE (5 bytes)
//   3. Server sends initial data (world chunks, player list, etc.)
//   4. Client sends SLOT SELECT to choose loadout
//   5. Client sends TICK packets at ~20Hz (every 50ms)
//   6. Client sends HEARTBEAT every 2500ms
//   7. Server streams world updates, player positions, events
//
// In the browser, the game calls WebSocket.prototype.send.call(ws, data)
// instead of ws.send(data). Any browser-side hooks must patch at the
// prototype level, not the instance level.

// ╔════════════════════════════════════════════════════════════════════════════╗
// ║  2. OUTGOING PACKETS (Client → Server)                                    ║
// ╚════════════════════════════════════════════════════════════════════════════╝

// ──────────────────────────────────────────────────────────────────────────────
// 2.1  HANDSHAKE (5 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
// Sent once immediately after the WebSocket opens. The bytes vary by client
// type but the format is always 5 bytes starting with 0x03:
//
//   Offset  Size  Value
//   0       1     0x03 (fixed)
//   1       1     0x87 (fixed)
//   2       1     Client type byte 1
//   3       1     Client type byte 2
//   4       1     Client type byte 3
//
// Known handshakes:
//
//   Real game client:  03 87 02 00 06
//   Bot (lag/farm):    03 87 05 02 06
//   Bot (tower):       03 87 03 02 05
//   Bot (swarm):       03 87 01 00 06
//
// The server uses the handshake to determine spawn behavior and permissions.

const HANDSHAKES = {
    client: Buffer.from([0x03, 0x87, 0x02, 0x00, 0x06]),
    lag:    Buffer.from([0x03, 0x87, 0x05, 0x02, 0x06]),
    tower:  Buffer.from([0x03, 0x87, 0x03, 0x02, 0x05]),
    swarm:  Buffer.from([0x03, 0x87, 0x01, 0x00, 0x06]),
};

// ──────────────────────────────────────────────────────────────────────────────
// 2.2  HEARTBEAT (1 byte)
// ──────────────────────────────────────────────────────────────────────────────
//
// Sent periodically to keep the connection alive. The server responds with
// HB_ACK (opcode 0x07, also 1 byte).
//
//   Offset  Size  Value
//   0       1     0x06
//
// Recommended interval: 2500ms for normal play, 50ms for tower bots (which
// need a fast keep-alive due to rapid block placement).

const HEARTBEAT = Buffer.from([0x06]);

// ──────────────────────────────────────────────────────────────────────────────
// 2.3  GAME TICK (21 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
// The primary outgoing packet. Sent at ~20Hz (every 50ms). Contains the
// player's current position, aim direction, movement, and actions.
//
//   Offset  Size  Type       Field
//   ──────  ────  ─────────  ──────────────────────────────────────────────
//   0-4     5     uint40 BE  Sequence number (incrementing counter)
//   5-8     4     float32 BE Yaw (horizontal: 0=-Z, π/2=+X, π=+Z, 3π/2=-X)
//   9-12    4     float32 BE Pitch (vertical aim: -π/2=down, 0=horizon, +π/2=up)
//   13-16   4     float32 BE Game accumulator (~24 rad/sec, NOT look direction)
//   17      1     uint8      Move X axis
//   18      1     uint8      Move Z axis
//   19      1     uint8      Packet subtype
//   20      1     uint8      Action bitmask
//   17      1     uint8      Move X axis
//   18      1     uint8      Move Z axis
//   19      1     uint8      Packet subtype
//   20      1     uint8      Action bitmask
//
// MOVEMENT ENCODING (bytes 17-18):
//
//   Value  Meaning
//   0x00   Negative direction (Left for X, Backward for Z)
//   0x7F   Stationary (center/still)
//   0xFE   Positive direction (Right for X, Forward for Z)
//
//   Movement maps to WASD keys:
//     W = moveZ 0xFE (forward)     A = moveX 0x00 (left)
//     S = moveZ 0x00 (backward)    D = moveX 0xFE (right)
//     No key = 0x7F (still)
//
// PACKET SUBTYPE (byte 19):
//
//   0x00   Normal tick (byte 20 = action bitmask)
//   0x01   Slot select (byte 20 = 0x00, byte 21 = slot index, packet = 22 bytes)
//
// ACTION BITMASK (byte 20):
//
//   Bit  Hex   Action    Game Key    Notes
//   ───  ────  ────────  ──────────  ─────────────────────────────────────
//   0    0x01  JUMP      Space       Tap or hold
//   1    0x02  SHOOT     F           Fire weapon / break block / place block
//   2    0x04  AIM       LMB / RMB   Scope / aim down sights / cycle place mode
//   3    0x08  CROUCH    C           Toggle crouch
//   4    0x10  SPRINT    Left Shift  Only effective with forward movement
//   5    0x20  RELOAD    R           Reload current weapon
//   6    0x40  DROP      G           Drop held item
//   7    0x80  (unused)  —           Never observed
//
//   Multiple actions combine: JUMP + SHOOT = 0x01 | 0x02 = 0x03
//   No action (idle) = 0x00

const ACT = {
    JUMP:   0x01,
    SHOOT:  0x02,
    AIM:    0x04,
    CROUCH: 0x08,
    SPRINT: 0x10,
    RELOAD: 0x20,
    DROP:   0x40,
};

const MOVE = {
    NEGATIVE: 0x00,  // left / backward
    STILL:    0x7F,  // stationary
    POSITIVE: 0xFE,  // right / forward
};

/**
 * Build a game tick packet.
 *
 * @param {object} state - Bot/player state with { seq, pitch, yaw }
 * @param {object} opts
 * @param {number} [opts.actions=0x00]  - Action bitmask (combine ACT.* values)
 * @param {number} [opts.moveX=0x7F]   - X-axis movement (MOVE.NEGATIVE/STILL/POSITIVE)
 * @param {number} [opts.moveZ=0x7F]   - Z-axis movement
 * @param {number} [opts.slot]         - If set, builds a 22-byte slot select packet
 * @returns {Buffer}
 */
function buildTick(state, opts = {}) {
    const isSlot = opts.slot !== undefined;
    const buf = Buffer.alloc(isSlot ? 22 : 21);

    // Sequence number (5 bytes big-endian)
    // Supports sequences up to 2^40 (~1.1 trillion)
    buf.writeUInt8(Math.floor(state.seq / 0x100000000) & 0xFF, 0);
    buf.writeUInt32BE(state.seq >>> 0, 1);

    // Yaw: float32 big-endian at bytes 5-8
    // Camera horizontal direction in radians
    // Convention: 0 = facing -Z, π/2 = facing +X, π = facing +Z, 3π/2 = facing -X
    // Derived from quaternion: atan2(2(wy+xz), 1-2(xx+yy))
    buf.writeFloatBE(state.yaw, 5);

    // Pitch: float32 big-endian at bytes 9-12
    //   -π/2 (-1.5708) = looking straight down
    //   0              = looking at horizon
    //   +π/2 (+1.5708) = looking straight up
    // Derived from quaternion: asin(2(wx-yz))
    buf.writeFloatBE(state.pitch, 9);

    // Game accumulator: float32 big-endian at bytes 13-16
    // Increases at ~24 rad/sec regardless of input. NOT the look direction.
    // The server may use this for timing or anti-cheat. Previously mistaken for yaw.
    buf.writeFloatBE(state.accum || 0, 13);

    // Movement axes
    buf.writeUInt8(opts.moveX !== undefined ? opts.moveX : MOVE.STILL, 17);
    buf.writeUInt8(opts.moveZ !== undefined ? opts.moveZ : MOVE.STILL, 18);

    if (isSlot) {
        // Slot select: subtype=0x01, actions=0x00, then slot index
        buf.writeUInt8(0x01, 19);
        buf.writeUInt8(0x00, 20);
        buf.writeUInt8(opts.slot & 0xFF, 21);
    } else {
        // Normal tick: subtype=0x00, then action bitmask
        buf.writeUInt8(0x00, 19);
        buf.writeUInt8(opts.actions || 0x00, 20);
    }

    state.seq++;
    return buf;
}

// ──────────────────────────────────────────────────────────────────────────────
// 2.4  SLOT SELECT (22 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
// A tick packet with subtype 0x01. Changes which item the player is holding.
//
//   Byte 19 = 0x01 (slot select subtype)
//   Byte 20 = 0x00 (no action bitmask)
//   Byte 21 = slot index (0-4)
//
// SLOT LAYOUT:
//
//   Slot  Contents
//   ────  ─────────────────────────────────────────────────────────
//   0     Shovel (always present)
//   1     Main weapon (if equipped; otherwise blocks shift here)
//   2     Secondary weapon (if equipped; otherwise blocks shift here)
//   3     Blocks (with full loadout: shovel + 2 weapons + blocks)
//   4     (5th slot, rarely used)
//
//   The block slot shifts down if weapon slots are empty:
//     Both weapons equipped → blocks at slot 3
//     One weapon equipped   → blocks at slot 2
//     No weapons            → blocks at slot 1
//
// Built using buildTick() with opts.slot:
//
//   buildTick(state, { slot: 1 })  // equip main weapon
//   buildTick(state, { slot: 3 })  // equip blocks

// ──────────────────────────────────────────────────────────────────────────────
// 2.5  CHAT MESSAGE (variable length)
// ──────────────────────────────────────────────────────────────────────────────
//
// Sends a text message to the game chat. Characters are encoded as UTF-32 BE.
//
//   Offset  Size      Field
//   0       1         0x1F (opcode)
//   1       1         Character count (N)
//   2..     N × 4     Characters as uint32 big-endian (UTF-32)
//
// Total size: 2 + N × 4

/**
 * Build a chat message packet.
 *
 * @param {string} text - The message to send
 * @returns {Buffer}
 */
function buildChat(text) {
    const chars = Array.from(text);
    const buf = Buffer.alloc(2 + chars.length * 4);
    buf.writeUInt8(0x1F, 0);
    buf.writeUInt8(chars.length, 1);
    for (let i = 0; i < chars.length; i++) {
        buf.writeUInt32BE(chars[i].codePointAt(0), 2 + i * 4);
    }
    return buf;
}

// ──────────────────────────────────────────────────────────────────────────────
// 2.6  PICKUP REQUEST (5 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
// Requests to pick up a ground item. Sent when pressing E near an item, or
// automatically by the client for auto-pickup (bullets, duplicate items).
//
//   Offset  Size  Field
//   0       1     0x11 (opcode)
//   1-3     3     0x00 0x00 0x00 (padding)
//   4       1     Item ID (from server's INV_UPDATE / LOOT_DROP)
//
// The item ID references a specific ground item instance, not an item type.

/**
 * Build a pickup request packet.
 *
 * @param {number} itemId - The ground item ID to pick up
 * @returns {Buffer}
 */
function buildPickup(itemId) {
    const buf = Buffer.from([0x11, 0x00, 0x00, 0x00, itemId & 0xFF]);
    return buf;
}

// ╔════════════════════════════════════════════════════════════════════════════╗
// ║  3. INCOMING PACKETS (Server → Client)                                    ║
// ╚════════════════════════════════════════════════════════════════════════════╝
//
// All incoming packets are ArrayBuffers. The first byte is always the opcode.
//
//   Opcode  Label          Size         Description
//   ──────  ─────────────  ───────────  ──────────────────────────────────────
//   0x01    ENTITY_UPD     8/32/38/86B  Own-player position (32B) or entity batch (86B+)
//   0x02    PLAYER_POS     17-110B      Other players' position broadcasts
//   0x04    PLAYER_DATA    variable     Player metadata
//   0x05    BLOCK_CHANGE   15B          Block placed or broken
//   0x07    HB_ACK         1B           Heartbeat acknowledgment
//   0x08    HIT_EVENT      14B          Damage taken at a position
//   0x0A    WORLD_LOAD     ~50KB        Initial world chunk download
//   0x0B    SYSTEM_MSG     variable     System text (UTF-32 with metadata)
//   0x0D    MATCH_TIMER    52B          Match countdown + player names
//   0x11    PICKUP_ACK     5B           Pickup request acknowledged
//   0x12    GAME_EVENT     7-49B        Player join (with name+stats) / player leave
//   0x14    SPAWN_INFO     variable     Spawn text message (UTF-32 with metadata)
//   0x1A    WORLD_STATE    9-6000B+     World/voxel updates
//   0x1B    SMALL_UPD      7B           Small state tick
//   0x1C    WORLD_DATA     2274-4566B   Binary world/chunk data (NOT chat)
//   0x1E    MSG_RELAY      variable     Chat, joins, system messages (rich-text UTF-32)
//   0x20    INV_UPDATE     6B           Item entered inventory
//   0x21    ITEM_DESPAWN   5B           Ground item removed
//   0x22    KILL_EVENT     30-35B       Kill notification (killer + victim + weapon ID)
//   0x23    ENTITY_NOTIF   8-39B        Entity state / kill notifications with victim name
//   0x24    LOOT_DROP      17B          Item spawned on ground
//   0x25    ENTITY_STATE   6B           Entity kill-state (hit/knocked/dead)

// ──────────────────────────────────────────────────────────────────────────────
// 3.1  ENTITY_UPD — OWN POSITION (0x01, 32 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
// The primary source of the player's own world position. Sent by the server
// at ~20Hz. Confirmed via two independent sniffer captures (solo and
// multi-player) by matching the last packet's float32 values against known
// screen coordinates.
//
//   Offset  Size  Type       Field
//   ──────  ────  ─────────  ──────────────────────────────────────────────
//   0       1     uint8      0x01 (opcode)
//   1       1     uint8      Entity flags (0x01 = single entity)
//   2       1     uint8      State byte (0x82–0x87, varies per tick)
//   3-4     2     zeros      Padding
//   5-6     2     uint16     Sequence counter (incrementing)
//   7       1     uint8      Sub-flags (0x01, 0x02, or 0x03)
//   8-11    4     float32 BE X position (world coordinates)      ← CONFIRMED
//   12-15   4     float32 BE Y position (world coordinates)      ← CONFIRMED
//   16-19   4     float32 BE Z position (world coordinates)      ← CONFIRMED
//   20-23   4     float32 BE Velocity X (small values, ~±0.5)
//   24-27   4     float32 BE Velocity Y (0 when grounded)
//   28-31   4     float32 BE Velocity Z (small values, ~±0.5)
//
// Other sizes observed for opcode 0x01:
//   8B   — state-only update (no position), format: 01 00 03 00 00 00 [seq] [flags]
//   38B  — extended update (32B + 6B extra, e.g. damage/knockback event)
//   86B  — initial entity batch on join (byte 1 = entity count, e.g. 0x08 = 8 entities)
//
// In multi-player lobbies, the 32B packets are EXCLUSIVELY the player's own
// position — other entities arrive via larger 0x01 batches (86B) or via
// PLAYER_POS (0x02). This was verified by checking 68 consecutive 32B packets
// in an active lobby: zero discontinuities, all positions formed a smooth path.
//
// To extract own position: filter for opcode 0x01 with length >= 32, then
// read float32 BE at offsets 8, 12, 16.

function parseEntityPos(buf) {
    if (buf.length < 32) return null;
    return {
        flags:    buf[1],
        state:    buf[2],
        seq:      (buf[5] << 8) | buf[6],
        x:        buf.readFloatBE(8),
        y:        buf.readFloatBE(12),
        z:        buf.readFloatBE(16),
        velX:     buf.length >= 24 ? buf.readFloatBE(20) : 0,
        velY:     buf.length >= 28 ? buf.readFloatBE(24) : 0,
        velZ:     buf.length >= 32 ? buf.readFloatBE(28) : 0,
    };
}

// ──────────────────────────────────────────────────────────────────────────────
// 3.2  BLOCK_CHANGE (0x05, 15 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
//   Offset  Size  Type      Field
//   0       1     uint8     0x05 (opcode)
//   1-4     4     int32 BE  X coordinate (voxel)
//   5-8     4     int32 BE  Y coordinate (voxel)
//   9-12    4     int32 BE  Z coordinate (voxel)
//   13      1     uint8     Action type (0=PLACE, 2=BREAK)
//   14      1     uint8     Block value / metadata

function parseBlockChange(buf) {
    return {
        x:      buf.readInt32BE(1),
        y:      buf.readInt32BE(5),
        z:      buf.readInt32BE(9),
        action: buf[13] === 0 ? 'PLACE' : buf[13] === 2 ? 'BREAK' : buf[13],
        value:  buf[14],
    };
}

// ──────────────────────────────────────────────────────────────────────────────
// 3.3  HIT_EVENT (0x08, 14 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
//   Offset  Size  Type       Field
//   0       1     uint8      0x08 (opcode)
//   1-4     4     float32 BE X position (world coordinates)
//   5-8     4     float32 BE Y position
//   9-12    4     float32 BE Z position
//   13      1     uint8      Hit type (0=normal, 1=kill shot)

function parseHitEvent(buf) {
    return {
        x:    buf.readFloatBE(1),
        y:    buf.readFloatBE(5),
        z:    buf.readFloatBE(9),
        type: buf[13] === 0 ? 'normal' : buf[13] === 1 ? 'kill' : buf[13],
    };
}

// ──────────────────────────────────────────────────────────────────────────────
// 3.4  SYSTEM_MSG (0x0B, variable)
// ──────────────────────────────────────────────────────────────────────────────
//
//   Offset  Size      Field
//   0       1         0x0B (opcode)
//   1       1         Message type ID
//   2       1         Character count (N)
//   3..     N × 4     UTF-32 BE characters
//
//   Example decoded: "Game started, land now!"

function parseSystemMsg(buf) {
    const msgType = buf[1];
    const count = buf[2];
    let text = '';
    for (let i = 0; i < count; i++) {
        const code = buf.readUInt32BE(3 + i * 4);
        if (code >= 0x20 && code < 0x10000) text += String.fromCharCode(code);
    }
    return { msgType, text };
}

// ──────────────────────────────────────────────────────────────────────────────
// 3.5  MATCH_TIMER (0x0D, 52 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
//   Offset  Size  Field
//   0       1     0x0D (opcode)
//   1-4     4     Header (0x08 0x04 0x00 0x00)
//   5-6     2     Timer countdown (uint16 BE, seconds remaining)
//   7+      var   Tagged fields with player names (protobuf-style)
//
//   Sent every 1 second once the match starts. The timer counts down from
//   the match duration (e.g. ~560 seconds). Contains two player names
//   as length-prefixed ASCII strings embedded in tagged fields.
//
//   This packet does NOT indicate damage — it is purely the match state
//   clock. It starts when enough players join, and continues even if
//   players leave.

function parseMatchTimer(buf) {
    const timer = (buf[5] << 8) | buf[6];
    // Extract player names from tagged format
    const names = [];
    for (let i = 7; i < buf.length; i++) {
        const len = buf[i];
        if (len >= 3 && len <= 20 && i + 1 + len <= buf.length) {
            let valid = true;
            for (let j = 0; j < len; j++) {
                if (buf[i + 1 + j] < 0x20 || buf[i + 1 + j] > 0x7E) { valid = false; break; }
            }
            if (valid) { names.push(buf.slice(i + 1, i + 1 + len).toString('ascii')); i += len; }
        }
    }
    return { timer, minutes: Math.floor(timer / 60), seconds: timer % 60, players: names };
}

// ──────────────────────────────────────────────────────────────────────────────
// 3.6  INV_UPDATE (0x20, 6 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
//   Offset  Size  Field
//   0       1     0x20 (opcode)
//   1-3     3     0x00 0x00 0x00 (padding)
//   4       1     Item ID
//   5       1     Flags (0x01 observed)
//
//   Fires when an item enters the player's inventory (dropped item picked up,
//   block broken and collected, auto-pickup of bullets).

function parseInvUpdate(buf) {
    return { itemId: buf[4], flags: buf[5] };
}

// ──────────────────────────────────────────────────────────────────────────────
// 3.7  KILL_EVENT (0x22, 30-35 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
//   Offset       Size  Field
//   0            1     0x22 (opcode)
//   1            1     Killer name length (N1)
//   2            N1    Killer name (ASCII)
//   2+N1         1     0x00 separator
//   3+N1         1     Victim name length (N2)
//   4+N1         N2    Victim name (ASCII)
//   4+N1+N2      1     0x00 separator
//   5+N1+N2      1     0x00 padding
//   6+N1+N2      1     Weapon ID (e.g. 0x0d, 0x13)
//   7+N1+N2      1     0x00 terminator
//
//   Confirmed example: Soldier#002 killed ExamplePlayer001 with weapon 0x13
//   22 0b "Soldier#002" 00 10 "ExamplePlayer001" 00 00 13 00

function parseKillEvent(buf) {
    const killerLen = buf[1];
    const killer = buf.slice(2, 2 + killerLen).toString('ascii');
    const victimLen = buf[2 + killerLen + 1];
    const victim = buf.slice(2 + killerLen + 2, 2 + killerLen + 2 + victimLen).toString('ascii');
    const weaponOffset = 2 + killerLen + 2 + victimLen + 2;
    const weaponId = weaponOffset < buf.length ? buf[weaponOffset] : -1;
    return { killer, victim, weaponId };
}

// ──────────────────────────────────────────────────────────────────────────────
// 3.8  ENTITY_STATE (0x25, 6 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
//   Offset  Size  Field
//   0       1     0x25 (opcode)
//   1-3     3     0x00 0x00 0x00 (padding)
//   4       1     Entity ID
//   5       1     State
//
//   State values form a kill sequence:
//     0 = Hit (paired 1:1 with HIT_EVENT 0x08)
//     1 = Knocked / downed
//     2 = Dead / eliminated
//
//   Full kill sequence:
//     0x25 state=0 → 0x25 state=0 → ... → 0x25 state=1 → 0x25 state=2
//         (each hit)                        (knocked)        (dead)
//                                                              ↓
//                                                    0x22 KILL_EVENT fires

function parseEntityState(buf) {
    const labels = { 0: 'hit', 1: 'knocked', 2: 'dead' };
    return { entityId: buf[4], state: buf[5], label: labels[buf[5]] || 'unknown' };
}

// ──────────────────────────────────────────────────────────────────────────────
// 3.9  LOOT_DROP (0x24, 17 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
//   Offset  Size  Type      Field
//   0       1     uint8     0x24 (opcode)
//   1-4     4     int32 BE  X coordinate (voxel)
//   5-8     4     int32 BE  Y coordinate (voxel)
//   9-12    4     int32 BE  Z coordinate (voxel)
//   13-16   4     float32   Metadata (observed: 0.2 constant)

function parseLootDrop(buf) {
    return {
        x: buf.readInt32BE(1), y: buf.readInt32BE(5), z: buf.readInt32BE(9),
        meta: buf.readFloatBE(13),
    };
}

// ──────────────────────────────────────────────────────────────────────────────
// 3.10  ITEM_DESPAWN (0x21, 5 bytes)
// ──────────────────────────────────────────────────────────────────────────────
//
//   0x21 0x00 0x00 0x00 [item_id]
//
//   Server notifies that a ground item has been removed (picked up or expired).

// ──────────────────────────────────────────────────────────────────────────────
// 3.11  0x1C — BINARY WORLD DATA (NOT chat)
// ──────────────────────────────────────────────────────────────────────────────
//
// Previously mislabeled as CHAT_RECV. Contains binary world/chunk data with
// repeating 0xFFFFFFxx patterns. Sizes observed: 2274B, 4566B. No readable
// text in any encoding. The 0x1C opcode is NOT used for chat relay.

// ──────────────────────────────────────────────────────────────────────────────
// 3.12  GAME_EVENT (0x12) — Player Join / Leave
// ──────────────────────────────────────────────────────────────────────────────
//
// Notifies when a player joins or leaves the game. Join packets include the
// player's name and current stats; leave packets are minimal.
//
// JOIN FORMAT (42-49 bytes):
//
//   Offset       Size  Field
//   0            1     0x12 (opcode)
//   1-2          2     0x00 0x00 padding
//   3-4          2     Entity ID (uint16 BE)
//   5            1     0x00 padding
//   6            1     0x06 (sub-type: join with stats)
//   7            1     0x00 padding
//   8            1     Name length (N)
//   9            N     Player name (ASCII)
//   9+N          —     Tagged stat fields:
//                        01 [team:u8]
//                        02 [kills:u32 BE]
//                        03 [deaths:u32 BE]
//                        04 [assists:u32 BE]
//                        05 [score:u32 BE]
//
//   Confirmed: "ExamplePlayer001" (eid=2), "Soldier#003" (eid=3), etc.
//   Stats example: kills=1, deaths=3, assists=0, score=20
//
// LEAVE FORMAT (7 bytes):
//
//   0            1     0x12 (opcode)
//   1-3          3     0x00 0x00 0x00 padding
//   4            1     Entity ID
//   5            1     Sub-type (0x01=disconnect/death, 0x02=left game)
//   6            1     0x00 terminator

function parseGameEvent(buf) {
    if (buf.length >= 20) {
        // Join
        const eid = (buf[3] << 8) | buf[4];
        const nameLen = buf[8];
        const name = buf.slice(9, 9 + nameLen).toString('ascii');
        const stats = { team: 0, kills: 0, deaths: 0, assists: 0, score: 0 };
        let i = 9 + nameLen;
        while (i < buf.length - 1) {
            const tag = buf[i];
            if (tag === 1) { stats.team = buf[i + 1]; i += 2; }
            else if (tag >= 2 && tag <= 5 && i + 5 <= buf.length) {
                const val = buf.readUInt32BE(i + 1);
                if (tag === 2) stats.kills = val;
                if (tag === 3) stats.deaths = val;
                if (tag === 4) stats.assists = val;
                if (tag === 5) stats.score = val;
                i += 5;
            } else { i++; }
        }
        return { type: 'join', eid, name, stats };
    } else {
        // Leave
        return { type: 'leave', eid: buf[4], subType: buf[5] };
    }
}

// ──────────────────────────────────────────────────────────────────────────────
// 3.13  MESSAGE RELAY (0x1E) — Chat, Joins, System Messages
// ──────────────────────────────────────────────────────────────────────────────
//
// The universal text message relay. Carries chat messages, join/leave
// notifications, and system messages in a single rich-text UTF-32 format.
// Previously labeled "INIT_DATA" — actually the game's primary text channel.
//
// FORMAT:
//   0            1     0x1E (opcode)
//   1            1     Character count (N)
//   2            N×4   UTF-32 BE characters (mix of printable text + control tags)
//
//   Total size = 2 + N × 4
//
// The content uses inline control codes (values < 0x20 or > 0xFF) as tags
// for formatting, color, and section delimiters:
//
//   Tag 0x2201     Section delimiter (appears before each field)
//   Tags 0xE7/0x7F Formatting/color codes
//   Tag 0xFA/0xCB  Channel name styling
//   Tag 0x100      Text/spacing marker
//
// MESSAGE TYPES (identified by content pattern):
//
//   CHAT:   ...channel..."[sender]"...": [message]"
//     Channel "Team"  = team-only chat (from teammates)
//     Channel "Match" = /all chat (visible to everyone)
//     Example: [Team] ExamplePlayer002: "example team message"
//     Example: [Match] ExamplePlayer001: "example match message"
//
//   JOIN:   ..."%[name] joined"..."\[team_name]"
//     Example: "ExamplePlayer003 joined Team Sapphire"
//
//   SYSTEM: ..."DD[message]"
//     Example: "Please do not send duplicate messages!"
//
// CHAT VISIBILITY RULES:
//   - Team chat: only sent to teammates on the same team
//   - /all chat: sent to ALL players in the match
//   - Own messages are NOT relayed back to the sender
//   - In FFA (no teams), all chat goes to everyone
//
// To extract the chat message: find the last ": " in the decoded UTF-32
// stream — everything after it is the message text. The sender name is
// the longest printable-ASCII run before the "#<" marker.

function parseMessageRelay(buf) {
    const charCount = buf[1];
    const parts = [];
    let current = '';
    for (let i = 0; i < charCount; i++) {
        const off = 2 + i * 4;
        if (off + 4 > buf.length) break;
        const code = buf.readUInt32BE(off);
        if (code >= 0x20 && code < 0x7F) {
            current += String.fromCharCode(code);
        } else {
            if (current.length > 0) { parts.push(current); current = ''; }
        }
    }
    if (current) parts.push(current);

    // Identify message type
    const lastPart = parts[parts.length - 1] || '';
    if (lastPart.startsWith(': ')) {
        // Chat message
        const message = lastPart.slice(2);
        let channel = '', sender = '';
        for (const part of parts) {
            if (/Team|Match/.test(part)) channel = part.replace(/[^A-Za-z]/g, '');
            // Sender is a long name-like string (no special chars)
            if (part.length >= 3 && /^[A-Za-z0-9_#. \[\]-]+$/.test(part) && !/#[<>\[\]]/.test(part) && !/^m\d/.test(part)) {
                sender = part.replace(/^\\/, '');
            }
        }
        return { type: 'chat', channel, sender, message };
    } else if (parts.some(p => p.includes('joined'))) {
        const joinPart = parts.find(p => p.includes('joined')) || '';
        return { type: 'join', text: joinPart };
    } else {
        const text = parts.filter(p => p.length > 1).join(' ');
        return { type: 'system', text };
    }
}

// ╔════════════════════════════════════════════════════════════════════════════╗
// ║  4. PLACEMENT MODE CYCLING                                                ║
// ╚════════════════════════════════════════════════════════════════════════════╝
//
// When holding blocks (slot 3 with full loadout), pressing AIM cycles
// through placement modes:
//
//   Default → AIM → Wall → AIM → Stairs → AIM → Floor → AIM → Block
//   (block)
//
// Each AIM press = one tick with ACT.AIM (0x04), followed by one tick
// with no action (0x00). The cycling only works AFTER selecting the block
// slot.
//
// To set a specific mode, send N aim press/release pairs:
//
//   Block:  0 presses (default)
//   Wall:   1 press
//   Stairs: 2 presses
//   Floor:  3 presses

const PLACE_MODES = { block: 0, wall: 1, stairs: 2, floor: 3 };

/**
 * Generate a sequence of packets to cycle to a placement mode.
 * Call this AFTER selecting the block slot. Send each packet with
 * the indicated delay.
 *
 * @param {object} state - Bot/player state with { seq, pitch, yaw }
 * @param {string} mode  - 'block', 'wall', 'stairs', or 'floor'
 * @returns {Array<{packet: Buffer, delay: number}>}
 */
function buildPlaceModeCycle(state, mode) {
    const presses = PLACE_MODES[mode] || 0;
    const packets = [];
    for (let i = 0; i < presses; i++) {
        const baseDelay = i * 200;
        packets.push({ packet: buildTick(state, { actions: ACT.AIM }), delay: baseDelay });
        packets.push({ packet: buildTick(state, { actions: 0x00 }),    delay: baseDelay + 80 });
    }
    return packets;
}

// ╔════════════════════════════════════════════════════════════════════════════╗
// ║  5. INCOMING PACKET ROUTER                                                ║
// ╚════════════════════════════════════════════════════════════════════════════╝

const OPCODE_NAMES = {
    0x01: 'ENTITY_UPD',    0x02: 'PLAYER_POS',    0x04: 'PLAYER_DATA',
    0x05: 'BLOCK_CHANGE',  0x07: 'HB_ACK',        0x08: 'HIT_EVENT',
    0x0A: 'WORLD_LOAD',    0x0B: 'SYSTEM_MSG',    0x0D: 'MATCH_TIMER',
    0x12: 'GAME_EVENT',    0x14: 'SPAWN_INFO',    0x1A: 'WORLD_STATE',
    0x1B: 'SMALL_UPD',     0x1C: 'WORLD_DATA',    0x1E: 'MSG_RELAY',
    0x20: 'INV_UPDATE',    0x21: 'ITEM_DESPAWN',  0x22: 'KILL_EVENT',
    0x23: 'ENTITY_NOTIF',  0x24: 'LOOT_DROP',     0x25: 'ENTITY_STATE',
};

/**
 * Parse any incoming packet. Returns { opcode, name, data }.
 * The `data` field contains parsed fields for known opcodes, or
 * raw hex for unknown ones.
 */
function parseIncoming(buf) {
    if (!buf || buf.length === 0) return { opcode: -1, name: 'EMPTY', data: {} };
    const opcode = buf[0];
    const name = OPCODE_NAMES[opcode] || `UNKNOWN_0x${opcode.toString(16).padStart(2, '0')}`;
    let data = {};

    switch (opcode) {
        case 0x01: if (buf.length >= 32) data = parseEntityPos(buf); else data = { size: buf.length, subtype: 'state-only' }; break;
        case 0x05: data = parseBlockChange(buf); break;
        case 0x07: data = { ack: true }; break;
        case 0x08: data = parseHitEvent(buf); break;
        case 0x0B: data = parseSystemMsg(buf); break;
        case 0x0D: data = parseMatchTimer(buf); break;
        case 0x12: data = parseGameEvent(buf); break;
        case 0x1E: data = parseMessageRelay(buf); break;
        case 0x20: data = parseInvUpdate(buf); break;
        case 0x22: data = parseKillEvent(buf); break;
        case 0x24: data = parseLootDrop(buf); break;
        case 0x25: data = parseEntityState(buf); break;
        default:   data = { size: buf.length, hex: buf.slice(0, 24).toString('hex') };
    }

    return { opcode, name, data };
}

// ╔════════════════════════════════════════════════════════════════════════════╗
// ║  6. EXAMPLE: FULL BOT LIFECYCLE                                           ║
// ╚════════════════════════════════════════════════════════════════════════════╝

function runExample() {
    const serverId = process.argv[2];
    if (!serverId) {
        console.log('Usage: node voxiom-protocol-reference.js <server-id>');
        console.log('       node voxiom-protocol-reference.js 1234');
        process.exit(1);
    }

    const url = `wss://game-server-${serverId}.voxiom.io:443`;
    console.log(`Connecting to ${url}...`);

    const state = {
        seq: 0,
        pitch: 0,          // looking at horizon
        yaw: 0,            // facing north
    };

    const ws = new WebSocket(url, {
        headers: { 'Origin': 'https://voxiom.io' },
        rejectUnauthorized: false,
    });

    ws.on('open', () => {
        console.log('Connected — sending handshake');

        // Step 1: Send handshake
        ws.send(HANDSHAKES.lag);

        // Step 2: Start heartbeat loop
        const heartbeat = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) ws.send(HEARTBEAT);
        }, 2500);

        // Clean up on close
        ws.on('close', () => { clearInterval(heartbeat); clearInterval(tickLoop); });

        // Step 3: Start tick loop (after short delay for server init)
        let tickLoop;
        let joined = false;
        let tickCount = 0;

        ws.on('message', (data) => {
            if (!(data instanceof Buffer)) return;
            const parsed = parseIncoming(data);

            // Log interesting events
            if (!['PLAYER_POS', 'ENTITY_UPD', 'WORLD_STATE', 'SMALL_UPD', 'HB_ACK'].includes(parsed.name)) {
                console.log(`[IN] ${parsed.name}`, JSON.stringify(parsed.data).slice(0, 100));
            }

            // On first server message: select weapon and start playing
            if (!joined) {
                joined = true;
                console.log('Joined — selecting main weapon (slot 1)');

                // Step 4: Select weapon slot
                ws.send(buildTick(state, { slot: 1 }));

                // Step 5: Start game tick loop
                tickLoop = setInterval(() => {
                    if (ws.readyState !== WebSocket.OPEN) return;
                    tickCount++;

                    // Drift aim slowly
                    state.yaw += 0.05;
                    state.pitch = Math.sin(tickCount * 0.02) * 0.3; // gentle look up/down

                    // Shoot continuously, jump every 20 ticks
                    const actions = (tickCount % 20 === 0)
                        ? ACT.SHOOT | ACT.JUMP
                        : ACT.SHOOT;

                    ws.send(buildTick(state, { actions }));
                }, 50);

                // Step 6: Send a chat message after 2 seconds
                setTimeout(() => {
                    if (ws.readyState === WebSocket.OPEN) {
                        console.log('Sending chat: "hello from the protocol reference!"');
                        ws.send(buildChat('hello from the protocol reference!'));
                    }
                }, 2000);

                // Step 7: Disconnect after 15 seconds
                setTimeout(() => {
                    console.log('Demo complete — disconnecting');
                    ws.close();
                }, 15000);
            }
        });
    });

    ws.on('error', (e) => console.error('WebSocket error:', e.message));
    ws.on('close', (code) => {
        console.log(`Disconnected (code: ${code})`);
        process.exit(0);
    });
}

// ╔════════════════════════════════════════════════════════════════════════════╗
// ║  7. USAGE PATTERNS                                                        ║
// ╚════════════════════════════════════════════════════════════════════════════╝
//
// Below are common interaction patterns as pseudocode.
//
// ── Walk forward and sprint ──────────────────────────────────────────────────
//
//   buildTick(state, {
//       actions: ACT.SPRINT,
//       moveZ: MOVE.POSITIVE,     // forward
//   })
//
// ── Strafe right while shooting ──────────────────────────────────────────────
//
//   buildTick(state, {
//       actions: ACT.SHOOT,
//       moveX: MOVE.POSITIVE,     // right
//   })
//
// ── Jump and shoot simultaneously ────────────────────────────────────────────
//
//   buildTick(state, { actions: ACT.JUMP | ACT.SHOOT })
//
// ── Crouch and aim (scoped precision) ────────────────────────────────────────
//
//   buildTick(state, { actions: ACT.CROUCH | ACT.AIM })
//
// ── Look straight down (for tower building) ──────────────────────────────────
//
//   state.pitch = -Math.PI / 2;
//   buildTick(state, { actions: ACT.JUMP })
//
// ── Switch to blocks and set wall placement mode ─────────────────────────────
//
//   ws.send(buildTick(state, { slot: 3 }));      // select blocks
//   setTimeout(() => {                             // wait for server
//       ws.send(buildTick(state, { actions: ACT.AIM }));  // press AIM
//       setTimeout(() => {
//           ws.send(buildTick(state, { actions: 0x00 })); // release AIM
//           // Now in "wall" placement mode
//       }, 80);
//   }, 300);
//
// ── Drop current item ────────────────────────────────────────────────────────
//
//   buildTick(state, { actions: ACT.DROP })
//
// ── Reload weapon ────────────────────────────────────────────────────────────
//
//   buildTick(state, { actions: ACT.RELOAD })
//
// ── Send chat ────────────────────────────────────────────────────────────────
//
//   ws.send(buildChat('gg'));
//
// ── Pick up ground item ──────────────────────────────────────────────────────
//
//   // Item ID comes from INV_UPDATE (0x20) or LOOT_DROP (0x24) packets
//   ws.send(buildPickup(0x2A));

// ╔════════════════════════════════════════════════════════════════════════════╗
// ║  8. PACKET MANIPULATION: FINDINGS & LIMITATIONS                           ║
// ╚════════════════════════════════════════════════════════════════════════════╝
//
// Two experimental scripts were built to test the boundaries of the protocol.
// The results reveal important constraints about how the server processes ticks.
//
// ──────────────────────────────────────────────────────────────────────────────
// 8.1  SHOOT DELAY (works)
// ──────────────────────────────────────────────────────────────────────────────
//
// Concept: delay the SHOOT action by N ms without delaying movement/jump/etc.
//
// Implementation: on each outgoing tick, strip the SHOOT bit from byte 20
// and send immediately (movement goes through with zero delay). Queue the
// SHOOT action and re-inject it into a future tick when the delay expires.
//
//   Tick at T+0ms:    JUMP + SHOOT + SPRINT → strip SHOOT → send JUMP + SPRINT
//   Tick at T+50ms:   JUMP + SPRINT         → no SHOOT, send as-is
//   Tick at T+100ms:  JUMP + SPRINT         → delay expired, inject SHOOT
//                                              → send JUMP + SHOOT + SPRINT
//
// Key finding from testing with 1000ms delay:
//
//   The server uses each PACKET'S pitch/yaw for bullet trajectory, not the
//   player's current server-side rotation. When SHOOT was stripped at time T
//   (aiming at target 1) and re-injected at T+1000ms (now aiming at target 2),
//   the bullet hit target 2 — because the re-injected SHOOT rode on a tick
//   whose pitch/yaw pointed at target 2.
//
//   This confirms: hit detection is per-packet, using that packet's aim data.
//
// ──────────────────────────────────────────────────────────────────────────────
// 8.2  RAPID FIRE (does NOT work as intended)
// ──────────────────────────────────────────────────────────────────────────────
//
// Concept: multiply fire rate by injecting extra shoot-only packets between
// normal ticks. For a 3x multiplier, send the original tick plus 2 extra
// packets containing only SHOOT (movement set to STILL, pitch/yaw copied
// for correct aim).
//
// What was expected:
//   Extra packets only carry SHOOT (0x02) with STILL movement (0x7F).
//   Since movement/rotation/inventory updates from duplicate-seq packets
//   are rejected (confirmed via testing), only the SHOOT action should
//   register. Normal movement should be unaffected.
//
// What actually happens:
//   ┌─────────────────────────────────────────────────────────────────────┐
//   │  RAPID FIRE BREAKS MOVEMENT.                                       │
//   │                                                                     │
//   │  The server processes every received tick as a full game state      │
//   │  update, not as isolated action events. Each tick occupies a        │
//   │  processing "slot" — even if its movement bytes are STILL (0x7F).  │
//   │                                                                     │
//   │  With 3x multiplier: for every 1 real tick with actual movement,   │
//   │  the server sees 2 extra ticks with STILL movement. The server     │
//   │  averages or interleaves these, effectively diluting real movement │
//   │  inputs with STILL inputs. Result: the player moves in choppy,     │
//   │  stuttery bursts or barely moves at all.                           │
//   │                                                                     │
//   │  The SHOOT actions DO register (more hits), but the movement       │
//   │  penalty makes the player nearly immobile — a fatal tradeoff in    │
//   │  any game mode.                                                     │
//   └─────────────────────────────────────────────────────────────────────┘
//
// Why this happens:
//
//   The server does NOT treat actions independently from ticks. A tick is
//   an atomic unit — all fields (movement, rotation, actions) are processed
//   together. There is no way to send "just an action" without also sending
//   a position/movement update. Even STILL (0x7F) is a movement update
//   that says "player is not moving," and the server respects that.
//
//   Think of it like this:
//     Normal:    [MOVE] [MOVE] [MOVE] [MOVE]  → smooth movement
//     3x rapid:  [MOVE] [STILL] [STILL] [MOVE] [STILL] [STILL]  → jittery
//
//   The extra STILL ticks are not ignored — they actively override the
//   real movement ticks, creating a 1:2 ratio of real movement to stalls.
//
// Conclusion:
//
//   Rapid fire via packet injection is NOT viable in this protocol. The
//   tick-based architecture makes it impossible to increase fire rate
//   without proportionally degrading movement. The server's per-tick
//   processing model bundles all state together — you cannot surgically
//   inject one action without side effects on all others.
//
//   Shoot delay (section 8.1) works because it operates within the normal
//   tick rate — it just shuffles WHEN the SHOOT bit appears, without
//   adding extra ticks.

// ── Run the example if executed directly ─────────────────────────────────────
if (require.main === module) {
    runExample();
}

// ── Export everything for use as a library ────────────────────────────────────
module.exports = {
    // Constants
    ACT, MOVE, HANDSHAKES, HEARTBEAT, PLACE_MODES,
    OPCODE_NAMES,
    // Builders
    buildTick, buildChat, buildPickup, buildPlaceModeCycle,
    // Parsers
    parseIncoming, parseEntityPos, parseBlockChange, parseHitEvent, parseSystemMsg,
    parseMatchTimer, parseInvUpdate, parseKillEvent, parseGameEvent, parseMessageRelay,
    parseLootDrop,
    parseEntityState,
};
