# Session Handoff — qeqehax

## Repository
- **Repo**: `qeqeqecode533/qeqehax`
- **Branch**: `claude/charming-babbage-gFxBw` (synced to `main`)
- **Main file**: `/home/user/qeqehax/qeqehax.js` (~4500 lines)
- **Other files**: `vxm-bot-mng.js` (bot manager), `voxiom-protocol-reference.js` (WebSocket protocol docs)

## What This Is
THREE.js overlay userscript for voxiom.io (Tampermonkey, `@require three@0.150.0`). Provides aimbot, ESP, triggerbot, freecam, radar, and more.

## Standing Instruction
> "You can always use michaelgun.js as reference and compare what's different if any future edit breaks."

## Architecture

### Camera System
- `worldCamera` — real/server camera (game-controlled)
- `clientCamera` — freecam camera (user-controlled in freecam mode)
- `camera` — overlay rendering camera (copies from clientCamera or worldCamera)
- **MatrixWorld Proxy** (~line 2114): During freecam, GET on `worldCamera.matrixWorld.elements` returns `clientCamera.matrixWorld.elements`
- **Pre-render camera sync** (~line 4170): `clientCamera.updateMatrixWorld(true)`, copy to `camera`

### Config
- `qeqehaxConfig` (line ~134): All settings. Persisted to localStorage via `saveConfig()` (line ~1443)
- `saveConfig()` also sets `hackListDirty = true` (line 1445)

### Key Data Structures
| What | Line(roughly) | Notes |
|------|------|-------|
| `qeqehaxConfig` | ~134 | Main config object, ~70 keys |
| `_tmpVec3A/B/C/D` | 2468-2471 | Pre-allocated reusable temp vectors |
| `_tmpDistVec` | 2479 | Used by `getDist()` |
| `_tmpBlockPos` | 2480 | Used by blockEsp sort |
| `_tmpTriggerPos` | 2481 | (declared but triggerbot uses allocating pattern) |
| `entityLastPositions` | 2864 | Map of entity hash → last known Vector3 |
| `MAX_LAST_POSITIONS` | 2865 | = 5, max length of entity.lastPositions array |
| `cachedElements` | 2869 | DOM query cache, refreshed every 500ms |
| `elementsDirty` | 2870 | Dirty flag for DOM cache |
| `hackListDirty` | 2874 | Dirty flag for hack list innerHTML rebuild |
| `gunModeMap` | 2882 | Map of base64 weapon image → gunDelay value |
| `isShootFrame` | 1799 | Set true on firing frame (detected via recoil hook timing) |
| `bulletsFired` | 1800 | Running count of bullets fired |

### gunDelay Values (renumbered)
- 0=None, 1=Combat, 2=Tactical, 3=Sniper, 4=Elite, 5=Surge
- Sniper checks use `gunDelay == 3` (not 2)

### Entity Lifecycle
1. First frame: `entity.myObject3D` created, `entity.logged = false`, `entity.loaded = false` (line ~3410)
2. Load delay: skip if `now - entity.discovered < 100`
3. Logging: `if (!entity.logged)` block (line ~3422):
   - Items: `entity.isItem = true`, `entity.logged = true`
   - Players: fall through (logged stays false), caught by next block
4. Player ESP creation: `if (!entity.logged && isPlayer(entity))` (line ~3428) — creates all mesh/outline/box/wireframe objects
5. Friend material swap: `if (entity.isPlayer && entity.friend !== isFriend(entity))` (line ~3507) — swaps shared materials without recreating

### Shared Materials System
- `meshMats`, `outlineMats`, `boxMeshMats` (lines ~1007-1050) with `friend/ennemy/player` variants
- `sharedResources` Set protects from disposal
- Friend status changes swap `.material` references, no new allocations

### Item Box System
- Items get `entity.itemBox` (a THREE.Mesh with inner + edge materials)
- `entity.itemBox.isItem = true`, `entity.itemBox.keep = { bool: false }` (line ~3946)
- Pre-loop sets `keep.bool = true` for visible items (line 3390)
- Scene cleanup removes items where `keep.bool === false` (line 4431)
- `itemLimit` only decrements for visible items

### entity.lastPositions
- Array of past positions: `[0]` = 1 frame ago, `[1]` = 2 frames ago, etc.
- Max length: `MAX_LAST_POSITIONS` (5)
- Updated via `unshift(lastPos.clone())` in velocity tracking block (line 3529)
- All code that previously used `entity.lastPosition` now uses `entity.lastPositions[0]`

### Performance Optimizations (active)
- `getDist()` uses `_tmpDistVec` instead of allocating (~300 Vector3/frame saved)
- DOM `elements` cached, refreshed every 500ms via `elementsDirty`
- Hack list only rebuilds innerHTML when `hackListDirty` is set
- Gun mode uses `gunModeMap.get(src)` instead of per-frame switch with inline constants
- Multipoint raycast offsets lazily allocated per entity (`entity._offsetVecs`), reused via `.set()`

### Key Functions
| Function | Line | Purpose |
|----------|------|---------|
| `key2pos(source, out?)` | 2700 | Obfuscated pos → Vector3. Uses `Object.values()` (keys differ between camera and entities) |
| `pos2key(obj, pos)` | 2712 | Vector3 → obfuscated pos. `_pos2Keys` cached from first call |
| `getDist(camPos, tarPos, isChunk)` | 2721 | Distance calc using `_tmpDistVec` |
| `animate(time)` | 2915 | Main render loop |
| `saveConfig()` | ~1443 | Persist config + set `hackListDirty` |
| `openFriendsPanel()` | ~1490 | Manage Friends panel (replaces old prompt system) |
| `makeDraggable(element)` | ~1462 | Panel drag handler |
| `disposeObject(obj)` | ~2137 | Safe disposal checking `sharedResources` |

### Freecam Key Handlers
- Keydown: line ~1906 (WASD/Space/Shift intercepted, `stopImmediatePropagation`)
- Keyup: line ~1953 (symmetric typing check for chat: `INPUT`/`TEXTAREA`/`contentEditable`)
- Stuck key fix: both handlers bail identically when typing in chat

### Triggerbot
- Condition: line ~4240 — checks `gunDelay === 3` for sniper FOV gate
- Uses allocating `key2pos(entity.position)` and `triggerMesh.position = basePos` (reference replacement, not `.copy()` — this is intentional, `.copy()` breaks it)

### Scene Cleanup (line ~4425)
- Iterates scene.children, collects invisible Object3D/Mesh nodes
- Items: removed if `child.isItem && child.keep.bool === false`
- Blocks: removed if `child.renderBox` exists
- Entity objects: removed if `child._isEntityObj && child._lastSeenFrame !== raycastFrame`
- After collection: `disposeObject(child)` + `scene.remove(child)`

## Gotchas / Lessons Learned
1. **key2pos key caching breaks things** — camera position uses THREE.js `x,y,z` keys, entity positions use obfuscated game keys. Never cache `Object.keys()` across different position object types.
2. **scanWeapon/scanItem caching by child count doesn't work** — weapon switches swap geometries deeper in hierarchy without changing top-level child count.
3. **triggerMesh.position = basePos** — must use reference replacement, not `.copy()`. The original pattern intentionally replaces the position object.
4. **entity.logged flow is critical** — the `!entity.logged` block at line ~3422 sets `logged=true` only for items. Players must fall through with `logged` still false to reach the ESP creation block at line ~3428. Breaking this flow (e.g., setting `logged=true` unconditionally) kills all player ESP.
5. **Merge conflicts with main** — main has an older version using `espConfig`. Always keep the feature branch version (`qeqehaxConfig`). Use `-X ours` or `git checkout <feature-commit> -- qeqehax.js` when resolving.
