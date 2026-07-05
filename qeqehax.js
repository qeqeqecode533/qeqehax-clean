 // ==UserScript==
 // @name        qeqehax mac ver test
 // @namespace   http://tampermonkey.net/
 // @match       *://voxiom.io/*
 // @match       *://historynotes.club/*
 // @run-at      document-start
 // @grant       none
 // @version     2.0
 // @author      qeqeqeplayer533
 // @description Aimbot, triggerbot, chams, no-recoil and more for voxiom.io
 // @license     GPL
 // @require     https://unpkg.com/three@0.150.0/build/three.min.js
 // @icon        https://www.google.com/s2/favicons?sz=64&domain=voxiom.io
 // ==/UserScript==

 const THREE = window.THREE;
 delete window.THREE;

 // Player count element
 let playerCountElement = document.createElement('div');
 playerCountElement.id = 'player-count';
 playerCountElement.innerHTML = 'player-count-element'; // Will be updated dynamically
 playerCountElement.style.position = 'absolute';
 playerCountElement.style.top = '50px'; // Different initial position to avoid overlap
 playerCountElement.style.left = '400px';
 playerCountElement.style.background = 'rgba(192, 192, 255, 0.3)';
 playerCountElement.style.color = '#e6f0ff';
 playerCountElement.style.padding = '5px 10px';
 playerCountElement.style.borderRadius = '4px';
 playerCountElement.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
 playerCountElement.style.cursor = 'grab';
 playerCountElement.style.zIndex = '1002';
 playerCountElement.style.fontSize = '24px';
 playerCountElement.style.display = 'none';
 document.body.appendChild(playerCountElement);

 // Make Player Count Draggable
 makeWatermarkDraggable(playerCountElement); // Reuse existing makeWatermarkDraggable function

 // INSERT HERE: Hack List Element
 let hackListElement = document.createElement('div');
 hackListElement.id = 'hack-list';
 hackListElement.innerHTML = 'Hack List';
 hackListElement.style.position = 'absolute';
 hackListElement.style.top = '30%';
 hackListElement.style.right = '0px';
 hackListElement.style.background = 'rgba(0, 0, 0, 0.5)';
 hackListElement.style.color = '#e6f0ff';
 hackListElement.style.padding = '10px';
 hackListElement.style.borderRadius = '4px';
 hackListElement.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
 hackListElement.style.cursor = 'grab';
 hackListElement.style.zIndex = '1002';
 hackListElement.style.fontSize = '18px';
 hackListElement.style.display = 'block';
 hackListElement.style.textAlign = 'center';
 hackListElement.style.minWidth = '150px';
 document.body.appendChild(hackListElement);

 // Make Hack List Draggable
 makeWatermarkDraggable(hackListElement);

 // Avoid detection
 const matchDetection = /^function\(\){\w+\['\w+'\]\(\);}$/;
 const setIntervalHandler = {
   apply: function(target, thisArg, argumentsList) {
     const callback = argumentsList[0];
     const delay = argumentsList[1];
     if (delay === 1000 && callback && callback.toString().match(matchDetection)) {
       console.log('Blocked detection');
       return null;
     }
     return Reflect.apply(...arguments);
   }
 };
 window.setInterval = new Proxy(window.setInterval, setIntervalHandler);

 // GUI Container
 const guiContainer = document.createElement('div');
 guiContainer.id = 'custom-gui';
 guiContainer.style.display = 'flex';
 guiContainer.style.position = 'absolute';
 guiContainer.style.top = '10px';
 guiContainer.style.left = '10px';
 guiContainer.style.zIndex = '1001';
 document.body.appendChild(guiContainer);
 // Watermark Element
 const watermark = document.createElement('div');
 watermark.id = 'custom-watermark';
 watermark.innerHTML = 'qeqehax version M.2.7';
 watermark.style.position = 'absolute';
 watermark.style.top = '50px';
 watermark.style.left = '100px';
 watermark.style.color = '#e6f0ff';
 watermark.style.padding = '5px 10px';
 watermark.style.borderRadius = '4px';
 watermark.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
 watermark.style.cursor = 'grab';
 watermark.style.zIndex = '1002';
 watermark.style.fontSize = '24px';

 document.body.appendChild(watermark);

 // Make Watermark Draggable
 function makeWatermarkDraggable(element) {
   let isDragging = false;
   let startX, startY;
   element.addEventListener('mousedown', (e) => {
     isDragging = true;
     startX = e.clientX - element.offsetLeft;
     startY = e.clientY - element.offsetTop;
   });
   document.addEventListener('mousemove', (e) => {
     if (isDragging) {
       element.style.right = '';
       element.style.left = `${e.clientX - startX}px`;
       element.style.top = `${e.clientY - startY}px`;
     }
   });
   document.addEventListener('mouseup', () => {
     isDragging = false;
   });
 }
 makeWatermarkDraggable(watermark);



 // Configuration
 window.friends = [];

 let qeqehaxConfig = {
   heightLine: 1.15,
   sneakHeight: 0.77,
   ennemyDistance: 50,
   maxAngleInRadians: 0.1,
   noRecoil: 0,
   showBox: 0,
   show2dBox: 0,
   showOutline: 0,
   showPlayer: 0,
   showLine: 0,
   showWireframe: 0,
   xray: 0,
   allEnnemies: false,
   gunDelay: 0,
   aimbot: 0,
   triggerBot: 0,
   aimbotIgnoreWall: false,
   mapZoom: 100,
   mapOffsetZ: 0,
   autoClaimAds: false,
   antiAFK: false,
   rainbow: false,
   aimRadius: false,
   sprint: 0,
   spinbot: false,
   fastReload: false,
   customCrosshair: 0,
   showNameTags: false,
   showItems: false,
   twerk: 0,
   jumpOffset: 0.12,
   zoom: 3,
   itemLimit: 100,
   aimDelay: 0,
   freecam: 0,
   autoRespawn: false,
   distanceTracers: false,
   prediction: 0,
   friends: [],
   freecamSpeed: 1,
   waterMark: true,
   playerCount: false,
   adBlock: false,
   hackList: false,
   oreEsp: false,
   chestEsp: false,
   dungeonBlockEsp: false,
   blockLimit: 20,
   autoHvh: 0,
   aimPowerX: 1,
   aimPowerY: 1,
   freelook: 0,
   hideViewModel: false,
   lockFov: false,
   customFov: 90,
   thirdPerson: 0,
   multiPoint: false,
   waterFix: false,
   sniperNoPrediction: false,
   silentAim: false,
   ghostEsp: true,
   ghostTracers: true,
   multiPointOffset: 0.15,
   multiPointOffsetForSniper: 0.12,
   spawnIgnore: false,
   raycastInterval: 1,
   standUpDelay: 0,
   autoGunMode: 0,
   enemyColor: '#ff0000',
   teamColor: '#00ff00',
   friendColor: '#0000ff',
   guiColor: '#000040',
   heldItemEsp: false,
   showDirArrow: 0,
   dirArrowLength: 1.2,
   showItemNames: false,
   showRadar: true,
   showRaycastPoints: false,
   markPosition: false,
   targetOrder: 0,
   smartTargeting: false,
   autoReload: false,
   botDetection: 0,
   ignoreBots: false,
   botYaw: 0,
   botPitch: 0,
   botColor: '#ffff00'
 };

 window.globalItemDict = {
   "6876": {
     name: "ELITE ASSAULT RIFLE",
     useLightColor: true,
     str: "#ffaa00"
   },
   "1047": {
     name: "MAX SHIELD POTION",
     str: "#CC0099"
   },
   "1320_#ffd375": {
     name: "ASSAULT RIFLE AMMO",
     str: "#FFFF66"
   },
   "898_#ef130f": {
     name: "RED APPLE",
     str: "#FF0000"
   },
   "3577": {
     name: "AK RIFLE",
     useLightColor: true,
     str: "#ff0000"
   },
   "5528": {
     name: "HEAVY SNIPER RIFLE",
     useLightColor: true,
     str: "#ffaa00"
   },
   "2481": {
     name: "SURGE ASSAULT RIFLE",
     useLightColor: true,
     str: "#00ffff"
   },
   "220": {
     name: "SHOVEL",
     useLightColor: true,
     str: "#95a5a6"
   },
   "3609": {
     name: "REVOLVER",
     useLightColor: true,
     str: "#00ff00"
   },
   "832": {
     name: "SNIPER AMMO",
     str: "#F88456"
   },
   "898_#ef6100": {
     name: "GOLDEN APPLE",
     str: "#FFAE0D"
   },
   "24": {
     name: "BLOCK",
     str: "#1874FC"
   },
   "1765": {
     name: "STRIKE PISTOL",
     useLightColor: true,
     str: "#ffffff"
   },
   "601": {
     name: "MINI SHIELD POTION",
     str: "#FF9900"
   },
   "5119": {
     name: "SHOTGUN",
     useLightColor: true,
     str: "#ff00ff"
   },
   "276": {
     name: "MEDICAL KIT",
     str: "#CC0099"
   },
   "624": {
     name: "HEALTH PILL",
     str: "#FF0000"
   },
   "1320_#a9361b": {
     name: "SMG AMMO",
     str: "#C5C5C5"
   },
   "1440": {
     name: "PISTOL AMMO",
     str: "#FFFF66"
   },
   "4035": {
     name: "COMPACT SMG",
     useLightColor: true,
     str: "#ffffff"
   },
   "4395": {
     name: "LIGHT SNIPER RIFLE",
     useLightColor: true,
     str: "#ffffff"
   },
   "432": {
     name: "SHOTGUN AMMO",
     str: "#CC0000"
   },
   "4460": {
     name: "LIGHT SMG",
     useLightColor: true,
     str: "#ffffff"
   },
   "3685": {
     name: "TACTICAL ASSAULT RIFLE",
     useLightColor: true,
     str: "#ffffff"
   },
   "447": {
     name: "PREMIUM SHIELD POTION",
     str: "#3366FF"
   },
   "72": {
     name: "IRON",
     str: "#FFFFFF"
   },
   "88": {
     name: "EMERALD",
     str: "#00FF00"
   },
   "54": {
     name: "SULFUR",
     str: "#CC6600"
   },
   "82": {
     name: "RUBY",
     str: "#E0115F"
   },
   "96": {
     name: "SAPPHIRE",
     str: "#8BA2E7"
   },
 };

 const customHeldDict = {
   "4185": "MAX SHIELD POTION",
   "3414": "MEDICAL KIT",
   "7533": "LIGHT SNIPER RIFLE ❗",
   "4036": "APPLE",
   "7598": "LIGHT SMG ❗",
   "3762": "HEALTH PILL",
   "5619": "SURGE ASSAULT RIFLE ❗❗",
   "3210": "IRON",
   "7173": "COMPACT SMG ❗",
   "3162": "BLOCK",
   "3226": "EMERALD",
   "6823": "TACTICAL ASSAULT RIFLE ❗",
   "3358": "SHOVEL",
   "6451": "ELITE ASSAULT RIFLE ❗",
   "3739": "MINI SHIELD POTION",
   "4903": "STRIKE PISTOL ❗",
   "3585": "PREMIUM SHIELD POTION",
   "8257": "SHOTGUN ❗",
   "3192": "SULFUR",
   "6715": "AK RIFLE ❗",
   "6747": "REVOLVER ❗",
 };

 const aimbotPriority1 = [7533, 5619, 6823, 6451, 8257, 6715];
 const aimbotPriority2 = [7598, 7173, 4903, 6747, 8666];
 const unarmedSizes = [3138, 3600, 3362, 2728, 0];

 window.playerMap = new Map();
 window.nearbyItemCounts = new Map();
 window.radarMode = 'players';
 window.tracedItemKeys = new Map();

 function resolveWeaponName(totalHeldSize) {
   if (unarmedSizes.includes(totalHeldSize)) return "UNARMED";
   const sizeStr = totalHeldSize.toString();
   if (customHeldDict[sizeStr]) return customHeldDict[sizeStr];
   if (customHeldDict[(totalHeldSize - 462).toString()]) return customHeldDict[(totalHeldSize - 462).toString()];
   if (customHeldDict[(totalHeldSize - 224).toString()]) return customHeldDict[(totalHeldSize - 224).toString()];
   for (let b of unarmedSizes) {
     let pure = totalHeldSize - b;
     if (window.globalItemDict[pure.toString()]) {
       let name = window.globalItemDict[pure.toString()].name;
       if (/RIFLE|GUN|PISTOL|SMG|SNIPER|REVOLVER/.test(name)) name += " ❗";
       return name;
     }
   }
   return `Unknown [${totalHeldSize}]`;
 }

 function getWeaponPriority(totalHeldSize) {
   const checkSizes = [totalHeldSize, totalHeldSize - 462, totalHeldSize - 224];
   for (let s of checkSizes) {
     if (aimbotPriority1.includes(s)) return 3;
     if (aimbotPriority2.includes(s)) return 2;
   }
   return 1;
 }

 window.savedMarks = [];

 window.toggleMark = function(id) {
   let m = window.savedMarks.find(x => x.id === id);
   if (m) m.active = !m.active;
 };
 window.toggleLock = function(id) {
   let m = window.savedMarks.find(x => x.id === id);
   if (m) m.isLocked = !m.isLocked;
 };
 window.renameMark = function(id) {
   let m = window.savedMarks.find(x => x.id === id);
   if (m) {
     let newName = prompt("Enter new name for this mark:", m.name);
     if (newName && newName.trim() !== "") {
       m.name = newName.trim();
       if (m.sprite) scene.remove(m.sprite);
       m.sprite = makeTextSprite(m.name, "#ff0044");
       m.sprite.layers.set(LAYER_MAIN_ONLY);
       scene.add(m.sprite);
     }
   }
 };
 window.deleteMark = function(id) {
   let m = window.savedMarks.find(x => x.id === id);
   if (m && !m.isLocked) {
     if (m.sprite) scene.remove(m.sprite);
     window.savedMarks = window.savedMarks.filter(x => x.id !== id);
   }
 };
 window.clearAllMarks = function() {
   let unlockedMarks = window.savedMarks.filter(m => !m.isLocked);
   unlockedMarks.forEach(m => {
     if (m.sprite) scene.remove(m.sprite);
   });
   window.savedMarks = window.savedMarks.filter(m => m.isLocked);
 };

 window.setRadarMode = function(mode) {
   window.radarMode = mode;
   const btnP = document.getElementById('btn-radar-players');
   const btnI = document.getElementById('btn-radar-items');
   const btnM = document.getElementById('btn-radar-marks');
   if (btnP) {
     btnP.style.background = mode === 'players' ? 'rgba(0, 255, 0, 0.3)' : 'transparent';
     btnP.style.color = '#00ff00';
     btnP.style.border = '1px solid #00ff00';
   }
   if (btnI) {
     btnI.style.background = mode === 'items' ? 'rgba(0, 136, 255, 0.3)' : 'transparent';
     btnI.style.color = '#0088ff';
     btnI.style.border = '1px solid #0088ff';
   }
   if (btnM) {
     btnM.style.background = mode === 'marks' ? 'rgba(255, 0, 68, 0.3)' : 'transparent';
     btnM.style.color = '#ff0044';
     btnM.style.border = '1px solid #ff0044';
   }
 };

 window.toggleItemTracer = function(key, tierColor) {
   let filterKey = tierColor ? `${key}_${tierColor}` : key;
   let current = window.tracedItemKeys.get(filterKey);
   if (current === undefined) {
     window.tracedItemKeys.set(filterKey, 2);
   } else if (current === 2) {
     window.tracedItemKeys.set(filterKey, 0);
   } else {
     window.tracedItemKeys.delete(filterKey);
   }
 };

 window.resetTracers = function() {
   window.tracedItemKeys.clear();
 };

 // Categories and their controls
 const categories = {
   Aimbot: [{
       type: 'select',
       label: 'Aimbot (-)',
       key: 'aimbot',
       options: {
         Off: 0,
         LeftClick: 1,
         Always: 2
       }
     },
     {
       type: 'select',
       label: 'TriggerBot (=)',
       key: 'triggerBot',
       options: {
         Off: 0,
         LeftClick: 1,
         Always: 2
       }
     },
     {
       type: 'select',
       label: 'No Recoil',
       key: 'noRecoil',
       options: {
         Off: 0,
         Normal: 1,
         Silencer: 2
       }
     },
     {
       type: 'checkbox',
       label: 'All Enemies',
       key: 'allEnnemies'
     },
     {
       type: 'checkbox',
       label: 'Ignore Walls',
       key: 'aimbotIgnoreWall'
     },
     {
       type: 'checkbox',
       label: 'Aim Radius',
       key: 'aimRadius'
     },
     {
       type: 'checkbox',
       label: 'Silent Aim',
       key: 'silentAim'
     },
     {
       type: 'checkbox',
       label: 'Fast Reload',
       key: 'fastReload'
     },
     {
       type: 'checkbox',
       label: 'Auto Reload',
       key: 'autoReload'
     },
     {
       type: 'slider',
       label: 'Max Angle',
       key: 'maxAngleInRadians',
       min: 0.01,
       max: 0.5,
       step: 0.01
     },
     {
       type: 'slider',
       label: 'Height Line',
       key: 'heightLine',
       min: 0.25,
       max: 1.25,
       step: 0.01
     },
     {
       type: 'slider',
       label: 'Sneak Height',
       key: 'sneakHeight',
       min: 0.25,
       max: 0.9,
       step: 0.01
     },
     {
       type: 'slider',
       label: 'Aim Delay',
       key: 'aimDelay',
       min: 0,
       max: 100,
       step: 1
     },
     {
       type: 'slider',
       label: 'Aim Power X',
       key: 'aimPowerX',
       min: 0,
       max: 1,
       step: 0.01
     },
     {
       type: 'slider',
       label: 'Aim Power Y',
       key: 'aimPowerY',
       min: 0,
       max: 1,
       step: 0.01
     },
   ],
   Advanced: [{
       type: 'select',
       label: 'Gun Mode ([ ])',
       key: 'gunDelay',
       options: {
         None: 0,
         Combat: 1,
         Tactical: 2,
         Sniper: 3,
         Elite: 4,
         Surge: 5
       }
     },
     {
       type: 'select',
       label: "HvH Helper (; ')",
       key: 'autoHvH',
       options: {
         Off: 0,
         Jump: 1,
         Crouch: 2,
         Both: 3,
       }
     },
     {
       type: 'select',
       label: 'Target Order',
       key: 'targetOrder',
       options: {
         Angle: 0,
         Distance: 1
       }
     },
     {
       type: 'checkbox',
       label: 'Smart Targeting',
       key: 'smartTargeting'
     },
     {
       type: 'checkbox',
       label: 'Auto Gun Mode',
       key: 'autoGunMode'
     },
     {
       type: 'checkbox',
       label: 'Spawn Ignore',
       key: 'spawnIgnore'
     },
     {
       type: 'checkbox',
       label: 'Water Fix',
       key: 'waterFix'
     },
     {
       type: 'checkbox',
       label: 'Sniper No Predict',
       key: 'sniperNoPrediction'
     },
     {
       type: 'checkbox',
       label: 'Multipoint',
       key: 'multiPoint'
     },
     {
       type: 'checkbox',
       label: 'Show Raycast Points',
       key: 'showRaycastPoints'
     },
     {
       type: 'slider',
       label: 'Raycast Interval',
       key: 'raycastInterval',
       min: 1,
       max: 20,
       step: 1
     },
     {
       type: 'slider',
       label: 'Point Offset',
       key: 'multiPointOffset',
       min: 0.05,
       max: 0.175,
       step: 0.005
     },
     {
       type: 'slider',
       label: 'Sniper Offset',
       key: 'multiPointOffsetForSniper',
       min: 0.05,
       max: 0.175,
       step: 0.005
     },
     {
       type: 'slider',
       label: 'Jump Offset',
       key: 'jumpOffset',
       min: 0,
       max: 0.25,
       step: 0.01
     },
     {
       type: 'slider',
       label: 'Prediction',
       key: 'prediction',
       min: 0,
       max: 5,
       step: 0.05
     },
     {
       type: 'slider',
       label: 'Stand Up Delay',
       key: 'standUpDelay',
       min: 0,
       max: 200,
       step: 5
     },
   ],
   Render: [{
       type: 'select',
       label: 'Show Players',
       key: 'showPlayer',
       options: {
         Off: 0,
         Enemies: 1,
         All: 2
       }
     },
     {
       type: 'select',
       label: 'Show Lines',
       key: 'showLine',
       options: {
         Off: 0,
         Enemies: 1,
         All: 2
       }
     },
     {
       type: 'select',
       label: 'Show Outline',
       key: 'showOutline',
       options: {
         Off: 0,
         Enemies: 1,
         All: 2
       }
     },
     {
       type: 'select',
       label: 'Show Box',
       key: 'showBox',
       options: {
         Off: 0,
         Enemies: 1,
         All: 2
       }
     },
     {
       type: 'select',
       label: 'Show Wireframe',
       key: 'showWireframe',
       options: {
         Off: 0,
         Enemies: 1,
         All: 2
       }
     },
     {
       type: 'select',
       label: 'Show 2d Box',
       key: 'show2dBox',
       options: {
         Off: 0,
         Enemies: 1,
         All: 2
       }
     },
     {
       type: 'select',
       label: 'Show Dir Arrow',
       key: 'showDirArrow',
       options: {
         Off: 0,
         Enemies: 1,
         All: 2
       }
     },
     {
       type: 'select',
       label: 'X-Ray (.)',
       key: 'xray',
       options: {
         Off: 0,
         Wireframe: 1,
         Xray: 2
       }
     },
     {
       type: 'select',
       label: 'Crosshair',
       key: 'customCrosshair',
       options: {
         Off: 0,
         Normal: 1,
         Always: 2
       }
     },
     {
       type: 'slider',
       label: 'Arrow Length',
       key: 'dirArrowLength',
       min: 0.5,
       max: 3,
       step: 0.1
     },
     {
       type: 'slider',
       label: 'Enemy Distance',
       key: 'ennemyDistance',
       min: 10,
       max: 100,
       step: 1
     },
     {
       type: 'slider',
       label: 'Map Zoom',
       key: 'mapZoom',
       min: 20,
       max: 100,
       step: 1
     },
     {
       type: 'slider',
       label: 'Map Offset Z',
       key: 'mapOffsetZ',
       min: -50,
       max: 50,
       step: 1
     },
     {
       type: 'slider',
       label: 'Zoom (v b n)',
       key: 'zoom',
       min: 1,
       max: 4,
       step: 0.01
     },
     {
       type: 'slider',
       label: 'Item Limit',
       key: 'itemLimit',
       min: 0,
       max: 200,
       step: 1
     },
     {
       type: 'checkbox',
       label: 'Distance Tracers',
       key: 'distanceTracers'
     },
     {
       type: 'checkbox',
       label: 'Rainbow',
       key: 'rainbow'
     },
     {
       type: 'checkbox',
       label: 'Show Name Tags',
       key: 'showNameTags'
     },
     {
       type: 'checkbox',
       label: 'Held Item ESP',
       key: 'heldItemEsp'
     },
     {
       type: 'checkbox',
       label: 'Show Ores',
       key: 'oreEsp'
     },
     {
       type: 'checkbox',
       label: 'Show Chests',
       key: 'chestEsp'
     },
     {
       type: 'checkbox',
       label: 'Show Dungeon Blocks',
       key: 'dungeonBlockEsp'
     },
     {
       type: 'checkbox',
       label: 'Show Items',
       key: 'showItems'
     },
     {
       type: 'checkbox',
       label: 'Show Item Names',
       key: 'showItemNames'
     },
     {
       type: 'checkbox',
       label: 'Mark Position (U)',
       key: 'markPosition'
     },
     {
       type: 'checkbox',
       label: 'Show Radar',
       key: 'showRadar'
     },
   ],
   Tools: [{
       type: 'select',
       label: 'Sprint (Up Arr)',
       key: 'sprint',
       options: {
         Off: 0,
         On: 1
       }
     },
     {
       type: 'select',
       label: 'Freecam (Down Arr)',
       key: 'freecam',
       options: {
         Off: 0,
         On: 1,
         Spec: 2
       }
     },
     {
       type: 'select',
       label: 'Freelook (\\)',
       key: 'freelook',
       options: {
         Off: 0,
         On: 1,
       }
     },
     {
       type: 'select',
       label: 'Twerk',
       key: 'twerk',
       options: {
         Off: 0,
         Spam: 1,
         Hold: 2,
       }
     },
     {
       type: 'select',
       label: 'Third Person Cam (L Ctrl)',
       key: 'thirdPerson',
       options: {
         Off: 0,
         On: 1,
       }
     },
     {
       type: 'slider',
       label: 'Freecam Speed',
       key: 'freecamSpeed',
       min: 0.1,
       max: 5,
       step: 0.1
     },
     {
       type: 'slider',
       label: 'Custom Fov',
       key: 'customFov',
       min: 20,
       max: 160,
       step: 0.1
     },
     {
       type: 'slider',
       label: 'Bot Yaw',
       key: 'botYaw',
       min: -180,
       max: 180,
       step: 0.1
     },
     {
       type: 'slider',
       label: 'Bot Pitch',
       key: 'botPitch',
       min: -90,
       max: 90,
       step: 0.1
     },
     {
       type: 'select',
       label: 'Detect Bots',
       key: 'botDetection',
       options: {
         Off: 0,
         Rotation: 1,
         Tower: 2,
         Both: 3
       }
     },
     {
       type: 'checkbox',
       label: 'Ignore Bots',
       key: 'ignoreBots'
     },
     {
       type: 'checkbox',
       label: 'Spinbot',
       key: 'spinbot'
     },
     {
       type: 'checkbox',
       label: 'Lock FOV',
       key: 'lockFov'
     },
     {
       type: 'checkbox',
       label: 'Hide viewmodel',
       key: 'hideViewModel'
     },
     {
       type: 'checkbox',
       label: 'Auto Respawn',
       key: 'autoRespawn'
     },
     {
       type: 'checkbox',
       label: 'Auto Claim Ads',
       key: 'autoClaimAds'
     },
     {
       type: 'checkbox',
       label: 'Anti AFK',
       key: 'antiAFK'
     },
     {
       type: 'checkbox',
       label: 'Player Count',
       key: 'playerCount'
     },
     {
       type: 'checkbox',
       label: 'Ad Blocker',
       key: 'adBlock'
     },
     {
       type: 'checkbox',
       label: 'Hack List',
       key: 'hackList'
     },
     {
       type: 'checkbox',
       label: 'Water Mark',
       key: 'waterMark'
     },
     {
       type: 'checkbox',
       label: 'Ghost ESP',
       key: 'ghostEsp'
     },
     {
       type: 'checkbox',
       label: 'Ghost Tracers',
       key: 'ghostTracers'
     },
   ],
   Config: [{
       type: 'text',
       label: 'Config Name',
       key: 'configName',
       value: 'qeqehax'
     },
     {
       type: 'button',
       label: 'Export Config',
       action: exportConfig
     },
     {
       type: 'button',
       label: 'Import Config',
       action: importConfig
     },
     {
       type: 'button',
       label: 'Reset Config',
       action: resetConfig
     },
     {
       type: 'button',
       label: 'Manage Friends',
       action: openFriendsPanel
     },
     {
       type: 'button',
       label: 'Reset GUI',
       action: resetGuiPositions
     },
     {
       type: 'color',
       label: 'Enemy Color',
       key: 'enemyColor'
     },
     {
       type: 'color',
       label: 'Team Color',
       key: 'teamColor'
     },
     {
       type: 'color',
       label: 'Friend Color',
       key: 'friendColor'
     },
     {
       type: 'color',
       label: 'GUI Color',
       key: 'guiColor'
     },
     {
       type: 'color',
       label: 'Bot Color',
       key: 'botColor'
     },
   ],
 };

 // Default config for reset
 const defaultConfig = JSON.stringify(qeqehaxConfig);

 function resetGuiPositions() {
   // Reset watermark position
   watermark.style.top = '50px';
   watermark.style.left = '100px';

   // Reset player count position
   playerCountElement.style.top = '50px';
   playerCountElement.style.left = '400px';

   // Reset hack list position
   hackListElement.style.top = '30%';
   hackListElement.style.left = '';
   hackListElement.style.right = '0px';

   // Reset GUI panels
   document.querySelectorAll('.gui-panel').forEach((panel, index) => {
     panel.style.top = '100px';
     panel.style.left = `${200 + index * 250}px`;
   });
 }

 const colors = {
   ennemy: new THREE.Color(qeqehaxConfig.enemyColor),
   player: new THREE.Color(qeqehaxConfig.teamColor),
   friend: new THREE.Color(qeqehaxConfig.friendColor),
   bot: new THREE.Color(qeqehaxConfig.botColor),
   self: new THREE.Color(0x00FFFF)
 };
 const outlineMats = {
   ennemy: new THREE.LineBasicMaterial({
     color: qeqehaxConfig.enemyColor
   }),
   player: new THREE.LineBasicMaterial({
     color: qeqehaxConfig.teamColor
   }),
   friend: new THREE.LineBasicMaterial({
     color: qeqehaxConfig.friendColor
   }),
   bot: new THREE.LineBasicMaterial({
     color: qeqehaxConfig.botColor
   }),
   chunk: new THREE.LineBasicMaterial({
     color: colors.friend
   })
 };
 const meshMats = {
   ennemy: new THREE.MeshBasicMaterial({
     color: qeqehaxConfig.enemyColor,
     transparent: true,
     opacity: 0.35
   }),
   player: new THREE.MeshBasicMaterial({
     color: qeqehaxConfig.teamColor,
     transparent: true,
     opacity: 0.35
   }),
   friend: new THREE.MeshBasicMaterial({
     color: qeqehaxConfig.friendColor,
     transparent: true,
     opacity: 0.35
   }),
   bot: new THREE.MeshBasicMaterial({
     color: qeqehaxConfig.botColor,
     transparent: true,
     opacity: 0.35
   }),
 };
 const boxMeshMats = {
   ennemy: new THREE.MeshBasicMaterial({
     color: qeqehaxConfig.enemyColor,
     transparent: true,
     opacity: meshMats.ennemy.opacity / 2
   }),
   player: new THREE.MeshBasicMaterial({
     color: qeqehaxConfig.teamColor,
     transparent: true,
     opacity: meshMats.player.opacity / 2
   }),
   friend: new THREE.MeshBasicMaterial({
     color: qeqehaxConfig.friendColor,
     transparent: true,
     opacity: meshMats.friend.opacity / 2
   }),
   bot: new THREE.MeshBasicMaterial({
     color: qeqehaxConfig.botColor,
     transparent: true,
     opacity: meshMats.bot.opacity / 2
   }),
   self: new THREE.MeshBasicMaterial({
     color: colors.self,
     transparent: true,
     opacity: 0.25
   })
 };

 // Create a panel for each category
 function createPanel(category, controls, index) {
   const panel = document.createElement('div');
   panel.className = 'gui-panel';
   panel.style.left = `${200 + index * 250}px`;
   panel.style.top = `${100}px`;
   panel.innerHTML = `<div class="title">${category}</div>`;
   controls.forEach(control => {
     const controlElement = document.createElement('div');
     controlElement.className = 'control';
     let input;
     if (control.type === 'checkbox') {
       input = document.createElement('input');
       input.type = 'checkbox';
       input.checked = qeqehaxConfig[control.key];
       input.addEventListener('change', () => {
         qeqehaxConfig[control.key] = input.checked;
         saveConfig();
       });
     } else if (control.type === 'select') {
       input = document.createElement('select');
       for (let option in control.options) {
         const opt = document.createElement('option');
         opt.value = control.options[option];
         opt.text = option;
         input.appendChild(opt);
       }
       input.value = qeqehaxConfig[control.key];
       input.addEventListener('change', () => {
         qeqehaxConfig[control.key] = parseInt(input.value);
         saveConfig();
       });
     } else if (control.type === 'slider') {
       const sliderContainer = document.createElement('div');
       sliderContainer.className = 'slider-container';

       input = document.createElement('input');
       input.type = 'range';
       input.min = control.min;
       input.max = control.max;
       input.step = control.step;
       input.value = qeqehaxConfig[control.key];

       const numberInput = document.createElement('input');
       numberInput.type = 'number';
       numberInput.min = control.min;
       numberInput.max = control.max;
       numberInput.step = control.step;
       numberInput.value = qeqehaxConfig[control.key];

       input.addEventListener('input', () => {
         qeqehaxConfig[control.key] = parseFloat(input.value);
         numberInput.value = input.value;
         saveConfig();
       });

       numberInput.addEventListener('change', () => {
         let value = parseFloat(numberInput.value);
         if (value < control.min) value = control.min;
         if (value > control.max) value = control.max;
         qeqehaxConfig[control.key] = value;
         input.value = value;
         saveConfig();
       });

       sliderContainer.appendChild(input);
       sliderContainer.appendChild(numberInput);
       controlElement.innerHTML = `<label>${control.label}</label>`;
       controlElement.appendChild(sliderContainer);
     } else if (control.type === 'text') {
       input = document.createElement('input');
       input.type = 'text';
       input.value = control.value;
       input.addEventListener('change', () => {
         qeqehaxConfig[control.key] = input.value;
         saveConfig();
       });
     } else if (control.type === 'button') {
       input = document.createElement('button');
       input.textContent = control.label;
       input.addEventListener('click', control.action);
     } else if (control.type === 'color') {
       input = document.createElement('input');
       input.type = 'color';
       input.value = qeqehaxConfig[control.key];
       input.addEventListener('input', () => {
         qeqehaxConfig[control.key] = input.value;
         updateMaterials(); // Update ESP materials
         updateGuiStyles(); // Update GUI styles
         saveConfig();
       });
     }
     if (control.type !== 'slider') {
       controlElement.innerHTML = `<label>${control.label}</label>`;
       controlElement.appendChild(input);
     }
     panel.appendChild(controlElement);
   });
   guiContainer.appendChild(panel);
   makeDraggable(panel);
 }

 let colorsDirty = false;

 function updateMaterials() {
   colors.ennemy.set(qeqehaxConfig.enemyColor);
   colors.player.set(qeqehaxConfig.teamColor);
   colors.friend.set(qeqehaxConfig.friendColor);
   colors.bot.set(qeqehaxConfig.botColor);

   meshMats.ennemy.color.set(qeqehaxConfig.enemyColor);
   meshMats.player.color.set(qeqehaxConfig.teamColor);
   meshMats.friend.color.set(qeqehaxConfig.friendColor);
   meshMats.bot.color.set(qeqehaxConfig.botColor);

   outlineMats.ennemy.color.set(qeqehaxConfig.enemyColor);
   outlineMats.player.color.set(qeqehaxConfig.teamColor);
   outlineMats.friend.color.set(qeqehaxConfig.friendColor);
   outlineMats.bot.color.set(qeqehaxConfig.botColor);

   boxMeshMats.ennemy.color.set(qeqehaxConfig.enemyColor);
   boxMeshMats.player.color.set(qeqehaxConfig.teamColor);
   boxMeshMats.friend.color.set(qeqehaxConfig.friendColor);
   boxMeshMats.bot.color.set(qeqehaxConfig.botColor);

   colorsDirty = true;
 }

 function updateGuiStyles() {
   document.querySelectorAll('.gui-panel').forEach(panel => {
     panel.style.background = `rgba(${parseInt(qeqehaxConfig.guiColor.slice(1, 3), 16)}, ${parseInt(qeqehaxConfig.guiColor.slice(3, 5), 16)}, ${parseInt(qeqehaxConfig.guiColor.slice(5, 7), 16)}, 0.8)`;
   });
 }

 // Config management functions
 function exportConfig() {
   updateGUI();
   const currentConfig = JSON.stringify(qeqehaxConfig, null, 2);
   const element = document.createElement('a');
   element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(currentConfig));
   element.setAttribute('download', qeqehaxConfig.configName + '.json');
   element.style.display = 'none';
   document.body.appendChild(element);
   element.click();
   document.body.removeChild(element);
 }

 function importConfig() {
   const input = document.createElement('input');
   input.type = 'file';
   input.accept = '.json';
   input.onchange = (e) => {
     const file = e.target.files[0];
     const reader = new FileReader();
     reader.onload = (e) => {
       const loadedConfig = JSON.parse(e.target.result);
       Object.assign(qeqehaxConfig, loadedConfig);
       guiContainer.innerHTML = '';
       Object.keys(categories).forEach((category, index) => {
         createPanel(category, categories[category], index);
       });
       createRadarPanel();
       updateGUI();
       saveConfig();
     };
     reader.readAsText(file);
   };
   input.click();
 }

 function resetConfig() {
   Object.assign(qeqehaxConfig, JSON.parse(defaultConfig));
   guiContainer.innerHTML = '';
   Object.keys(categories).forEach((category, index) => {
     createPanel(category, categories[category], index);
   });
   createRadarPanel();
   localStorage.removeItem('qeqehax');
 }

 let friendsPanelInterval = null;

 function openFriendsPanel() {
   if (document.getElementById('friends-panel')) return;
   const panel = document.createElement('div');
   panel.className = 'gui-panel';
   panel.id = 'friends-panel';
   panel.style.left = '400px';
   panel.style.top = '100px';
   panel.style.width = '260px';
   panel.innerHTML = `<div class="title" style="display:flex; justify-content:space-between; align-items:center;">
 		<span>Manage Friends</span>
 		<span id="friends-close" style="cursor:pointer; color:#ff4444; font-size:14px; padding:0 4px;">✕</span>
 	</div>
 	<div style="display:flex; gap:4px; margin-bottom:8px;">
 		<input type="text" id="friends-search" placeholder="Search..." style="flex:1; background:rgba(0,0,0,0.4); border:1px solid #335; color:#e6f0ff; border-radius:4px; padding:4px 6px; font-size:11px; outline:none;">
 		<select id="friends-filter" style="background:rgba(0,0,0,0.4); border:1px solid #335; color:#e6f0ff; border-radius:4px; padding:4px 2px; font-size:10px; outline:none;">
 			<option value="all">Show All</option>
 			<option value="friends">Show Friends</option>
 			<option value="others">Show Others</option>
 		</select>
 	</div>
 	<div id="friends-list" style="max-height:400px; overflow-y:auto; overflow-x:hidden; font-size:12px; color:#e6f0ff;"></div>`;
   guiContainer.appendChild(panel);
   makeDraggable(panel);
   panel.querySelector('#friends-close').addEventListener('mousedown', closeFriendsPanel);
   panel.querySelector('#friends-search').addEventListener('input', updateFriendsList);
   panel.querySelector('#friends-filter').addEventListener('change', updateFriendsList);
   updateFriendsList();
   friendsPanelInterval = setInterval(updateFriendsList, 500);
 }

 function closeFriendsPanel() {
   const panel = document.getElementById('friends-panel');
   if (panel) panel.remove();
   if (friendsPanelInterval) {
     clearInterval(friendsPanelInterval);
     friendsPanelInterval = null;
   }
 }

 function updateFriendsList() {
   const list = document.getElementById('friends-list');
   if (!list) return;
   const search = (document.getElementById('friends-search')?.value || '').toLowerCase();
   const filter = document.getElementById('friends-filter')?.value || 'all';
   const entries = [];
   if (window.playerMap) {
     for (const [name, data] of window.playerMap.entries()) {
       entries.push({
         name,
         dist: data.dist,
         isFriend: qeqehaxConfig.friends.includes(name)
       });
     }
   }
   if (filter === 'friends') {
     qeqehaxConfig.friends.forEach(name => {
       if (!entries.some(e => e.name === name)) {
         entries.push({
           name,
           dist: null,
           isFriend: true
         });
       }
     });
   }
   const filtered = entries.filter(e => {
     if (search && !e.name.toLowerCase().includes(search)) return false;
     if (filter === 'friends') return e.isFriend;
     if (filter === 'others') return !e.isFriend;
     return true;
   }).sort((a, b) => (a.dist ?? 9999) - (b.dist ?? 9999));
   if (filtered.length === 0) {
     list.innerHTML = '<div style="color:#ffcc00; font-size:11px; text-align:center; padding:8px;">No players found</div>';
     return;
   }
   let html = '';
   filtered.forEach(e => {
     const distText = e.dist !== null ? `${e.dist}m` : '—';
     const checked = e.isFriend ? 'checked' : '';
     const color = e.isFriend ? '#4444ff' : '#e6f0ff';
     html += `<div class="radar-row" style="color:${color}; display:flex; align-items:center; margin-bottom:4px; padding:2px 4px;">
 			<span style="flex-grow:1; overflow:hidden; text-overflow:ellipsis; font-weight:bold; font-size:11px;">${e.name}</span>
 			<span style="margin-left:auto; color:#00ffff; font-size:11px; font-weight:bold; margin-right:8px;">${distText}</span>
 			<input type="checkbox" ${checked} data-friend-name="${e.name}" style="cursor:pointer; flex-shrink:0;">
 		</div>`;
   });
   list.innerHTML = html;
   list.querySelectorAll('input[type="checkbox"]').forEach(cb => {
     cb.addEventListener('change', (ev) => {
       const name = ev.target.dataset.friendName;
       if (ev.target.checked) {
         if (!qeqehaxConfig.friends.includes(name)) qeqehaxConfig.friends.push(name);
       } else {
         const idx = qeqehaxConfig.friends.indexOf(name);
         if (idx !== -1) qeqehaxConfig.friends.splice(idx, 1);
       }
       friends = qeqehaxConfig.friends;
       saveConfig();
     });
   });
 }

 function saveConfig() {
   updateGUI();
   localStorage.setItem('qeqehax', JSON.stringify(qeqehaxConfig));
   hackListDirty = true;
 }

 // Load saved config
 const savedConfig = localStorage.getItem('qeqehax');
 if (savedConfig) {
   console.log('Loaded config', savedConfig);
   Object.assign(qeqehaxConfig, JSON.parse(savedConfig));
   updateMaterials();
   updateGuiStyles();
 }

 // Create panels
 Object.keys(categories).forEach((category, index) => {
   createPanel(category, categories[category], index);
 });

 // Make panels draggable
 let panelZIndex = 1;

 function makeDraggable(element) {
   let isDragging = false;
   let startX, startY;
   element.addEventListener('mousedown', (e) => {
     if (e.target.closest('.title') && !e.target.closest('[id$="-close"]')) {
       isDragging = true;
       startX = e.clientX - element.offsetLeft;
       startY = e.clientY - element.offsetTop;
       element.style.zIndex = ++panelZIndex;
     }
   });
   document.addEventListener('mousemove', (e) => {
     if (isDragging) {
       element.style.left = `${e.clientX - startX}px`;
       element.style.top = `${e.clientY - startY}px`;
     }
   });
   document.addEventListener('mouseup', () => {
     isDragging = false;
   });
 }

 // Toggle GUI visibility
 let guiVisible = true;
 document.addEventListener('keydown', (e) => {
   if (e.code === 'ShiftRight') {
     guiVisible = !guiVisible;
     guiContainer.style.display = guiVisible ? 'flex' : 'none';
     if (e.target && e.target.blur) e.target.blur();
   }
 });

 // Styles
 const guiStyle = document.createElement('style');
 guiStyle.innerHTML = `
#custom-gui {
    display: flex;
    gap: 10px;
}
.gui-panel {
    background: rgba(0, 0, 64, 0.8);
    border-radius: 8px;
    padding: 10px;
    width: 225px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    position: absolute;
}
.title {
    color: #fff;
    font-weight: bold;
    margin-bottom: 10px;
    cursor: grab;
    text-align: center;
}
.control {
    margin-bottom: 8px;
    display: flex;
    align-items: center;
}
label {
    color: #e6f0ff;
    margin-right: 5px;
    flex: 1;
}
input[type="checkbox"], select, input[type="range"], input[type="text"], button {
    background: rgba(0, 51, 102, 0.7);
    color: #fff;
    border: none;
    padding: 5px;
    border-radius: 4px;
}
input[type="range"] {
    width: 75px;
    margin: 0 5px;
    padding: 0;
    height: 20px;
    -webkit-appearance: none;
    background: transparent;
}
input[type="range"]::-webkit-slider-runnable-track {
    width: 100%;
    height: 6px;
    background: rgba(0, 51, 102, 0.7);
    border-radius: 3px;
}
input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 14px;
    height: 14px;
    background: #fff;
    border-radius: 50%;
    margin-top: -4px;
    cursor: pointer;
}
input[type="range"]::-moz-range-track {
    width: 100%;
    height: 6px;
    background: rgba(0, 51, 102, 0.7);
    border-radius: 3px;
}
input[type="range"]::-moz-range-thumb {
    width: 14px;
    height: 14px;
    background: #fff;
    border: none;
    border-radius: 50%;
    cursor: pointer;
}
input[type="number"] {
    width: 50px;
    background: rgba(0, 51, 102, 0.7);
    color: #fff;
    border: none;
    padding: 5px;
    border-radius: 4px;
}
.slider-container {
    display: flex;
    align-items: center;
    flex: 1;
}
button {
    cursor: pointer;
    flex: 1;
}
button:hover, select:hover, input[type="range"]:hover, input[type="number"]:hover {
    background: rgba(0, 68, 136, 0.9);
}
input[type="range"]:hover::-webkit-slider-thumb {
    background: #e6f0ff;
}
input[type="range"]:hover::-moz-range-thumb {
    background: #e6f0ff;
}
.hack-item {
    color: #e6f0ff;
    font-size: 14px;
    text-align: center;
    width: 100%;
}
#hack-list {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
}
.hack-list-item {
    color: #e6f0ff;
    font-size: 16px;
    text-align: center;
    width: 100%;
}
#custom-watermark {
    background: linear-gradient(45deg, red, orange, yellow, green, blue, indigo, violet, red);
    background-size: 200% 200%;
    animation: rainbow 99s linear infinite;
}
@keyframes rainbow {
    0% { background-position: 0% 0%; }
    100% { background-position: 200% 200%; }
}
#radar-panel .radar-row {
    display: flex; align-items: center; margin-bottom: 6px; padding: 2px 4px; border-radius: 4px;
}
#radar-panel .radar-row .dist-text {
    margin-left: auto; color: #00ffff; font-size: 11px; font-weight: bold;
}
#radar-content button {
    flex: none;
}
#radar-content::-webkit-scrollbar { width: 4px; }
#radar-content::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.3); border-radius: 4px; }
`;
 document.head.appendChild(guiStyle);

 function createRadarPanel() {
   const existing = document.getElementById('radar-panel');
   if (existing) existing.remove();
   const panel = document.createElement('div');
   panel.className = 'gui-panel';
   panel.id = 'radar-panel';
   const numCategories = Object.keys(categories).length;
   panel.style.left = `${200 + numCategories * 250}px`;
   panel.style.top = '100px';
   panel.innerHTML = `<div class="title">Radar</div>
 		<div style="display: flex; gap: 4px; margin-bottom: 8px;">
 			<button id="btn-radar-players" style="flex: 1; font-size: 10px; font-weight: bold; padding: 4px 0; border: 1px solid #00ff00; background: rgba(0, 255, 0, 0.3); color: #00ff00;">PLAYERS</button>
 			<button id="btn-radar-items" style="flex: 1; font-size: 10px; font-weight: bold; padding: 4px 0; border: 1px solid #0088ff; background: transparent; color: #0088ff;">ITEMS</button>
 			<button id="btn-radar-marks" style="flex: 1; font-size: 10px; font-weight: bold; padding: 4px 0; border: 1px solid #ff0044; background: transparent; color: #ff0044;">MARKS</button>
 		</div>
 		<div id="radar-content" style="max-height: 400px; overflow-y: auto; overflow-x: hidden; font-size: 12px; color: #e6f0ff;"></div>`;
   panel.querySelector('#btn-radar-players').addEventListener('mousedown', () => window.setRadarMode('players'));
   panel.querySelector('#btn-radar-items').addEventListener('mousedown', () => window.setRadarMode('items'));
   panel.querySelector('#btn-radar-marks').addEventListener('mousedown', () => window.setRadarMode('marks'));
   guiContainer.appendChild(panel);
   makeDraggable(panel);
 }
 createRadarPanel();

 function updateGUI() {
   document.querySelectorAll('.gui-panel .control').forEach(control => {
     const input = control.querySelector('input, select');
     if (!input) return;
     const label = control.querySelector('label').textContent;
     const controlConfig = Object.values(categories).flat().find(c => c.label === label);
     if (!controlConfig) return;

     const key = controlConfig.key;
     if (controlConfig.type === 'checkbox') {
       input.checked = qeqehaxConfig[key];
       if (key === 'waterMark') {
         watermark.style.display = qeqehaxConfig.waterMark ? 'block' : 'none';
       }
       if (key === 'playerCount') {
         playerCountElement.style.display = qeqehaxConfig.playerCount ? 'block' : 'none';
       }
       if (key === 'hackList') {
         hackListElement.style.display = qeqehaxConfig.hackList ? 'block' : 'none';
       }
     } else if (controlConfig.type === 'select') {
       input.value = qeqehaxConfig[key];
       if (typeof qeqehaxConfig[key] === 'boolean') qeqehaxConfig[key] = 0;
     } else if (controlConfig.type === 'slider') {
       input.value = qeqehaxConfig[key];
       const numberInput = control.querySelector('input[type="number"]');
       if (numberInput) numberInput.value = qeqehaxConfig[key];
     } else if (controlConfig.type === 'text') {
       input.value = qeqehaxConfig[key];
     } else if (controlConfig.type === 'color') {
       input.value = qeqehaxConfig[key];
     }
   });
   updateGuiStyles(); // Apply GUI color
 }

 // Replace the key bindings event listener (lines 663-693)
 let targetIndex = 0;
 document.addEventListener('keydown', (e) => {
   const isInputField = e.target && (e.target.isContentEditable || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement);
   if (isInputField) return;
   let configChanged = false;
   if (e.key === '-' || e.key === '_') {
     qeqehaxConfig.aimbot = (qeqehaxConfig.aimbot + 1) % 3;
     configChanged = true;
   }
   if (e.key === '=' || e.key === '+') {
     qeqehaxConfig.triggerBot = (qeqehaxConfig.triggerBot + 1) % 3;
     configChanged = true;
   }
   if (e.key === '.' || e.key === '>') {
     qeqehaxConfig.xray = (qeqehaxConfig.xray + 1) % 3;
     configChanged = true;
   }
   if (e.key === 'ArrowUp') {
     qeqehaxConfig.sprint = (qeqehaxConfig.sprint + 1) % 2;
     configChanged = true;
   }
   if (e.key === ';' || e.key === ':') {
     qeqehaxConfig.autoHvH = (qeqehaxConfig.autoHvH + 1) % 4;
     configChanged = true;
   }
   if (e.key === '"' || e.key === "'") {
     qeqehaxConfig.autoHvH = (qeqehaxConfig.autoHvH - 1);
     while (qeqehaxConfig.autoHvH < 0) qeqehaxConfig.autoHvH += 4;
     configChanged = true;
   }
   if (e.key === '[' || e.key === '{') {
     qeqehaxConfig.gunDelay = (qeqehaxConfig.gunDelay + 1) % 6;
     configChanged = true;
   }
   if (e.key === ']' || e.key === '}') {
     qeqehaxConfig.gunDelay = (qeqehaxConfig.gunDelay - 1);
     while (qeqehaxConfig.gunDelay < 0) qeqehaxConfig.gunDelay += 6;
     configChanged = true;
   }
   if (e.key === 'ArrowDown') {
     qeqehaxConfig.freecam = (qeqehaxConfig.freecam + 1) % 3;
     resetFcKeys();
     if (qeqehaxConfig.freecam) {
       ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft'].forEach(c => fcPassthrough.add(c));
     }
     configChanged = true;
   }
   if (e.key === '|' || e.key === '\\') {
     qeqehaxConfig.freelook = (qeqehaxConfig.freelook + 1) % 2;
     configChanged = true;
   }
   if (e.key === 'Control') {
     qeqehaxConfig.thirdPerson = (qeqehaxConfig.thirdPerson + 1) % 2;
     configChanged = true;
   }
   if (e.key === 'ArrowLeft') {
     targetIndex--;
   }

   if (e.key === 'ArrowRight') {
     targetIndex++;
   }
   if (e.key === 'e' || e.key === 'E') {
     if (qeqehaxConfig.autoClaimAds) {
       setTimeout(() => {
         claimAds();
       }, 100);
     }
   }
   if (e.key === 'u' || e.key === 'U') {
     if (qeqehaxConfig.markPosition && typeof camera !== 'undefined' && camera.position) {
       let pos = camera.position.clone();
       pos.y -= 1;
       let id = Date.now();
       let pointName = `MARK NO. ${window.savedMarks.length + 1}`;
       let sprite = makeTextSprite(pointName, "#ff0044");
       sprite.layers.set(LAYER_MAIN_ONLY);
       scene.add(sprite);
       window.savedMarks.push({
         id: id,
         pos: pos,
         sprite: sprite,
         active: true,
         name: pointName,
         isLocked: false
       });
     }
   }
   const switched = N => (N && N >= 1 && N <= 5);
   if (switched(e.key)) configChanged = true;
   if (configChanged) {
     saveConfig(); // Save the updated config
     updateGUI(); // Refresh the GUI to reflect the new config
   }
 });

 // No-recoil
 let foundRecoil = false;
 let isShootFrame = false;
 let bulletsFired = 0;
 const arrayPushHandler = {
   apply: function(target, thisArg, argumentsList) {
     if (!foundRecoil && argumentsList.length === 1) {
       const item = argumentsList[0];
       if (item && typeof item === 'object') {
         const keys = Object.keys(item);
         if (keys.length === 44) {
           for (const key in item) {
             if (item[key] === 0.3) {
               console.log('Recoil key found', key);
               foundRecoil = true;
               let last = performance.now();
               Object.defineProperty(Object.prototype, key, {
                 get: () => {
                   let diff = Math.abs(performance.now() - last - fpsCounter.frameTime);
                   last = performance.now();
                   if (diff > fpsCounter.frameTime && qeqehaxConfig.noRecoil !== 2) {
                     isShootFrame = true;
                     bulletsFired++;
                   }
                   last = performance.now();
                   if (qeqehaxConfig.noRecoil === 2) {
                     isShootFrame = true
                     bulletsFired++;
                     throw ("pdlmac");
                   }
                   return qeqehaxConfig.noRecoil != 0 ? 0 : item[key];
                 },
                 set: () => {}
               });
             }
           }
         }
       }
     }
     return Reflect.apply(...arguments);
   }
 };
 Array.prototype.push = new Proxy(Array.prototype.push, arrayPushHandler);

 // Mouse events
 let isLeftClick = false;
 let isRightClick = false;
 document.addEventListener('mousedown', (e) => {
   if (e.button === 0) {
     isLeftClick = true;
   }
   if (e.button === 2) {
     isRightClick = true;
   }
 });
 document.addEventListener('mouseup', (e) => {
   if (e.button === 0) {
     isLeftClick = false;
   }
   if (e.button === 2) {
     isRightClick = false;
   }
 });

 // Key state tracking
 const keysDown = new Set();
 const keyDown = (key) => keysDown.has(key);
 const fcKeys = {
   w: false,
   a: false,
   s: false,
   d: false,
   space: false,
   shift: false
 };
 const resetFcKeys = () => {
   for (const k in fcKeys) fcKeys[k] = false;
 };
 const fcPassthrough = new Set();

 document.addEventListener('keydown', (e) => {
   const isInputField = e.target && (e.target.isContentEditable || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement);
   if (isInputField) return;
   keysDown.add(e.key.toLowerCase());
   if ((e.key === 'r' || e.key === 'R') && qeqehaxConfig.fastReload) {
     setTimeout(() => {
       document.dispatchEvent(new WheelEvent('wheel', {
         deltaY: 1,
         deltaX: 0,
         deltaMode: 0,
         bubbles: true
       }));
       setTimeout(() => {
         document.dispatchEvent(new WheelEvent('wheel', {
           deltaY: -1,
           deltaX: 0,
           deltaMode: 0,
           bubbles: true
         }));
       }, 60);
     }, 60);
   }
 });

 document.addEventListener('keyup', (e) => {
   keysDown.delete(e.key.toLowerCase());
 });

 // Freecam WASD key interception (capture phase, blocks game input)
 window.addEventListener('keydown', (e) => {
   if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA' || document.activeElement.isContentEditable)) {
     if (guiContainer.contains(document.activeElement)) e.stopImmediatePropagation();
     return;
   }
   if (qeqehaxConfig.freecam) {
     if (e.code === 'KeyW') {
       fcKeys.w = true;
       e.stopImmediatePropagation();
     }
     if (e.code === 'KeyA') {
       fcKeys.a = true;
       e.stopImmediatePropagation();
     }
     if (e.code === 'KeyS') {
       fcKeys.s = true;
       e.stopImmediatePropagation();
     }
     if (e.code === 'KeyD') {
       fcKeys.d = true;
       e.stopImmediatePropagation();
     }
     if (e.code === 'Space') {
       fcKeys.space = true;
       e.stopImmediatePropagation();
     }
     if (e.code === 'ShiftLeft') {
       fcKeys.shift = true;
       e.stopImmediatePropagation();
     }
   }
 }, true);
 window.addEventListener('keyup', (e) => {
   if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA' || document.activeElement.isContentEditable)) {
     if (guiContainer.contains(document.activeElement)) e.stopImmediatePropagation();
     if (qeqehaxConfig.freecam) {
       if (e.code === 'KeyW') fcKeys.w = false;
       if (e.code === 'KeyA') fcKeys.a = false;
       if (e.code === 'KeyS') fcKeys.s = false;
       if (e.code === 'KeyD') fcKeys.d = false;
       if (e.code === 'Space') fcKeys.space = false;
       if (e.code === 'ShiftLeft') fcKeys.shift = false;
     }
     return;
   }
   if (qeqehaxConfig.freecam) {
     if (fcPassthrough.has(e.code)) {
       fcPassthrough.delete(e.code);
       if (e.code === 'KeyW') fcKeys.w = false;
       if (e.code === 'KeyA') fcKeys.a = false;
       if (e.code === 'KeyS') fcKeys.s = false;
       if (e.code === 'KeyD') fcKeys.d = false;
       if (e.code === 'Space') fcKeys.space = false;
       if (e.code === 'ShiftLeft') fcKeys.shift = false;
       return;
     }
     if (e.code === 'KeyW') {
       fcKeys.w = false;
       e.stopImmediatePropagation();
     }
     if (e.code === 'KeyA') {
       fcKeys.a = false;
       e.stopImmediatePropagation();
     }
     if (e.code === 'KeyS') {
       fcKeys.s = false;
       e.stopImmediatePropagation();
     }
     if (e.code === 'KeyD') {
       fcKeys.d = false;
       e.stopImmediatePropagation();
     }
     if (e.code === 'Space') {
       fcKeys.space = false;
       e.stopImmediatePropagation();
     }
     if (e.code === 'ShiftLeft') {
       fcKeys.shift = false;
       e.stopImmediatePropagation();
     }
   }
 }, true);

 // Freecam mouse interception
 document.addEventListener('mousemove', (e) => {
   if (!qeqehaxConfig.freecam || document.pointerLockElement == null) return;
   fcYaw -= e.movementX * 0.002;
   fcPitch -= e.movementY * 0.002;
   fcPitch = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, fcPitch));
   _tmpEuler.set(fcPitch, fcYaw, 0, 'YXZ');
   clientCamera.quaternion.setFromEuler(_tmpEuler);
   e.stopImmediatePropagation();
 }, true);

 // Obfuscated keys
 let worldScene = null;
 let childrenKey = null;
 let worldCamera = null;
 let projectionMatrixKey = null;
 let matrixWorldKey = null;
 let matrixElKey = null;
 let viewModel = null;
 let viewModelProxy = null;
 let realMatrixElements = null;

 // Three.js setup
 const scene = new THREE.Scene();
 const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
 camera.rotation.order = 'YXZ';
 camera.layers.enable(1);
 const LAYER_MAIN_ONLY = 1;
 let saveViewport = new THREE.Vector4();
 let saveScissor = new THREE.Vector4();
 let minimapViewport = new THREE.Vector4(20, window.innerHeight - 250 - 20, 250, 250);
 const minimapCamera = new THREE.OrthographicCamera(-qeqehaxConfig.mapZoom, qeqehaxConfig.mapZoom, qeqehaxConfig.mapZoom, -qeqehaxConfig.mapZoom, 0.1, 1000);
 minimapCamera.rotation.order = 'YXZ';
 minimapCamera.position.set(0, 50, 0);
 minimapCamera.lookAt(0, 0, 0);
 const renderer = new THREE.WebGLRenderer({
   alpha: true,
   antialias: true
 });
 renderer.setSize(window.innerWidth, window.innerHeight);
 renderer.setPixelRatio(window.devicePixelRatio);
 renderer.domElement.id = 'overlayCanvas';
 document.body.appendChild(renderer.domElement);

 // Styles for overlay canvas
 const canvasStyle = document.createElement('style');
 canvasStyle.innerHTML = `
#overlayCanvas {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1000;
}
`;
 document.head.appendChild(canvasStyle);

 const _stMat = new THREE.Matrix4();

 function setTransform(target, transform, isMatrix = true) {
   _stMat.fromArray(isMatrix ? transform : transform[matrixWorldKey][matrixElKey]);
   _stMat.decompose(target.position, target.quaternion, target.scale);
 }

 const sharedResources = new Set();

 function markShared(obj) {
   sharedResources.add(obj);
   return obj;
 }
 [outlineMats, meshMats, boxMeshMats].forEach(group => Object.values(group).forEach(m => sharedResources.add(m)));

 function disposeObject(obj) {
   if (obj.children) {
     for (let i = obj.children.length - 1; i >= 0; i--) disposeObject(obj.children[i]);
   }
   if (obj.geometry && !sharedResources.has(obj.geometry)) obj.geometry.dispose();
   if (obj.material) {
     if (!sharedResources.has(obj.material)) {
       if (obj.material.map) obj.material.map.dispose();
       obj.material.dispose();
     }
   }
 }

 doOnce = (fn) => {
   let done = false;
   return (...args) => {
     if (!done) {
       done = true;
       return fn(...args);
     }
   };
 };

 function checkWorldCamera(object) {
   if (worldCamera && object.uuid === worldCamera.uuid) return;
   let hasProjectionMatrix = false;
   for (const key in object) {
     const element = object[key];
     if (!element) continue;
     if (typeof element == 'object') {
       const valueKey = Object.keys(element)[0];
       if (Array.isArray(element[valueKey]) && element[valueKey][11] === -1) {
         hasProjectionMatrix = true;
         matrixElKey = valueKey;
         projectionMatrixKey = key;
       }
     } else if (typeof element === 'function') {
       const match = /verse'\]\(this\['([^']+)'\]\);/.exec(element.toString());
       if (match) matrixWorldKey = match[1];
     }

     if (hasProjectionMatrix && matrixWorldKey) {
       console.log('Found camera', {
         object
       }, object);
       worldCamera = object;
       object[projectionMatrixKey] = new Proxy(object[projectionMatrixKey], {
         get: function(target, prop) {
           if (qeqehaxConfig.silentAim && isSilentSnapped && worldCamera) {
             worldCamera.rotation.copy(originalCameraRotation);
             worldCamera.updateMatrixWorld(true);
             isSilentSnapped = false;
           }

           camera.near = worldCamera.near;
           camera.far = worldCamera.far;
           camera.aspect = window.innerWidth / window.innerHeight;
           camera.fov = worldCamera.fov;
           camera.updateProjectionMatrix();

           camera.position.copy(clientCamera.position);
           camera.quaternion.copy(clientCamera.quaternion);
           camera.updateMatrixWorld(true);
           camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
           window.worldCamera = object;
           return Reflect.get(...arguments);
         }
       });

       const realElements = object[matrixWorldKey][matrixElKey];
       realMatrixElements = realElements;
       object[matrixWorldKey][matrixElKey] = new Proxy(realElements, {
         get: function(target, prop) {
           if (qeqehaxConfig.freecam && typeof prop !== 'symbol' && !isNaN(prop)) {
             const idx = Number(prop);
             if (idx >= 0 && idx < 16) return clientCamera.matrixWorld.elements[idx];
           }
           return target[prop];
         }
       });
       break;
     }
   }
 }

 function checkWorldScene(object) {
   if (worldScene || object instanceof THREE.Scene) return;
   for (const key in object) {
     const element = object[key];
     if (!element) continue;
     if (Array.isArray(element) && element.length === 9 && element[0] && element[0].hasOwnProperty('uuid')) childrenKey = key;

     if (childrenKey) {
       console.log('Found scene', {
         childrenKey
       }, object);
       worldScene = object;
       window.worldScene = object;
       renderer.setAnimationLoop(animate);
       break;
     }
   }
 }

 function checkViewModel(object) {
   if (!childrenKey || viewModel) return;
   let viewModelUUID;
   if (object[childrenKey].length === 4) {
     viewModelUUID = object.uuid;
     console.log('Found viewmodel', {
       childrenKey
     }, object);
   }
   if (object.uuid === viewModelUUID) {
     viewModel = object;
   }
 }

 let tempObject;

 function checkObject(object) {
   if (!childrenKey || tempObject) return;
   let tempuuid;
   if (object[childrenKey].length === 0) {
     tempuuid = object.uuid;
     console.log('Found random object', {
       childrenKey
     }, object);
   }
   if (object.uuid === tempuuid) {
     tempObject = object;
     window.tempObject = tempObject;
   }
 }

 Object.defineProperty(Object.prototype, 'overrideMaterial', {
   get: function() {
     checkViewModel(this);
     checkWorldScene(this);
     checkObject(this);
     return this._overrideMaterial;
   },
   set: function(value) {
     this._overrideMaterial = value;
   }
 });
 Object.defineProperty(Object.prototype, 'far', {
   get: function() {
     checkWorldCamera(this);
     return this._far;
   },
   set: function(value) {
     this._far = value;
   }
 });

 function isPlayer(entity) {
   try {
     return entity[childrenKey].length > 2 || !entity[childrenKey][1].geometry;
   } catch {
     return false;
   }
 }

 function isItem(entity) {
   try {
     const mesh = entity[childrenKey][0];
     if (mesh.geometry) {
       return !isPlayer(entity);
     } else {
       return !(entity[childrenKey].length > 2 || !entity[childrenKey][1].geometry);
     }
   } catch {
     return false;
   }
 }

 function claimAds() {
   document.querySelectorAll('svg').forEach(svg => {
     if (svg.getAttribute('data-icon') === 'play-circle') {
       svg.closest('div').click();
       console.log('Claimed ads');
     }
   });
 }

 const context2DFillTextHandler = {
   apply: function(target, thisArg, argumentsList) {
     thisArg.canvas.lastText = argumentsList[0];
     return Reflect.apply(...arguments);
   }
 };
 CanvasRenderingContext2D.prototype.fillText = new Proxy(CanvasRenderingContext2D.prototype.fillText, context2DFillTextHandler);
 window.names = new Set();

 function isEnnemy(entity) {
   for (const child of entity[childrenKey]) {
     try {
       const matImage = child.material.map.image;
       if ((matImage instanceof HTMLCanvasElement && matImage.hasOwnProperty('lastText'))) {
         entity.playerName = matImage.lastText;
         if (entity.playerName && /^\d+$/.test(entity.playerName.trim())) {
           const number = Number(entity.playerName);
           if (number >= 1 && number <= 100) {
             return true;
           }
         }
         if (entity.playerName) {
           window.names.add(entity.playerName);
         }
         return false;
       }
     } catch {}
   }
   return true;
 }

 function isFriend(entity) {
   for (let friend of friends) {
     if (entity.playerName) {
       if (entity.playerName.toLowerCase() == friend.toLowerCase()) {
         return true;
       }
     }
   }
   return false;
 }

 function fireDown(fireKey) {
   if (fireKey === "key") {
     document.dispatchEvent(new KeyboardEvent('keydown', {
       bubbles: true,
       cancelable: true,
       key: 'f',
       code: 'KeyF',
       keyCode: 70,
       charCode: 102
     }));
   } else if (fireKey === "mouse") {
     document.dispatchEvent(new MouseEvent('mousedown', {
       bubbles: true,
       cancelable: true,
       button: 0
     }));
   } else {
     console.log("error");
   }
 }

 function fireUp(fireKey) {
   if (fireKey === "key") {
     document.dispatchEvent(new KeyboardEvent('keyup', {
       bubbles: true,
       cancelable: true,
       key: 'f',
       code: 'KeyF',
       keyCode: 70,
       charCode: 102
     }));
   } else if (fireKey === "mouse") {
     document.dispatchEvent(new MouseEvent('mouseup', {
       bubbles: true,
       cancelable: true,
       button: 0
     }));
   } else {
     console.log("error");
   }
 }

 let lastFired = Date.now();
 let lastJumped = Date.now();
 let fired = false;

 function setFiring(shouldFire, targetDistance) {
   let mode = "key";
   let n = Date.now();
   let fireDelay;
   let startDelay;
   if (keyDown(' ')) {
     lastJumped = n;
   }
   if (qeqehaxConfig.gunDelay !== 0) {
     if (n - lastJumped < 300) {
       startDelay = 50;
     }
   } else {
     startDelay = 0;
   }
   switch (qeqehaxConfig.gunDelay) {
     case 0:
       fireDelay = 0;
       break;
     case 1:
       if (targetDistance > 30) fireDelay = 200;
       else fireDelay = 0;
       break;
     case 2:
       if (targetDistance > 35) fireDelay = 170;
       else fireDelay = 0;
       break;
     case 3:
       startDelay = 50;
       break;
     case 4:
       if (targetDistance > 25) fireDelay = 420;
       else fireDelay = 0;
       break;
     case 5:
       if (targetDistance > 40) fireDelay = 480;
       else if (targetDistance > 20) fireDelay = 240;
       else fireDelay = 0;
       break;
     default:
       fireDelay = -1;
       console.log("Error: invalid fire mode.");
   }
   if (shouldFire) {
     if (n - lastFired > fireDelay || startDelay > 0) {
       if (startDelay > 0) {
         setTimeout(() => fireDown(mode), startDelay);
       } else {
         fireDown(mode);
       }
       lastFired = n;
       fired = true;
     } else {
       if (fired) {
         fired = false;
         setTimeout(() => {
           fireUp(mode);
         }, 30);
       }
     }
   } else {
     if (fired) {
       setTimeout(() => {
         fireUp(mode);
       }, 50);
       setTimeout(() => {
         fireUp(mode);
       }, 250);
     }
     fired = false;
   }
 }

 const raycaster = new THREE.Raycaster();
 const edgesGeometry = markShared(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)));
 const boxGeometry = markShared(new THREE.BoxGeometry(0.5, 0.5, 0.5));
 const box2dGeometry = markShared(new THREE.PlaneGeometry(1, 1));
 const box2dEdge = markShared(new THREE.EdgesGeometry(box2dGeometry));
 const glassBoxGeo = markShared(new THREE.BoxGeometry(0.3, 0.3, 0.3));
 const glassEdgesGeo = markShared(new THREE.EdgesGeometry(glassBoxGeo));

 const MAX_TRACER_LINES = 256;
 const linePositionBuffer = new Float32Array(MAX_TRACER_LINES * 2 * 3);
 const lineColorBuffer = new Float32Array(MAX_TRACER_LINES * 2 * 4);
 const lineGeometry = new THREE.BufferGeometry();
 lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositionBuffer, 3));
 lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColorBuffer, 4));
 lineGeometry.setDrawRange(0, 0);
 const lineMaterial = new THREE.LineBasicMaterial({
   vertexColors: true,
   transparent: true
 });
 const line = new THREE.LineSegments(lineGeometry, lineMaterial);
 line.frustumCulled = false;
 line.layers.set(LAYER_MAIN_ONLY);
 scene.add(line);

 // Raycast point visualization
 const raycastPointGeo = markShared(new THREE.SphereGeometry(0.06, 8, 8));
 const raycastCenterMat = markShared(new THREE.MeshBasicMaterial({
   color: 0xFF7F00,
   depthTest: false,
   transparent: true,
   opacity: 0.9
 }));
 const raycastSniperMat = markShared(new THREE.MeshBasicMaterial({
   color: 0x00FFFF,
   depthTest: false,
   transparent: true,
   opacity: 0.9
 }));
 const raycastNormalMat = markShared(new THREE.MeshBasicMaterial({
   color: 0xFF00FF,
   depthTest: false,
   transparent: true,
   opacity: 0.9
 }));
 const raycastCenterPoint = new THREE.Mesh(raycastPointGeo, raycastCenterMat);
 raycastCenterPoint.frustumCulled = false;
 raycastCenterPoint.visible = false;
 raycastCenterPoint.renderOrder = 999;
 raycastCenterPoint.layers.set(LAYER_MAIN_ONLY);
 scene.add(raycastCenterPoint);
 const raycastOffsetPoints = [];
 for (let i = 0; i < 4; i++) {
   const mesh = new THREE.Mesh(raycastPointGeo, raycastNormalMat);
   mesh.frustumCulled = false;
   mesh.visible = false;
   mesh.renderOrder = 999;
   mesh.layers.set(LAYER_MAIN_ONLY);
   scene.add(mesh);
   raycastOffsetPoints.push(mesh);
 }

 const dummyLookAt = new THREE.PerspectiveCamera();
 const myDummy = new THREE.PerspectiveCamera();

 const _tmpVec3A = new THREE.Vector3();
 const _tmpVec3B = new THREE.Vector3();
 const _tmpVec3C = new THREE.Vector3();
 const _tmpVec3D = new THREE.Vector3();
 const _tmpMat4 = new THREE.Matrix4();
 const _tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
 const _tmpQuat = new THREE.Quaternion();
 const _selfPos = new THREE.Vector3();
 const _lineOrigin = new THREE.Vector3();
 const _entityPos = new THREE.Vector3();
 const _freecamPos = new THREE.Vector3();
 const _tmpDistVec = new THREE.Vector3();
 const _tmpBlockPos = new THREE.Vector3();
 const _tmpTriggerPos = new THREE.Vector3();

 // Silent aim state
 let originalCameraRotation = new THREE.Euler();
 let isSilentSnapped = false;

 // Freecam desynced rotation state
 let fcYaw = 0,
   fcPitch = 0;
 const savedGhostPos = new THREE.Vector3();
 let savedGhostRot = 0;
 const savedGhostQuat = new THREE.Quaternion();
 // clientCamera: the single desync camera — what the game renders
 // worldCamera: the real camera rotation/position the server sees
 const clientCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
 clientCamera.rotation.order = 'YXZ';

 // Ghost group for freecam original position
 const ghostGroup = new THREE.Group();
 ghostGroup.frustumCulled = false;
 ghostGroup.visible = false;
 const ghostBoxGeo = new THREE.BoxGeometry(0.55, 1.4, 0.55).translate(0, 0.7, 0);
 const ghostMesh = new THREE.Mesh(ghostBoxGeo, new THREE.MeshBasicMaterial({
   color: 0xffff00,
   transparent: true,
   opacity: 0.35,
   depthTest: false
 }));
 ghostMesh.frustumCulled = false;
 ghostGroup.add(ghostMesh);
 const ghostEdges = new THREE.LineSegments(new THREE.EdgesGeometry(ghostBoxGeo), new THREE.LineBasicMaterial({
   color: 0xffff00,
   depthTest: false
 }));
 ghostEdges.frustumCulled = false;
 ghostGroup.add(ghostEdges);

 function createGhostSprite() {
   const canvas = document.createElement('canvas');
   canvas.width = 256;
   canvas.height = 64;
   const ctx = canvas.getContext('2d');
   ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
   ctx.fillRect(0, 0, canvas.width, canvas.height);
   ctx.font = 'bold 32px Arial';
   ctx.fillStyle = '#ffff00';
   ctx.textAlign = 'center';
   ctx.textBaseline = 'middle';
   ctx.fillText('ORIGINAL POS', canvas.width / 2, canvas.height / 2);
   const texture = new THREE.CanvasTexture(canvas);
   const mat = new THREE.SpriteMaterial({
     map: texture,
     depthTest: false,
     transparent: true
   });
   const sprite = new THREE.Sprite(mat);
   sprite.scale.set(2, 0.5, 1);
   sprite.frustumCulled = false;
   return sprite;
 }
 const ghostSprite = createGhostSprite();
 ghostSprite.position.y = 1.9;
 ghostGroup.add(ghostSprite);

 const viewArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1.15, 0), 1.2, 0xffff00, 0.4, 0.3);
 viewArrow.line.material.depthTest = false;
 viewArrow.cone.material.depthTest = false;
 viewArrow.line.frustumCulled = false;
 viewArrow.cone.frustumCulled = false;
 ghostGroup.add(viewArrow);
 ghostGroup.traverse(obj => obj.layers.set(LAYER_MAIN_ONLY));
 scene.add(ghostGroup);

 // Minimap self-arrow
 const myCenterArrowGroup = new THREE.Group();
 const myArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, 0), 2, 0xffffff, 1.2, 1);
 myArrow.line.material.depthTest = false;
 myArrow.cone.material.depthTest = false;
 myCenterArrowGroup.add(myArrow);
 myCenterArrowGroup.visible = false;
 scene.add(myCenterArrowGroup);

 const color = new THREE.Color();

 const chunkMaterial = new THREE.MeshNormalMaterial();

 const boxPlayerGeometry = markShared(new THREE.BoxGeometry(1, 1, 1));

 // Crosshair circle
 const crosshairGeometry = new THREE.CircleGeometry(0.5, 4);
 const crosshairMaterial = new THREE.LineBasicMaterial({
   color: 0xffffff,
   transparent: true,
   opacity: 1
 });
 const crosshair = new THREE.LineLoop(crosshairGeometry, crosshairMaterial);
 crosshair.layers.set(LAYER_MAIN_ONLY);
 const crosshairGeometry2 = new THREE.CircleGeometry(0.5, 16);
 const crosshairMaterial2 = new THREE.LineBasicMaterial({
   color: 0x0000ff,
   transparent: true,
   opacity: 0.5
 });
 const crosshair2 = new THREE.LineLoop(crosshairGeometry2, crosshairMaterial2);
 crosshair2.layers.set(LAYER_MAIN_ONLY);
 camera.add(crosshair);
 camera.add(crosshair2);
 scene.add(camera);

 function calculateValue(maxAngleInRadians) {
   const a = -79.83;
   const b = -30.06;
   const c = -0.90;
   return a * Math.exp(b * maxAngleInRadians) + c;
 }

 function lookUp(camPos, tarPos) {
   const dx = tarPos.x - camPos.x;
   const dz = tarPos.z - camPos.z;
   const flatDist = Math.sqrt(dx * dx + dz * dz);
   return (tarPos.y - camPos.y) > flatDist / 3;
 }
 let sprintActive;
 let twerkActive;

 function createSprite(text, bgColor = '#000') {
   const fontSize = 40;
   const strokeSize = 10;
   const font = 'normal ' + fontSize + 'px Arial';

   const canvas = document.createElement('canvas');
   const ctx = canvas.getContext('2d');

   ctx.font = font;
   canvas.width = ctx.measureText(text).width + strokeSize * 2;
   canvas.height = fontSize + strokeSize * 2;

   ctx.fillStyle = bgColor;
   ctx.fillRect(0, 0, canvas.width, canvas.height);

   ctx.font = font;
   ctx.fillStyle = 'white';
   ctx.textBaseline = 'top';
   ctx.textAlign = 'left';
   ctx.lineWidth = strokeSize;
   ctx.strokeText(text, strokeSize, strokeSize);
   ctx.fillText(text, strokeSize, strokeSize);

   const material = new THREE.SpriteMaterial({
     map: new THREE.CanvasTexture(canvas),
     sizeAttenuation: false,
     fog: false,
     depthTest: false,
     depthWrite: false
   });
   const sprite = new THREE.Sprite(material);
   sprite.center.y = 0;

   sprite.scale.y = 0.02;
   sprite.scale.x = sprite.scale.y * canvas.width / canvas.height;

   return sprite;
 }

 function makeTextSprite(message, colorStr) {
   const canvas = document.createElement('canvas');
   const context = canvas.getContext('2d');
   const fontsize = 120;
   context.font = "Bold " + fontsize + "px Arial";
   const metrics = context.measureText(message);
   canvas.width = metrics.width + 60;
   canvas.height = fontsize * 1.5;
   context.font = "Bold " + fontsize + "px Arial";
   context.textBaseline = "middle";
   context.textAlign = "center";
   context.fillStyle = "rgba(0, 0, 0, 0.7)";
   context.fillRect(0, 0, canvas.width, canvas.height);
   context.fillStyle = colorStr;
   context.fillText(message, canvas.width / 2, canvas.height / 2);
   const texture = new THREE.CanvasTexture(canvas);
   texture.minFilter = THREE.LinearFilter;
   texture.magFilter = THREE.LinearFilter;
   const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
     map: texture,
     sizeAttenuation: false,
     depthTest: false,
     depthWrite: false
   }));
   sprite.scale.y = 0.025;
   sprite.initialRatio = canvas.width / canvas.height;
   sprite.scale.x = sprite.scale.y * sprite.initialRatio;
   return sprite;
 }

 function autoRespawn() {
   if (qeqehaxConfig.autoRespawn === true) {
     const respawnbtn = document.querySelector('.sc-kdneuM.faxTIQ')
     if (respawnbtn) {
       respawnbtn.click();
     }
   }
 }
 setInterval(autoRespawn, 100);

 const adSelectors = [
   '#voxiom-io_300X250_1', '#voxiom-io_970X250_1', '#voxiom-io_300X250_3',
   '#voxiom-io_300X250_2', '#mys-wrapper', '#voxiom-io_728x90_1',
   '#voxiom-io_728x90_2', '#voxiom-io_728x90_3', '#ad_position_box',
   'ad_unit', '.default-creative-container'
 ];

 function adBlock() {
   if (!qeqehaxConfig.adBlock) return;
   for (const sel of adSelectors) {
     document.querySelectorAll(sel).forEach(el => el.remove());
   }
 }
 setInterval(adBlock, 500);

 function key2pos(source, out) {
   const values = Object.values(source);
   if (out) return out.set(values[0], values[1], values[2]);
   return new THREE.Vector3(values[0], values[1], values[2]);
 }

 const cube = new THREE.Mesh(boxPlayerGeometry, boxMeshMats.self);
 cube.layers.set(LAYER_MAIN_ONLY);
 scene.add(cube);

 let _pos2Keys = null;

 function pos2key(obj, pos) {
   if (!_pos2Keys) _pos2Keys = Object.keys(obj);
   return {
     [_pos2Keys[0]]: pos.x,
     [_pos2Keys[1]]: pos.y,
     [_pos2Keys[2]]: pos.z
   };
 }

 function getDist(camPos, tarPos, isChunk) {
   key2pos(tarPos, _tmpDistVec);
   const offset = isChunk ? 8 : 0;
   const dx = _tmpDistVec.x - offset - camPos.x;
   const dy = _tmpDistVec.y - offset - camPos.y;
   const dz = _tmpDistVec.z - offset - camPos.z;
   return Math.sqrt(dx * dx + dy * dy + dz * dz);
 }

 const _ypDir = new THREE.Vector3();

 function xyz2YawPitch(camera) {
   camera.getWorldDirection(_ypDir);
   const yaw = Math.atan2(-_ypDir.x, -_ypDir.z);
   const pitch = Math.asin(_ypDir.y);
   return {
     yaw: yaw,
     pitch: pitch
   }
 }

function quaternion2YawPitch(object, q) {
    const w = q._w;
    const x = q._x;
    const y = q._y;
    const z = q._z;

    // Forward vector (0,0,1) rotated by quaternion
    const fx = 2 * (x * z + w * y);
    const fy = 2 * (y * z - w * x);
    const fz = 1 - 2 * (x * x + y * y);

    object.yaw = Math.atan2(-fx, -fz);
    object.pitch = Math.asin(-fy);
}

 const yawPitchDummy = new THREE.PerspectiveCamera();
 const _ypxDir = new THREE.Vector3();

 function yawPitch2XYZ(cam) {
   const cosPitch = Math.cos(cam.pitch);
   _ypxDir.set(
     -Math.sin(cam.yaw) * cosPitch,
     Math.sin(cam.pitch),
     -Math.cos(cam.yaw) * cosPitch
   );
   yawPitchDummy.position.set(0, 0, 0);
   yawPitchDummy.lookAt(_ypxDir);
   return {
     x: yawPitchDummy.rotation.x,
     y: yawPitchDummy.rotation.y,
     z: yawPitchDummy.rotation.z
   };
 }

 function angleDiff(a, b) {
   let diff = a - b;
   while (diff > Math.PI) diff -= 2 * Math.PI;
   while (diff < -Math.PI) diff += 2 * Math.PI;
   return diff;
 }

 function clampOffsetPitch(realPitch, offsetPitch) {
   const maxPitch = 90 / 180 * Math.PI;
   const minPitch = -90 / 180 * Math.PI;
   const combined = realPitch + offsetPitch;

   if (combined > maxPitch) {
     return maxPitch - realPitch;
   } else if (combined < minPitch) {
     return minPitch - realPitch;
   }
   return offsetPitch;
 }

 function positionsAreEqual(pos1, pos2, epsilon = 0.01) {
   return Math.abs(pos1.x - pos2.x) < epsilon &&
     Math.abs(pos1.y - pos2.y) < epsilon &&
     Math.abs(pos1.z - pos2.z) < epsilon;
 }

 function stopMovement() {
   console.log("stopped - counter-strafing simulation");

   document.dispatchEvent(new KeyboardEvent('keyup', {
     bubbles: true,
     cancelable: true,
     key: 'w',
     code: 'KeyW',
     keyCode: 87,
     charCode: 87
   }));
   document.dispatchEvent(new KeyboardEvent('keyup', {
     bubbles: true,
     cancelable: true,
     key: 'a',
     code: 'KeyA',
     keyCode: 65,
     charCode: 65
   }));
   document.dispatchEvent(new KeyboardEvent('keyup', {
     bubbles: true,
     cancelable: true,
     key: 's',
     code: 'KeyS',
     keyCode: 83,
     charCode: 83
   }));
   document.dispatchEvent(new KeyboardEvent('keyup', {
     bubbles: true,
     cancelable: true,
     key: 'd',
     code: 'KeyD',
     keyCode: 68,
     charCode: 68
   }));
 }

 const _spawnBox1Min = new THREE.Vector3(-28, 5, 82);
 const _spawnBox1Max = new THREE.Vector3(30, 12, 116);
 const _spawnBox2Min = new THREE.Vector3(-29, 5, -82);
 const _spawnBox2Max = new THREE.Vector3(28, 12, -115);

 function isInSpawn(point) {
   const inBox = (p, min, max) =>
     p.x >= min.x && p.x <= max.x &&
     p.y >= min.y && p.y <= max.y &&
     p.z >= min.z && p.z <= max.z;
   return inBox(point, _spawnBox1Min, _spawnBox1Max) ||
     inBox(point, _spawnBox2Min, _spawnBox2Max);
 }

 function entityKey(entity) {
   return entity.id + ", " + entity.name;
 }

 window.debug = false;
 let currentRot = {
   yaw: 0,
   pitch: 0
 };
 let wasAimbotActive = false;
 let offsetRot = {
   yaw: 0,
   pitch: 0
 }

 let autoC = false;
 let delta = 0;
 let fpsCounter = {
   frameCount: 0,
   lastTime: performance.now(),
   fps: 0,
   updateRate: 0, // ms between update
   frameTime: 1000,
 };
 let indexToCheck = 0;
 window.specTarg = '';
 const entityLastPositions = new Map();
 const MAX_LAST_POSITIONS = 5;
 let lastFov = 60;
 let lastAmmo = -1;
 let raycastFrame = 0;
 let cachedElements = null;
 let elementsDirty = true;
 setInterval(() => {
   elementsDirty = true;
 }, 500);
 let hackListDirty = true;

 const _GUN_CAR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAQAElEQVR4AexdC3AUx5nunpl9aSUhCYlXMOBgbIyxeBgwb1aYh03AMY5JYp";
 const _GUN_TAR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAQAElEQVR4AeydC3BV9Z3Hz82ThKBIeAbYlacYaZEEBQxKAghqUVs6DHastr";
 const _GUN_SAR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAQAElEQVR4Aex9CZQcR5nm/0dm1tWnZCGDD4FtWZZ1uKWWhG65JcvyheUn4M";
 const _GUN_EAR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAQAElEQVR4AexcW3Ab13n+D+4ACZLiTSRFSrJMSzQlRZeoseLI9sJVWmfG7U";
 const _GUN_LSR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAQAElEQVR4AexdCXgdVb0/Z+Zu2ZPbNGvJ0iVNs5XQNlAKJaECWlBQqxTaT9";
 const _GUN_HSR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAQAElEQVR4AexdCXgcxZWu6um5dY0k27Is25IlW7bxIcsyBmxAYAIOOMbG/p";
 const gunModeMap = new Map([
   [_GUN_CAR, 1],
   [_GUN_TAR, 2],
   [_GUN_SAR, 5],
   [_GUN_EAR, 4],
   [_GUN_LSR, 3],
   [_GUN_HSR, 3]
 ]);

 const blockColors = {
   goldenChest: new THREE.Color(0xFF7F00),
   ironChest: new THREE.Color(0xD8D8F0),
   woodenChest: new THREE.Color(0x8B4513),
   bombChest: new THREE.Color(0xFF3300),
   ironOre: new THREE.Color(0xB0C4DE),
   emeraldOre: new THREE.Color(0x50C878),
   rubyOre: new THREE.Color(0xE0115F),
   sapphireOre: new THREE.Color(0x8BA2E7),
   sulfurOre: new THREE.Color(0xFFFF00),
   don1: new THREE.Color(0xADD8E6),
   don2: new THREE.Color(0xADD8E6),
   don3: new THREE.Color(0xADD8E6)
 };

 const blockMaterials = {};
 for (const [key, col] of Object.entries(blockColors)) {
   blockMaterials[key] = markShared(new THREE.MeshBasicMaterial({
     color: col,
     transparent: true,
     opacity: 0.5
   }));
 }

 let _rotation = {
   _x: 0,
   _y: 0,
   _z: 0
 };
 let _quaternion = {
   _w: 0,
   _x: 0,
   _y: 0,
   _z: 0
 };

 const hotbar = [{
     src: "a",
     dHash: null
   },
   {
     src: "b",
     dHash: null
   },
   {
     src: "c",
     dHash: null
   },
   {
     src: "d",
     dHash: null
   },
   {
     src: "e",
     dHash: null
   },
 ];
 const hashCanvas = document.createElement("canvas");
 hashCanvas.width = 9;
 hashCanvas.height = 8;
 const hashCtx = hashCanvas.getContext("2d");

 function dHash(img) {
   hashCtx.clearRect(0, 0, 9, 8);
   hashCtx.drawImage(img, 0, 0, 9, 8);

   const pixels = hashCtx.getImageData(0, 0, 9, 8).data;

   let hash = 0n;
   let bit = 63n;

   for (let y = 0; y < 8; y++) {
     for (let x = 0; x < 8; x++) {
       const left = (y * 9 + x) * 4;
       const right = (y * 9 + x + 1) * 4;

       const lum1 = pixels[left] * 0.299 + pixels[left + 1] * 0.587 + pixels[left + 2] * 0.114;
       const lum2 = pixels[right] * 0.299 + pixels[right + 1] * 0.587 + pixels[right + 2] * 0.114;

       if (lum1 > lum2)
         hash |= (1n << bit);

       bit--;
     }
   }

   return hash;
 }

 function hammingDistance(a, b) {
   let x = a ^ b;
   let count = 0;

   while (x) {
     count++;
     x &= x - 1n;
   }

   return count;
 }
 const gunTable = {
   "Combat Assault Rifle": 7523573881950653281n,
   "Tactical Assault Rifle": 5363006839146370378n,
   "Surge Assault Rifle": 12254761081905449385n,
   "Elite Assault Rifle": 6138838692495953290n,
   "Burst Shotgun": 6082737041408478098n,
   "Light Submachine Gun": 5889733684382894484n,
   "Compact Submachine Gun": 10105015594539254668n,
   "Light Sniper Rifle": 1170991554324810601n,
   "Heavy Sniper Rifle": 5922825721814862701n,
   "Strike Pistol": 9820461884561465698n,
   "Magnum Pistol": 5925639033755160128n,
 };

 function animate(time) {
   if (_rotation._x != worldCamera.rotation._x || _rotation._y != worldCamera.rotation._y || _rotation._z != worldCamera.rotation._z) {
     _rotation._x = worldCamera.rotation._x;
     _rotation._y = worldCamera.rotation._y;
     _rotation._z = worldCamera.rotation._z;
     // console.log("rotation:", _rotation);
   }
   if (_quaternion._w != worldCamera.quaternion._w || _quaternion._x != worldCamera.quaternion._x || _quaternion._y != worldCamera.quaternion._y || _quaternion._z != worldCamera.quaternion._z) {
     _quaternion._w = worldCamera.quaternion._w;
     _quaternion._x = worldCamera.quaternion._x;
     _quaternion._y = worldCamera.quaternion._y;
     _quaternion._z = worldCamera.quaternion._z;
     // console.log("quaternion:", _quaternion);
   }
   window.nearbyItemCounts.clear();
   worldScene.rotation.set(0, 0, 0);
   fpsCounter.frameCount++;
   const currentTime = performance.now();
   const deltaTime = currentTime - fpsCounter.lastTime; // ms
   if (deltaTime >= fpsCounter.updateRate) {
     fpsCounter.fps = Math.round((fpsCounter.frameCount / deltaTime) * 1000); // FPS = frames / seconds
     fpsCounter.frameCount = 0;
     fpsCounter.frameTime = currentTime - fpsCounter.lastTime;
     fpsCounter.lastTime = currentTime;
   }
   if (worldCamera && !isSilentSnapped) {
     originalCameraRotation.copy(worldCamera.rotation);
   }
   let aimKey = isLeftClick;
   let shootKey = keyDown('f');

   if (viewModel[childrenKey][4]) {
     const vmChild = viewModel[childrenKey][4];
     if (matrixWorldKey && matrixElKey && vmChild[matrixWorldKey]) {
       if (vmChild[matrixWorldKey][matrixElKey] !== viewModelProxy) {
         const vmRealElements = vmChild[matrixWorldKey][matrixElKey];
         const proxy = new Proxy(vmRealElements, {
           get: function(target, prop) {
             if ((qeqehaxConfig.freecam === 2 || qeqehaxConfig.hideViewModel) && typeof prop !== 'symbol' && !isNaN(prop)) {
               return 0;
             }
             return target[prop];
           }
         });
         vmChild[matrixWorldKey][matrixElKey] = proxy;
         viewModelProxy = proxy;
       }
     } else {
       if (qeqehaxConfig.freecam === 2 || qeqehaxConfig.hideViewModel) {
         vmChild.scale.set(0, 0, 0);
       } else {
         vmChild.scale.set(1, 1, 1);
       }
     }
   }
   let fov = qeqehaxConfig.customFov;
   let temp = worldCamera.fov;
   if (qeqehaxConfig.lockFov) {
     worldCamera.fov = fov;
     camera.fov = fov;
     worldCamera.updateProjectionMatrix();
     setTransform(camera, worldCamera, false);
     camera.updateProjectionMatrix();
   }
   worldCamera.fov = temp;
   const deltaFov = Math.abs(worldCamera.fov - lastFov);
   lastFov = worldCamera.fov;
   if (elementsDirty || !cachedElements) {
     cachedElements = {
       ammo: document.querySelector('.sc-bcCSHH.fjHGed'),
       health: document.querySelectorAll('.sc-jHwEXd.hWJHdy'),
       hotbar: document.querySelectorAll('.sc-fpyFWH.hRjrYH'),
       chat: document.querySelector('.sc-dpAhYB.ipDvnq'),
     };
     elementsDirty = false;
   }
   const elements = cachedElements;
   if (elements.hotbar && elements.hotbar.length > 0) {
     const hold = "sc-faIbUi";
     let n = -1;
     for (let i = 0; i < elements.hotbar.length; i++) {
       if (elements.hotbar[i].classList.contains(hold)) {
         n = i;
         break;
       }
     }
     if (n != -1) {
       const img = elements.hotbar[n].querySelector("img");
       if (img && qeqehaxConfig.autoGunMode) {
         console.log(dHash(img));
         const src = img.getAttribute("src");
         const color = img.getAttribute("style");
         if (hotbar[n].src !== src.slice(0, 128)) {
           hotbar[n].src = src.slice(0, 128);
           hotbar[n].dHash = dHash(img);
         }
         if (qeqehaxConfig.gunDelay !== gunModeMap.get(src)) {
           qeqehaxConfig.gunDelay = gunModeMap.get(src) || 0;
           saveConfig();
           updateGUI();
         }
       }
     }
   }

   const realRotYawPitch = xyz2YawPitch(worldCamera);
   const selfPos = key2pos(worldCamera.position, _selfPos);
   const selfRot = worldCamera.rotation;
   watermark.style.display = qeqehaxConfig.waterMark ? 'block' : 'none';
   // Update Hack List
   if (hackListDirty) {
     hackListDirty = false;
     if (qeqehaxConfig.hackList) {
       let enabledHacks = [];
       Object.values(categories).flat().forEach(control => {
         let lab = control.label;
         if (control.type === 'checkbox' && qeqehaxConfig[control.key] === true) {
           enabledHacks.push(lab);
         } else if (control.type === 'select' && qeqehaxConfig[control.key] !== 0 && qeqehaxConfig[control.key] !== false) {
           lab = lab.replace(/\s*\([^)]*\)$/, '');
           enabledHacks.push(`${lab}: ${Object.keys(control.options).find(key => control.options[key] === qeqehaxConfig[control.key])}`);
         }
       });
       hackListElement.innerHTML = 'Hack List';
       hackListElement.innerHTML += enabledHacks.length > 0 ? enabledHacks.map(hack => `<div class="hack-list-item">${hack}</div>`).join('') : 'No Hacks Enabled';
     } else {
       hackListElement.innerHTML = 'Hack List';
     }
     hackListElement.style.display = qeqehaxConfig.hackList ? 'block' : 'none';
   }
   qeqehaxConfig.friends = friends;
   const freecamPos = _freecamPos;
   if (worldCamera && matrixWorldKey && matrixElKey) {
     if (!qeqehaxConfig.freecam) {
       const rawMatrix = worldCamera[matrixWorldKey][matrixElKey];
       _tmpMat4.fromArray(rawMatrix);
       savedGhostPos.setFromMatrixPosition(_tmpMat4);
       _tmpEuler.setFromRotationMatrix(_tmpMat4, 'YXZ');
       savedGhostRot = _tmpEuler.y;
       savedGhostQuat.setFromRotationMatrix(_tmpMat4);
       clientCamera.position.copy(savedGhostPos);
       clientCamera.quaternion.setFromRotationMatrix(_tmpMat4);
       fcYaw = savedGhostRot;
       fcPitch = _tmpEuler.x;
       ghostGroup.visible = false;
     } else {
       if (qeqehaxConfig.freecam !== 2) {
         _tmpVec3A.set(0, 0, 0);
         if (fcKeys.w) _tmpVec3A.z -= 1;
         if (fcKeys.s) _tmpVec3A.z += 1;
         if (fcKeys.a) _tmpVec3A.x -= 1;
         if (fcKeys.d) _tmpVec3A.x += 1;
         _tmpVec3A.normalize();
         _tmpEuler.set(0, fcYaw, 0, 'YXZ');
         _tmpVec3A.applyEuler(_tmpEuler);
         _tmpVec3A.multiplyScalar(qeqehaxConfig.freecamSpeed);
         clientCamera.position.add(_tmpVec3A);
         if (fcKeys.space) clientCamera.position.y += qeqehaxConfig.freecamSpeed;
         if (fcKeys.shift) clientCamera.position.y -= qeqehaxConfig.freecamSpeed;
       }
       if (qeqehaxConfig.ghostEsp) {
         ghostGroup.visible = true;
         ghostGroup.position.set(savedGhostPos.x, savedGhostPos.y - 1.4, savedGhostPos.z);
         const realForward = _tmpVec3B.set(0, 0, -1).applyQuaternion(savedGhostQuat);
         const yaw = Math.atan2(realForward.x, -realForward.z);
         ghostGroup.rotation.set(0, -yaw, 0);
         viewArrow.setDirection(realForward.applyQuaternion(_tmpQuat.copy(ghostGroup.quaternion).invert()));
         ghostGroup.updateMatrixWorld(true);
       } else {
         ghostGroup.visible = false;
       }
     }
   }
   clientCamera.updateMatrixWorld(true);

   camera.updateMatrixWorld(true);
   if (qeqehaxConfig.freecam) freecamPos.copy(clientCamera.position);
   _tmpVec3B.copy(camera.position);
   camera.position.copy(key2pos(worldCamera.position, _tmpVec3C));
   let tppPos = camera.localToWorld(_tmpVec3D.set(0, 0, 2));
   camera.position.copy(_tmpVec3B);
   cube.position.copy(selfPos);
   if (keyDown('c')) {
     cube.scale.set(0.5, 0.9, 0.5);
     cube.position.y += 0.45;
     cube.position.y -= 0.77;
   } else {
     cube.scale.set(0.5, 1.25, 0.5);
     cube.position.y += 0.625;
     cube.position.y -= 1.15;
   }
   if (qeqehaxConfig.sprint && keyDown('w')) {
     sprintActive = 1;
     setTimeout(() => {
       document.dispatchEvent(new KeyboardEvent('keydown', {
         key: 'Shift',
         keyCode: 16,
         code: 'ShiftLeft',
         shiftKey: true,
         bubbles: false
       }));
     }, 10);
     if (aimKey || shootKey) {
       setTimeout(() => {
         document.dispatchEvent(new KeyboardEvent('keyup', {
           key: 'Shift',
           keyCode: 16,
           code: 'ShiftLeft',
           shiftKey: true,
           bubbles: false
         }));
       }, 10);
     }
   }
   if ((!qeqehaxConfig.sprint || !keyDown('w')) && sprintActive == 1) {
     setTimeout(() => {
       document.dispatchEvent(new KeyboardEvent('keyup', {
         key: 'Shift',
         keyCode: 16,
         code: 'ShiftLeft',
         shiftKey: true,
         bubbles: false
       }));
     }, 50);
     sprintActive = 0;
   }
   if (aimKey) {
     if (qeqehaxConfig.twerk == 1) {
       setTimeout(() => {
         document.dispatchEvent(new KeyboardEvent('keydown', {
           key: 'c',
           keyCode: 67,
           code: 'KeyC',
           shiftKey: false,
           bubbles: false
         }));
       }, 100);
       setTimeout(() => {
         document.dispatchEvent(new KeyboardEvent('keyup', {
           key: 'c',
           keyCode: 67,
           code: 'KeyC',
           shiftKey: false,
           bubbles: false
         }));
       }, 300);
     } else if (qeqehaxConfig.twerk == 2) {
       twerkActive = 1;
       setTimeout(() => {
         document.dispatchEvent(new KeyboardEvent('keydown', {
           key: 'c',
           keyCode: 67,
           code: 'KeyC',
           shiftKey: false,
           bubbles: false
         }));
       }, 100);
     }
   } else {
     if (twerkActive == 1) {
       setTimeout(() => {
         document.dispatchEvent(new KeyboardEvent('keyup', {
           key: 'c',
           keyCode: 67,
           code: 'KeyC',
           shiftKey: false,
           bubbles: false
         }));
       }, 150);
       twerkActive = 0;
     }
   }
   if (qeqehaxConfig.autoReload && elements.ammo) {
     const ammoMatch = elements.ammo.textContent.match(/Ammo:\s*(\d+)/);
     const currentAmmo = ammoMatch ? parseInt(ammoMatch[1], 10) : -1;
     if (currentAmmo === 0 && lastAmmo > 0) {
       document.dispatchEvent(new KeyboardEvent('keydown', {
         key: 'r',
         keyCode: 82,
         code: 'KeyR',
         bubbles: true
       }));
       setTimeout(() => {
         document.dispatchEvent(new KeyboardEvent('keyup', {
           key: 'r',
           keyCode: 82,
           code: 'KeyR',
           bubbles: true
         }));
       }, 50);
     }
     lastAmmo = currentAmmo;
   }
   worldCamera.quaternion = undefined;
   var now = Date.now();
   const entities = childrenKey ? worldScene[childrenKey][5][childrenKey] : [];
   const lineOrigin = camera.localToWorld(_lineOrigin.set(0, 0, -10));
   let lineVertexCount = 0;
   crosshair.position.z = calculateValue(0.02);
   crosshair2.position.z = calculateValue(qeqehaxConfig.maxAngleInRadians);
   crosshair.visible = (qeqehaxConfig.customCrosshair == 2) || (qeqehaxConfig.customCrosshair == 1 && !aimKey);
   crosshair2.visible = qeqehaxConfig.aimRadius;
   const aimbotTarget = {
     target: null,
     angleDifference: Infinity,
     distance: Infinity,
     entity: null,
     priority: -1
   };
   const isRaycastFrame = (raycastFrame % qeqehaxConfig.raycastInterval) === 0;
   raycastFrame++;
   const chunks = [];
   const gameChunks = childrenKey ? worldScene[childrenKey][4][childrenKey] : [];
   gameChunks.sort((a, b) => {
     const distanceA2 = getDist(camera.position, a.position, true);
     const distanceB2 = getDist(camera.position, b.position, true);
     return distanceA2 - distanceB2;
   });
   for (const chunk of gameChunks) {
     if (!chunk || !chunk.geometry) continue;
     const chunkPositions = chunk.geometry.attributes.position.array;
     if (!chunkPositions || !chunkPositions.length) continue;
     if (!chunk.myChunk) {
       const geometry = new THREE.BufferGeometry();
       geometry.setAttribute('position', new THREE.Float32BufferAttribute(chunkPositions, 3));
       geometry.setIndex(new THREE.BufferAttribute(chunk.geometry.index.array, 1));
       geometry.computeVertexNormals();
       geometry.computeBoundingBox();
       chunk.myChunk = new THREE.Mesh(geometry, chunkMaterial);
       chunk.myChunk.box = new THREE.Box3();
     }
     const myChunk = chunk.myChunk;
     if (chunk.material) {
       chunk.material.wireframe = (qeqehaxConfig.xray == 1);
       let keys = Object.keys(chunk.material);
       chunk.material[keys[18]] = !(qeqehaxConfig.xray == 2);
     }
     setTransform(myChunk, chunk, false);
     myChunk.updateMatrixWorld();
     myChunk.box.copy(myChunk.geometry.boundingBox).applyMatrix4(myChunk.matrixWorld);
     chunks.push(myChunk);
   }

   chunks.sort((a, b) => {
     const distanceA = getDist(camera.position, a.position, false);
     const distanceB = getDist(camera.position, b.position, false);
     return distanceB - distanceA;
   });
   const shouldAimbot = (qeqehaxConfig.aimbot === 1 && aimKey) || (qeqehaxConfig.aimbot === 2);

   let zoom = qeqehaxConfig.zoom;
   if (keyDown('n')) {
     worldCamera.zoom = zoom * zoom * (1 + zoom / 2);
     camera.zoom = zoom * zoom * (1 + zoom / 2);
   } else if (keyDown('b')) {
     worldCamera.zoom = zoom * (1 + zoom / 2);
     camera.zoom = zoom * (1 + zoom / 2);
   } else if (keyDown('v')) {
     worldCamera.zoom = zoom;
     camera.zoom = zoom;
   } else {
     worldCamera.zoom = 1;
     camera.zoom = 1;
   }
   try {
     const blockEspEnabled = {
       goldenChest: qeqehaxConfig.chestEsp,
       ironChest: qeqehaxConfig.chestEsp,
       woodenChest: qeqehaxConfig.chestEsp,
       bombChest: qeqehaxConfig.chestEsp,
       ironOre: qeqehaxConfig.oreEsp,
       emeraldOre: qeqehaxConfig.oreEsp,
       rubyOre: qeqehaxConfig.oreEsp,
       sapphireOre: qeqehaxConfig.oreEsp,
       sulfurOre: qeqehaxConfig.oreEsp,
       don1: qeqehaxConfig.dungeonBlockEsp,
       don2: qeqehaxConfig.dungeonBlockEsp,
       don3: qeqehaxConfig.dungeonBlockEsp
     };
     if (RenderBlocks) {
       const playerPos = key2pos(worldCamera.position, _tmpBlockPos);
       for (let key in RenderBlocks) {
         if (!blockEspEnabled[key]) {
           for (let block of RenderBlocks[key]) {
             block.logged = false;
             if (block.myObject3D && block.myObject3D.renderBox) {
               disposeObject(block.myObject3D);
               scene.remove(block.myObject3D);
               block.myObject3D.renderBox = null;
               block.myObject3D = null;
             }
           }
           continue;
         }
         RenderBlocks[key].sort((a, b) => {
           const da = (a.x / 2 - playerPos.x) ** 2 + (a.y / 2 - playerPos.y) ** 2 + (a.z / 2 - playerPos.z) ** 2;
           const db = (b.x / 2 - playerPos.x) ** 2 + (b.y / 2 - playerPos.y) ** 2 + (b.z / 2 - playerPos.z) ** 2;
           return da - db; // Closest first
         });
         // Deduplicate using Set for O(n) efficiency
         const seen = new Set();
         const uniqueBlocks = [];
         for (let block of RenderBlocks[key]) {
           const hash = `${block.x}:${block.y}:${block.z}`;
           if (!seen.has(hash)) {
             seen.add(hash);
             uniqueBlocks.push(block);
           }
         }
         RenderBlocks[key] = uniqueBlocks;
         const mat = blockMaterials[key] || new THREE.MeshBasicMaterial({
           color: 0x8800ff,
           transparent: true,
           opacity: 0.5
         });
         for (let i = 0; i < Math.min(qeqehaxConfig.blockLimit, RenderBlocks[key].length); i++) {
           let block = RenderBlocks[key][i];
           let temp = {
             x: block.x / 2,
             y: block.y / 2,
             z: block.z / 2,
           }
           block.distance = getDist(camera.position, temp, false);
           if (!block.myObject3D) {
             block.myObject3D = new THREE.Object3D();
             block.myObject3D.frustumCulled = false;
             block.logged = false;
             block.discovered = now;
             continue;
           }

           if (typeof block.visible === 'boolean' && !block.visible) {
             block.myObject3D.visible = false;
             continue;
           }

           if (!block.logged) {
             block.logged = true;
             const renderBox = new THREE.Mesh(boxGeometry, mat);
             renderBox.scale.set(1, 1, 1);
             renderBox.frustumCulled = false;
             block.myObject3D.add(renderBox);
             block.myObject3D.renderBox = renderBox;
             block.myObject3D.visible = true;
             scene.add(block.myObject3D);
           }
           block.myObject3D.visible = true;
           block.myObject3D.renderBox.visible = true;
           block.myObject3D.position.x = block.x / 2 + 0.25;
           block.myObject3D.position.y = block.y / 2 + 0.25;
           block.myObject3D.position.z = block.z / 2 + 0.25;
         }
       }
     }
   } catch (e) {}
   let itemLimit = qeqehaxConfig.itemLimit == 0 ? 1e10 : qeqehaxConfig.itemLimit;
   let first = true;
   let spectating = false;
   entities.sort((a, b) => {
     const distanceA2 = getDist(selfPos, a.position, false);
     const distanceB2 = getDist(selfPos, b.position, false);
     return distanceA2 - distanceB2;
   });
   let lowestAngle = 1e9;
   const cameraForward = _tmpVec3A.set(0, 0, -1).applyQuaternion(clientCamera.quaternion);
   let entityIndex = 0;
   let enemyIndex = 0;
   let playerCount = 0;
   let alivePlayerCount = 0;
   let aliveEnemyCount = 0;
   entities.forEach(entity => {
     if (!entity || !entity.myObject3D) return;
     if (!entity.hash) entity.hash = entityKey(entity);
     if (entity.isPlayer) {
       const skinnedMesh = entity[childrenKey][1][childrenKey][3];
       const isSneak = skinnedMesh.skeleton.bones[4].rotation._x > 0.1;
       if (isSneak || !entity.lastSneak) entity.lastSneak = Date.now();
       entity.index = entityIndex;
       entityIndex++;
       playerCount++;
       if (entity.ennemy || qeqehaxConfig.allEnnemies) {
         entity.enemyIndex = enemyIndex;
         enemyIndex++;
       } else {
         entity.enemyIndex = -1;
       }
       entity.myObject3D.playerMiniMap.visible = false;
       if (entity.visible) alivePlayerCount++;
       if (entity.visible && entity.ennemy) aliveEnemyCount++;
       myDummy.position.copy(clientCamera.position);
       myDummy.lookAt(entity.myObject3D.position);
       const targetVector = _tmpVec3B.set(0, 0, -1).applyQuaternion(myDummy.quaternion);
       let angleDifference = cameraForward.angleTo(targetVector);
       lowestAngle = Math.min(lowestAngle, angleDifference);

       const rot = xyz2YawPitch(skinnedMesh.skeleton.bones[5]);
       // intentionally stored as degrees instead of radians.
       entity.yaw = rot.yaw * 180 / Math.PI;
       entity.pitch = rot.pitch * 180 / Math.PI;
     }
     if (entity.itemBox) entity.itemBox.keep.bool = true;
   });
   entities.forEach(entity => {
     if (!entity || !entity.parent) return;
     if (!entity.myObject3D) {
       entity.myObject3D = new THREE.Object3D();
       entity.myObject3D.frustumCulled = false;
       entity.discovered = now;
       entity.loaded = false;
       entity.logged = false;
       entity.ennemy = null;
       return;
     }
     entity.myObject3D._lastSeenFrame = raycastFrame;
     if (typeof entity.visible === 'boolean' && !entity.visible) {
       entity.myObject3D.visible = false;
       if (entity.itemBox) {
         disposeObject(entity.itemBox);
         scene.remove(entity.itemBox);
         entity.itemBox = null;
         entity.itemNameSprite = null;
         entity.lastTag = "";
       }
       if (entity.myObject3D.dirArrow) entity.myObject3D.dirArrow.visible = false;
       if (entity.hash) entityLastPositions.delete(entity.hash);
       entity.alive = false;
       return;
     } else {
       entity.alive = true;
     }
     if (!entity.loaded && now - entity.discovered < 100) return;
     if (!entity.hash) entity.hash = entityKey(entity);
     entity.loaded = true;
     entity.distance = getDist(selfPos, entity.position);
     if (isItem(entity) && !qeqehaxConfig.showItems) {
       if (entity.itemBox) {
         entity.itemBox.visible = false;
         if (entity.itemNameSprite) entity.itemNameSprite.visible = false;
       }
       return;
     }
     if (!entity.logged) {
       if (isItem(entity)) {
         entity.isItem = true;
         entity.logged = true;
       }
     }
     if (!entity.logged && isPlayer(entity)) {
       const skinnedMesh = entity[childrenKey][1][childrenKey][3];
       const isSneak = skinnedMesh.skeleton.bones[4].rotation._x > 0.1;
       entity.isPlayer = true;
       entity.logged = true;
       entity.ennemy = isEnnemy(entity);
       entity.friend = isFriend(entity);
       entity._lastBot = entity.bot || false;
       const mMat = entity.friend ? meshMats.friend : entity.bot ? meshMats.bot : entity.ennemy ? meshMats.ennemy : meshMats.player;
       const oMat = entity.friend ? outlineMats.friend : entity.bot ? outlineMats.bot : entity.ennemy ? outlineMats.ennemy : outlineMats.player;
       const bMat = entity.friend ? boxMeshMats.friend : entity.bot ? boxMeshMats.bot : entity.ennemy ? boxMeshMats.ennemy : boxMeshMats.player;
       const col = entity.friend ? colors.friend : entity.bot ? colors.bot : entity.ennemy ? colors.ennemy : colors.player;
       const sprite = createSprite(entity.playerName, colors.friend);
       sprite.layers.set(LAYER_MAIN_ONLY);
       entity.myObject3D.add(sprite);
       entity.myObject3D.sprite = sprite;
       const playerMesh = new THREE.Mesh(skinnedMesh.geometry, mMat);
       playerMesh.layers.set(LAYER_MAIN_ONLY);
       entity.myObject3D.add(playerMesh);
       entity.myObject3D.playerMesh = playerMesh;
       const playerMiniMap = new THREE.Mesh(skinnedMesh.geometry, mMat);
       playerMiniMap.visible = false;
       entity.myObject3D.add(playerMiniMap);
       entity.myObject3D.playerMiniMap = playerMiniMap;
       const outline = new THREE.LineSegments(edgesGeometry, oMat);
       outline.frustumCulled = false;
       outline.layers.set(LAYER_MAIN_ONLY);
       entity.myObject3D.add(outline);
       entity.myObject3D.outline = outline;
       const boxMesh = new THREE.Mesh(boxPlayerGeometry, bMat);
       boxMesh.position.y = 0.625;
       boxMesh.layers.set(LAYER_MAIN_ONLY);
       entity.myObject3D.add(boxMesh);
       entity.myObject3D.boxMesh = boxMesh;
       const playerWireframe = new THREE.LineSegments(skinnedMesh.geometry, oMat);
       playerWireframe.layers.set(LAYER_MAIN_ONLY);
       entity.myObject3D.add(playerWireframe);
       entity.myObject3D.playerWireframe = playerWireframe;
       const box2d = new THREE.LineSegments(box2dEdge, oMat);
       box2d.position.y = 0.625;
       box2d.layers.set(LAYER_MAIN_ONLY);
       entity.myObject3D.add(box2d);
       entity.myObject3D.box2d = box2d;
       const triggerMesh = new THREE.Mesh(boxPlayerGeometry, bMat);
       triggerMesh.position.y = 0.625;
       entity.myObject3D.add(triggerMesh);
       entity.myObject3D.triggerMesh = triggerMesh;
       const arrowColor = col;
       const dirArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1.15, 0), qeqehaxConfig.dirArrowLength, arrowColor, 0.4, 0.3);
       dirArrow.line.material.depthTest = false;
       dirArrow.cone.material.depthTest = false;
       dirArrow.line.frustumCulled = false;
       dirArrow.cone.frustumCulled = false;
       dirArrow.visible = false;
       dirArrow.layers.set(LAYER_MAIN_ONLY);
       dirArrow.line.layers.set(LAYER_MAIN_ONLY);
       dirArrow.cone.layers.set(LAYER_MAIN_ONLY);
       entity.myObject3D.add(dirArrow);
       entity.myObject3D.dirArrow = dirArrow;
       const dir = new THREE.Vector3(0, 0, -1);
       const origin = new THREE.Vector3(0, 1, 0);
       const arrowLookingAt = new THREE.ArrowHelper(dir, origin, 1, col, 0.5, .4);
       playerMiniMap.add(arrowLookingAt);
       setTransform(entity.myObject3D, entity, false);
       entity.myObject3D._isEntityObj = true;
       scene.add(entity.myObject3D);
     }
     const friendChanged = entity.isPlayer && entity.friend !== isFriend(entity);
     const botChanged = entity.isPlayer && entity._lastBot !== entity.bot;
     if (friendChanged || botChanged) {
       if (friendChanged) {
         entity.friend = isFriend(entity);
         entity.ennemy = isEnnemy(entity);
       }
       entity._lastBot = entity.bot;
       const mMat = entity.friend ? meshMats.friend : entity.bot ? meshMats.bot : entity.ennemy ? meshMats.ennemy : meshMats.player;
       const oMat = entity.friend ? outlineMats.friend : entity.bot ? outlineMats.bot : entity.ennemy ? outlineMats.ennemy : outlineMats.player;
       const bMat = entity.friend ? boxMeshMats.friend : entity.bot ? boxMeshMats.bot : entity.ennemy ? boxMeshMats.ennemy : boxMeshMats.player;
       entity.myObject3D.playerMesh.material = mMat;
       entity.myObject3D.playerMiniMap.material = mMat;
       entity.myObject3D.outline.material = oMat;
       entity.myObject3D.playerWireframe.material = oMat;
       entity.myObject3D.box2d.material = oMat;
       entity.myObject3D.boxMesh.material = bMat;
       entity.myObject3D.triggerMesh.material = bMat;
       const swapCol = entity.friend ? colors.friend : entity.bot ? colors.bot : entity.ennemy ? colors.ennemy : colors.player;
       entity.myObject3D.dirArrow.setColor(swapCol);
       if (entity.myObject3D.nameSprite) {
         entity.myObject3D.nameSprite.material.map.dispose();
         entity.myObject3D.nameSprite.material.dispose();
         entity.myObject3D.remove(entity.myObject3D.nameSprite);
         entity.myObject3D.nameSprite = null;
         entity.myObject3D.lastNameString = null;
       }
     }
     if (entity.isPlayer && colorsDirty) {
       const dirCol = entity.friend ? colors.friend : entity.bot ? colors.bot : entity.ennemy ? colors.ennemy : colors.player;
       entity.myObject3D.dirArrow.setColor(dirCol);
       if (entity.myObject3D.nameSprite) {
         entity.myObject3D.nameSprite.material.map.dispose();
         entity.myObject3D.nameSprite.material.dispose();
         entity.myObject3D.remove(entity.myObject3D.nameSprite);
         entity.myObject3D.nameSprite = null;
         entity.myObject3D.lastNameString = null;
       }
     }
     if (entity.isPlayer) {
       entity.myObject3D.box2d.lookAt(camera.position);
       if (!entity.lastPositions) entity.lastPositions = [entity.myObject3D.position.clone()];
       if (entityLastPositions.has(entity.hash)) {
         const lastPos = entityLastPositions.get(entity.hash);
         _tmpVec3B.subVectors(key2pos(entity.position, _tmpVec3C), lastPos);
         if (!entity.velocity) entity.velocity = new THREE.Vector3(0, 0, 0);
         entity.velocity.lerp(_tmpVec3B, 0.7);
         entity.lastPositions.unshift(lastPos.clone());
         if (entity.lastPositions.length > MAX_LAST_POSITIONS) entity.lastPositions.length = MAX_LAST_POSITIONS;
         lastPos.copy(_tmpVec3C);
       } else {
         entityLastPositions.set(entity.hash, key2pos(entity.position));
       }
       let mtp = qeqehaxConfig.prediction;
       if (!entity.predictedTargetPosition) entity.predictedTargetPosition = new THREE.Vector3();
       key2pos(entity.position, entity.predictedTargetPosition);
       if (entity.velocity) {
         entity.predictedTargetPosition.addScaledVector(entity.velocity, mtp * (fpsCounter.fps / 60));
       } else {
         const scale = mtp * (fpsCounter.fps / 60);
         _tmpVec3B.copy(entity.predictedTargetPosition).sub(entity.lastPositions[0]);
         entity.predictedTargetPosition.addScaledVector(_tmpVec3B, scale);
       }

       const skinnedMesh = entity[childrenKey][1][childrenKey][3];
       const isSneak = skinnedMesh.skeleton.bones[4].rotation._x > 0.1;

       let totalHeldSize = 0;
       const scanWeapon = (obj) => {
         if (obj === entity.myObject3D) return;
         if (obj.material && obj.material.map && obj.material.map.image instanceof HTMLCanvasElement) return;
         if (obj.type === 'Sprite' || obj.isSprite) return;
         if (obj.geometry && obj.geometry.attributes && obj.geometry.attributes.position) {
           totalHeldSize += obj.geometry.attributes.position.count;
         }
         if (obj && obj[childrenKey] && obj[childrenKey].length > 0) {
           for (let child of obj[childrenKey]) scanWeapon(child);
         }
       };
       scanWeapon(entity);

       const rawPriority = getWeaponPriority(totalHeldSize);
       if (rawPriority !== entity.lastRawPriority) {
         entity.lastRawPriority = rawPriority;
         entity.priorityStableFrames = 1;
       } else {
         entity.priorityStableFrames = (entity.priorityStableFrames || 0) + 1;
       }
       if (entity.priorityStableFrames >= 3 || !entity.weaponPriority) {
         entity.weaponPriority = rawPriority;
       }
       const weaponName = resolveWeaponName(totalHeldSize);

       const botMode = qeqehaxConfig.botDetection;
       if (botMode > 0) {
         const tol = 0.001;
         const rotMatch = Math.abs(entity.yaw - qeqehaxConfig.botYaw) < tol && Math.abs(entity.pitch - qeqehaxConfig.botPitch) < tol;

         const pk = Object.keys(entity.position); // position keys
         const unmoved = (p) => Math.abs(Math.abs(p) - Math.floor(Math.abs(p)) - 0.25) < tol || Math.abs(Math.abs(p) - Math.floor(Math.abs(p)) - 0.75) < tol;
         const towerMatch = Math.abs(entity.pitch - (-90)) < tol && (weaponName === "BLOCK" || weaponName === "UNARMED" || weaponName === "SHOVEL") && unmoved(entity.position[pk[0]]) && unmoved(entity.position[pk[2]]);
         entity.bot = (botMode === 1 && rotMatch) || (botMode === 2 && towerMatch) || (botMode === 3 && (rotMatch || towerMatch));
       } else {
         entity.bot = false;
       }

       if (qeqehaxConfig.heldItemEsp) {
         let fullTextString = "";
         if (entity.ennemy) {
           fullTextString = `[${weaponName}]`;
         } else {
           let pName = entity.playerName ? entity.playerName : "TEAMMATE";
           fullTextString = `${pName} | [${weaponName}]`;
         }
         if (!entity.myObject3D.nameSprite || entity.myObject3D.lastNameString !== fullTextString) {
           if (entity.myObject3D.nameSprite) {
             entity.myObject3D.nameSprite.material.map.dispose();
             entity.myObject3D.nameSprite.material.dispose();
             entity.myObject3D.remove(entity.myObject3D.nameSprite);
           }
           const spriteColor = entity.friend ? qeqehaxConfig.friendColor : entity.bot ? qeqehaxConfig.botColor : entity.ennemy ? qeqehaxConfig.enemyColor : qeqehaxConfig.teamColor;
           const wSprite = makeTextSprite(fullTextString, spriteColor);
           wSprite.layers.set(LAYER_MAIN_ONLY);
           entity.myObject3D.add(wSprite);
           entity.myObject3D.nameSprite = wSprite;
           entity.myObject3D.lastNameString = fullTextString;
         }
         const nameSprite = entity.myObject3D.nameSprite;
         nameSprite.visible = true;
         nameSprite.position.y = isSneak ? 1.4 : 1.8;
       } else {
         if (entity.myObject3D.nameSprite) {
           entity.myObject3D.nameSprite.visible = false;
         }
       }

       // Bone manipulation (disabled)
       // for (let i = 0; i < skinnedMesh.skeleton.bones.length; i++) {
       // 	if (positionsAreEqual(entity.lastPositions[0], key2pos(entity.position))) break;
       // 	if (i === 4) continue;
       // 	let bone = skinnedMesh.skeleton.bones[i];
       // 	bone.rotation.set(bone.rotation._x + delta, bone.rotation._y + 0, bone.rotation._z + 0);
       // 	delta += 0.001;
       // 	i++;
       // }

       if (first && (entity.ennemy || qeqehaxConfig.allEnnemies) && !entity.isFriend && !entity.bot) {
         first = false;
         if (aimKey) {
           key2pos(entity.position, _tmpVec3B);
           let speed = _tmpVec3B.y - entity.lastPositions[0].y;
           if (speed >= 0.08 * 60 / fpsCounter.fps && (qeqehaxConfig.autoHvH === 1 || qeqehaxConfig.autoHvH === 3)) {
             // Simulate spacebar press
             document.dispatchEvent(new KeyboardEvent('keydown', {
               bubbles: true,
               cancelable: true,
               key: ' ',
               code: 'Space',
               keyCode: 32,
               charCode: 32
             }));

             // Simulate spacebar release after 70ms
             setTimeout(() => {
               document.dispatchEvent(new KeyboardEvent('keyup', {
                 bubbles: true,
                 cancelable: true,
                 key: ' ',
                 code: 'Space',
                 keyCode: 32,
                 charCode: 32
               }));
             }, 70);
           }
           if (qeqehaxConfig.autoHvH === 2 || qeqehaxConfig.autoHvH === 3) {
             if (isSneak && !keyDown('c')) {
               document.dispatchEvent(new KeyboardEvent('keydown', {
                 bubbles: true,
                 cancelable: true,
                 key: 'c',
                 code: 'KeyC',
                 keyCode: 67,
                 charCode: 67
               }));
               autoC = true
             } else if (keyDown('c') && !isSneak && autoC) {
               document.dispatchEvent(new KeyboardEvent('keyup', {
                 bubbles: true,
                 cancelable: true,
                 key: 'c',
                 code: 'KeyC',
                 keyCode: 67,
                 charCode: 67
               }));
               autoC = false;
             }
           }
         }
       }
       entity._isSpectated = false;
       if (qeqehaxConfig.freecam == 2 && entity.isPlayer && (entity.playerName == specTarg || (entity.index == targetIndex && !spectating))) {
         if (entity.playerName == specTarg) spectating = true;
         entity._isSpectated = true;
         key2pos(entity.position, freecamPos);
         freecamPos.y += isSneak ? 0.775 : 1.15;
         let freecamRot = skinnedMesh.skeleton.bones[5];

         freecamRot = xyz2YawPitch(freecamRot);
         if (freecamRot.pitch > 89.999) freecamRot.pitch = 89;
         else if (freecamRot.pitch < -89.999) freecamRot.pitch = -89;
         // freecamRot = yawPitch2XYZ(freecamRot);

         if (!qeqehaxConfig.freelook) {
           _tmpVec3B.set(-Math.sin(freecamRot.yaw) * Math.cos(freecamRot.pitch), Math.sin(freecamRot.pitch), -Math.cos(freecamRot.yaw) * Math.cos(freecamRot.pitch));
           _tmpVec3B.add(clientCamera.position);
           clientCamera.lookAt(_tmpVec3B.x, _tmpVec3B.y, _tmpVec3B.z);
           key2pos(worldCamera.position, _tmpVec3B);
           camera.position.copy(_tmpVec3B);
           let forward = isSneak ? -0.25 : -0.15;
           _tmpVec3C.set(0, 0, forward);
           let temp = camera.localToWorld(_tmpVec3C);
           freecamPos.x += temp.x - camera.position.x;
           freecamPos.y += temp.y - camera.position.y;
           freecamPos.z += temp.z - camera.position.z;
         }
         clientCamera.position.copy(freecamPos);
       }

       entity.myObject3D.playerMesh.rotation.y = -entity[childrenKey][1].rotation._y;
       entity.myObject3D.outline.rotation.y = -entity[childrenKey][1].rotation._y;
       entity.myObject3D.boxMesh.rotation.y = -entity[childrenKey][1].rotation._y;
       entity.myObject3D.playerWireframe.rotation.y = -entity[childrenKey][1].rotation._y;
       entity.myObject3D.playerMiniMap.rotation.y = -entity[childrenKey][1].rotation._y;

       entity.myObject3D.boxMesh.scale.set(0.6, isSneak ? 0.9 : 1.25, 0.35);
       entity.myObject3D.outline.scale.set(0.6, isSneak ? 0.9 : 1.25, 0.35);
       entity.myObject3D.playerMesh.scale.set(1, isSneak ? .7 : 1, 1);
       entity.myObject3D.playerWireframe.scale.set(1, isSneak ? .7 : 1, 1);
       entity.myObject3D.triggerMesh.scale.set(0.35, isSneak ? 0.875 : 1.25, 0.35);
       entity.myObject3D.box2d.scale.set(0.5, isSneak ? 0.9 : 1.25);
       entity.myObject3D.sprite.position.y = isSneak ? 1.1 : 1.5;

       if (isSneak) {
         entity.myObject3D.boxMesh.position.y = 0.45;
         entity.myObject3D.box2d.position.y = 0.45;
         entity.myObject3D.triggerMesh.position.y = 0.45;
       } else {
         entity.myObject3D.boxMesh.position.y = 0.625;
         entity.myObject3D.box2d.position.y = 0.625;
         entity.myObject3D.triggerMesh.position.y = 0.625;
       }

       entity.myObject3D.visible = true;
       entity.myObject3D.playerMesh.visible = qeqehaxConfig.showPlayer === 2 || (qeqehaxConfig.showPlayer === 1 && (entity.ennemy || entity.friend) && !entity.bot);
       entity.myObject3D.boxMesh.visible = qeqehaxConfig.showBox === 2 || (qeqehaxConfig.showBox === 1 && (entity.ennemy || entity.friend) && !entity.bot);
       entity.myObject3D.outline.visible = qeqehaxConfig.showOutline === 2 || (qeqehaxConfig.showOutline === 1 && (entity.ennemy || entity.friend) && !entity.bot);
       entity.myObject3D.playerWireframe.visible = qeqehaxConfig.showWireframe === 2 || (qeqehaxConfig.showWireframe === 1 && (entity.ennemy || entity.friend) && !entity.bot);
       entity.myObject3D.box2d.visible = qeqehaxConfig.show2dBox === 2 || (qeqehaxConfig.show2dBox === 1 && (entity.ennemy || entity.friend) && !entity.bot);
       entity.myObject3D.sprite.visible = qeqehaxConfig.showNameTags && !entity.ennemy && !qeqehaxConfig.heldItemEsp;
       entity.myObject3D.triggerMesh.visible = debug;

       setTransform(entity.myObject3D, entity, false);

       if (entity.myObject3D.dirArrow) {
         const showArrow = (qeqehaxConfig.showDirArrow === 2 || (qeqehaxConfig.showDirArrow === 1 && entity.ennemy && !entity.bot)) && !entity._isSpectated;
         entity.myObject3D.dirArrow.visible = showArrow;
         if (showArrow) {
           skinnedMesh.skeleton.bones[5].getWorldDirection(_tmpVec3B);
           const localDir = _tmpVec3B.applyQuaternion(_tmpQuat.copy(entity.myObject3D.quaternion).invert());
           entity.myObject3D.dirArrow.setDirection(localDir);
           entity.myObject3D.dirArrow.setLength(qeqehaxConfig.dirArrowLength, 0.4, 0.3);
           entity.myObject3D.dirArrow.position.y = isSneak ? 0.775 : 1.15;
         }
       }

       if (entity.playerName) {
         const pDist = Math.round(camera.position.distanceTo(entity.myObject3D.position));
         let playerColor = entity.ennemy ? "#ff4444" : "#44ff44";
         if (entity.friend) playerColor = "#4444ff";
         if (entity.bot) playerColor = qeqehaxConfig.botColor;
         let playerArrow = "•";
         try {
           const dirX = entity.myObject3D.position.x - camera.position.x;
           const dirZ = entity.myObject3D.position.z - camera.position.z;
           camera.getWorldDirection(_tmpVec3B);
           let angle = Math.atan2(dirX, dirZ) - Math.atan2(_tmpVec3B.x, _tmpVec3B.z);
           let deg = angle * (180 / Math.PI);
           if (deg < 0) deg += 360;
           if (deg > 337.5 || deg <= 22.5) playerArrow = "↑";
           else if (deg > 22.5 && deg <= 67.5) playerArrow = "↗";
           else if (deg > 67.5 && deg <= 112.5) playerArrow = "→";
           else if (deg > 112.5 && deg <= 157.5) playerArrow = "↘";
           else if (deg > 157.5 && deg <= 202.5) playerArrow = "↓";
           else if (deg > 202.5 && deg <= 247.5) playerArrow = "↙";
           else if (deg > 247.5 && deg <= 292.5) playerArrow = "←";
           else if (deg > 292.5 && deg <= 337.5) playerArrow = "↖";
         } catch (err) {}
         window.playerMap.set(entity.playerName, {
           dist: pDist,
           color: playerColor,
           arrow: playerArrow
         });
       }

       const pos = _entityPos;
       if (qeqehaxConfig.prediction > 0 && !(qeqehaxConfig.sniperNoPrediction && qeqehaxConfig.gunDelay === 3)) {
         pos.copy(entity.predictedTargetPosition);
       } else {
         key2pos(entity.position, pos);
       }
       const shouldUseSneakHeight = isSneak || Date.now() - entity.lastSneak < qeqehaxConfig.standUpDelay;
       pos.y += shouldUseSneakHeight ? qeqehaxConfig.sneakHeight : qeqehaxConfig.heightLine;
       if (qeqehaxConfig.gunDelay != 2 && keyDown(' ')) {
         pos.y -= qeqehaxConfig.jumpOffset;
       }
       if (lookUp(selfPos, pos) && (shouldUseSneakHeight ? qeqehaxConfig.sneakHeight < 0.875 : qeqehaxConfig.heightLine < 1.25)) {
         pos.y += Math.min(0.1, (shouldUseSneakHeight ? 0.875 - qeqehaxConfig.sneakHeight : 1.25 - qeqehaxConfig.heightLine));
       }
       let maxHeight = shouldUseSneakHeight ? 0.875 : 1.25;
       key2pos(entity.position, _tmpVec3B);
       if (pos.y > _tmpVec3B.y + maxHeight) {
         pos.y = _tmpVec3B.y + maxHeight;
       }
       if (qeqehaxConfig.showLine === 2 || (qeqehaxConfig.showLine === 1 && (entity.ennemy || entity.friend) && !entity.bot)) {
         if (qeqehaxConfig.rainbow) {
           color.setHSL(time % 2000 / 2000, 1, 0.5);
         } else if (entity.friend) {
           color.set(colors.friend);
         } else if (entity.bot) {
           color.set(colors.bot);
         } else if (qeqehaxConfig.distanceTracers) {
           color.lerpColors(colors.ennemy, colors.player, pos.distanceTo(selfPos) / qeqehaxConfig.ennemyDistance);
         } else if (entity.ennemy) {
           color.set(colors.ennemy);
         } else {
           color.set(colors.player);
         }
         color.a = 1;
         if (lineVertexCount + 2 <= MAX_TRACER_LINES * 2) {
           const pi = lineVertexCount * 3,
             ci = lineVertexCount * 4;
           linePositionBuffer[pi] = lineOrigin.x;
           linePositionBuffer[pi + 1] = lineOrigin.y;
           linePositionBuffer[pi + 2] = lineOrigin.z;
           linePositionBuffer[pi + 3] = pos.x;
           linePositionBuffer[pi + 4] = pos.y;
           linePositionBuffer[pi + 5] = pos.z;
           lineColorBuffer[ci] = color.r;
           lineColorBuffer[ci + 1] = color.g;
           lineColorBuffer[ci + 2] = color.b;
           lineColorBuffer[ci + 3] = color.a;
           lineColorBuffer[ci + 4] = color.r;
           lineColorBuffer[ci + 5] = color.g;
           lineColorBuffer[ci + 6] = color.b;
           lineColorBuffer[ci + 7] = color.a;
           lineVertexCount += 2;
         }
       }
       const currentPriority = entity.weaponPriority || 1;
       if ((shouldAimbot || qeqehaxConfig.showRaycastPoints) && (entity.ennemy || qeqehaxConfig.allEnnemies) && !entity.friend && !(entity.bot && (!qeqehaxConfig.allEnnemies || qeqehaxConfig.ignoreBots)) && (!isInSpawn(pos) || !qeqehaxConfig.spawnIgnore)) {
         const distance = pos.distanceTo(selfPos);
         let target = pos.clone();
         myDummy.position.copy(clientCamera.position);
         myDummy.lookAt(target);
         _tmpVec3B.set(0, 0, -1).applyQuaternion(myDummy.quaternion);
         const angleDifference = cameraForward.angleTo(_tmpVec3B);
         const maxAngle = qeqehaxConfig.aimRadius ? qeqehaxConfig.maxAngleInRadians : Math.PI;
         if (angleDifference < maxAngle) {
           const isBetter = qeqehaxConfig.smartTargeting ?
             (currentPriority > aimbotTarget.priority || (currentPriority === aimbotTarget.priority &&
               (qeqehaxConfig.targetOrder === 1 ? distance < aimbotTarget.distance : angleDifference < aimbotTarget.angleDifference))) :
             (qeqehaxConfig.targetOrder === 1 ? distance < aimbotTarget.distance : angleDifference < aimbotTarget.angleDifference);
           if (isBetter) {
             let visible = qeqehaxConfig.aimbotIgnoreWall;
             if (!visible) {
               if (isRaycastFrame) {
                 const centerTarget = target.clone();
                 const rayDir = _tmpVec3C.subVectors(target, selfPos).normalize();
                 raycaster.set(selfPos, rayDir);
                 let behindBlock = false;
                 let totalHits = 0;
                 let wallDepth = 1e9;
                 entity._raycastCenter = centerTarget;
                 entity._raycastOffsets = null;
                 entity._raycastIsSniper = qeqehaxConfig.gunDelay == 3;
                 for (const chunk of chunks) {
                   chunk.material.side = THREE.DoubleSide;
                   if (raycaster.ray.intersectsBox(chunk.box)) {
                     const hits = raycaster.intersectObject(chunk);
                     const entry = hits[0];
                     const exit = hits[1];
                     if (entry && entry.distance < distance) {
                       behindBlock = true;
                       totalHits += hits.length;
                       if (exit) wallDepth = exit.distance - entry.distance;
                       if (!qeqehaxConfig.multiPoint || totalHits > 2) break;
                     }
                   }
                 }
                 if (qeqehaxConfig.waterFix && totalHits === 1) behindBlock = false;
                 if (behindBlock && qeqehaxConfig.multiPoint) {
                   const off = qeqehaxConfig.gunDelay == 3 ? qeqehaxConfig.multiPointOffsetForSniper : qeqehaxConfig.multiPointOffset;
                   if (!entity._offsetVecs) {
                     entity._offsetVecs = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
                   }
                   entity._offsetVecs[0].set(target.x + off, target.y, target.z + off);
                   entity._offsetVecs[1].set(target.x + off, target.y, target.z - off);
                   entity._offsetVecs[2].set(target.x - off, target.y, target.z + off);
                   entity._offsetVecs[3].set(target.x - off, target.y, target.z - off);
                   const offsets = entity._offsetVecs;
                   entity._raycastOffsets = offsets;
                   const isLowestAngle = angleDifference <= lowestAngle + 0.01;
                   const shouldTryHarder = isLowestAngle || entity.enemyIndex === indexToCheck;
                   if (shouldTryHarder || (totalHits <= 2 + (totalHits % 2) && wallDepth <= 0.45)) {
                     for (const t of offsets) {
                       const d = t.distanceTo(selfPos);
                       rayDir.subVectors(t, selfPos).normalize();
                       raycaster.set(selfPos, rayDir);
                       let blocked = false;
                       let offsetHits = 0;
                       for (const chunk of chunks) {
                         if (raycaster.ray.intersectsBox(chunk.box)) {
                           const hits = raycaster.intersectObject(chunk);
                           if (hits[0] && hits[0].distance < d) {
                             blocked = true;
                             offsetHits += hits.length;
                             if (offsetHits > 1) break;
                           }
                         }
                       }
                       if (qeqehaxConfig.waterFix && offsetHits === 1) blocked = false;
                       if (!blocked) {
                         target = t.clone();
                         behindBlock = false;
                         break;
                       }
                     }
                   }
                 }
                 entity.lastRaycastVisible = !behindBlock;
                 entity.lastAimOffset = behindBlock ? null : target.clone().sub(centerTarget);
               } else if (entity.lastAimOffset) {
                 target.add(entity.lastAimOffset);
               }
               visible = entity.lastRaycastVisible !== false;
             }
             if (visible) {
               aimbotTarget.angleDifference = angleDifference;
               aimbotTarget.distance = distance;
               aimbotTarget.target = target;
               aimbotTarget.priority = currentPriority;
               aimbotTarget.entity = entity;
               color.setHSL(time % 2000 / 2000, 1, 0.5);
             }
           }
         }
       }
       if (!entity.lastPositions) entity.lastPositions = [new THREE.Vector3()];
       entity.lastPositions[0].copy(entity.myObject3D.position);
     } else if (entity.isItem && qeqehaxConfig.showItems && itemLimit > 0) {
       if (!entity.itemBox) {
         const innerMat = new THREE.MeshBasicMaterial({
           color: 0xffffff,
           transparent: true,
           opacity: 0.15,
           depthTest: false
         });
         const edgeMat = new THREE.LineBasicMaterial({
           color: 0xffffff,
           linewidth: 2,
           transparent: true,
           opacity: 0.9,
           depthTest: false
         });
         entity.itemBox = new THREE.Mesh(glassBoxGeo, innerMat);
         entity.itemBox.frustumCulled = false;
         entity.itemBox.layers.set(LAYER_MAIN_ONLY);
         const edges = new THREE.LineSegments(glassEdgesGeo, edgeMat);
         edges.frustumCulled = false;
         edges.layers.set(LAYER_MAIN_ONLY);
         entity.itemBox.add(edges);
         entity.itemBox.isItem = true;
         entity.itemBox.visible = true;
         entity.itemBox.keep = {
           bool: false
         };
         scene.add(entity.itemBox);
         entity.lastTag = "";
       }
       let voxelCount = 0;
       let itemColor = "";
       let lightColor = "";
       const toHex = (c) => {
         let val = Math.max(0, Math.min(1, c));
         return Math.round(val * 255).toString(16).padStart(2, '0');
       };
       try {
         const scanItem = (obj) => {
           if (obj.geometry && obj.geometry.attributes && obj.geometry.attributes.position) {
             const vCount = obj.geometry.attributes.position.count;
             if (vCount > 10) {
               voxelCount += vCount;
               if (!itemColor && obj.geometry.attributes.color) {
                 const cArr = obj.geometry.attributes.color.array;
                 if (cArr.length >= 3) {
                   let r = cArr[0],
                     g = cArr[1],
                     b = cArr[2];
                   if (r > 1 || g > 1 || b > 1) {
                     r /= 255;
                     g /= 255;
                     b /= 255;
                   }
                   itemColor = "#" + toHex(r) + toHex(g) + toHex(b);
                 }
               } else if (!itemColor && obj.material && obj.material.color && !obj.material.map) {
                 itemColor = "#" + obj.material.color.getHexString();
               }
             } else if (vCount <= 10) {
               if (obj.material && obj.material.color) {
                 lightColor = "#" + obj.material.color.getHexString();
               }
             }
           }
           if (obj.isLight && obj.color) {
             lightColor = "#" + obj.color.getHexString();
           }
           if (obj.type === 'Sprite' && obj.material && obj.material.color) {
             lightColor = "#" + obj.material.color.getHexString();
           }
           if (obj[childrenKey] && obj[childrenKey].length > 0) {
             for (const sub of obj[childrenKey]) scanItem(sub);
           }
         };
         for (const child of entity[childrenKey]) scanItem(child);
       } catch (e) {}
       if (!itemColor) itemColor = "#ffffff";
       if (!lightColor) lightColor = "#000000";
       const lookupKeyExact = voxelCount + "_" + itemColor;
       const lookupKeyVoxel = voxelCount.toString();
       let targetStr = "#ffffff";
       let baseName = "Loading...";
       let isKnownItem = false;
       let foundKey = null;
       if (window.globalItemDict[lookupKeyExact]) {
         foundKey = lookupKeyExact;
       } else if (window.globalItemDict[lookupKeyVoxel]) {
         foundKey = lookupKeyVoxel;
       }
       if (voxelCount === 0) {
         baseName = "Spray";
         targetStr = "#aaaaaa";
         isKnownItem = true;
       } else if (foundKey) {
         let foundItem = window.globalItemDict[foundKey];
         baseName = foundItem.name;
         isKnownItem = true;
         if (foundItem.useLightColor) {
           targetStr = (lightColor !== "#000000") ? lightColor : "#ffffff";
         } else {
           targetStr = foundItem.str;
         }
         window.nearbyItemCounts.set(foundKey, (window.nearbyItemCounts.get(foundKey) || 0) + 1);
       } else {
         isKnownItem = false;
         targetStr = (lightColor !== "#000000") ? lightColor : "#ffffff";
         if (voxelCount < 30) {
           baseName = "New Ammo";
           targetStr = "#00ffff";
         } else if (voxelCount >= 30 && voxelCount < 150) {
           baseName = "New Item";
         } else if (voxelCount >= 150 && voxelCount < 5000) {
           baseName = "New Weapon";
         } else {
           baseName = "New Big Item";
         }
       }
       let targetHex = parseInt(targetStr.replace("#", ""), 16) || 0xffffff;
       let displayName = isKnownItem ? baseName : `${baseName} [V:${voxelCount} | C:${itemColor} | L:${lightColor}]`;
       entity.itemBox.material.color.setHex(targetHex);
       entity.itemBox.children[0].material.color.setHex(targetHex);
       const currentTag = targetStr + displayName;
       if (qeqehaxConfig.showItemNames && entity.lastTag !== currentTag) {
         if (entity.itemNameSprite) {
           entity.itemNameSprite.material.map.dispose();
           entity.itemNameSprite.material.dispose();
           entity.itemBox.remove(entity.itemNameSprite);
         }
         const canvas = document.createElement('canvas');
         const ctx = canvas.getContext('2d');
         ctx.font = "Bold 70px Arial";
         const metrics = ctx.measureText(displayName);
         canvas.width = metrics.width + 40;
         canvas.height = 100;
         ctx.font = "Bold 70px Arial";
         ctx.textBaseline = "middle";
         ctx.textAlign = "center";
         ctx.lineWidth = 6;
         ctx.strokeStyle = "black";
         ctx.strokeText(displayName, canvas.width / 2, canvas.height / 2);
         ctx.fillStyle = targetStr;
         ctx.fillText(displayName, canvas.width / 2, canvas.height / 2);
         const tex = new THREE.CanvasTexture(canvas);
         const newSprite = new THREE.Sprite(new THREE.SpriteMaterial({
           map: tex,
           depthTest: false
         }));
         newSprite.layers.set(LAYER_MAIN_ONLY);
         const textScale = 0.2;
         newSprite.scale.set(textScale * (canvas.width / canvas.height), textScale, 1);
         newSprite.position.y = 0.4;
         entity.itemBox.add(newSprite);
         entity.itemNameSprite = newSprite;
         entity.lastTag = currentTag;
       }
       if (!qeqehaxConfig.showItemNames && entity.itemNameSprite) {
         entity.itemBox.remove(entity.itemNameSprite);
         entity.itemNameSprite = null;
         entity.lastTag = "";
       }
       setTransform(entity.itemBox, entity, false);
       let itemMode = 1;
       if (foundKey && voxelCount !== 0) {
         if (window.tracedItemKeys.has(foundKey)) {
           itemMode = window.tracedItemKeys.get(foundKey);
         } else {
           let tHex = targetStr.toLowerCase();
           let uiColor = tHex;
           if (tHex === '#00ff00' || tHex === '#2ecc71') uiColor = '#2ecc71';
           else if (tHex === '#0088ff' || tHex === '#3498db' || tHex === '#0000ff' || tHex === '#00ffff') uiColor = '#3498db';
           else if (tHex === '#aa00ff' || tHex === '#9b59b6' || tHex === '#ff00ff') uiColor = '#9b59b6';
           else if (tHex === '#ffaa00' || tHex === '#f1c40f' || tHex === '#ffff00') uiColor = '#f1c40f';
           else if (tHex !== '#ffffff' && tHex !== '#aaaaaa') uiColor = '#ff0000';
           if (window.tracedItemKeys.has(`${foundKey}_${uiColor}`)) {
             itemMode = window.tracedItemKeys.get(`${foundKey}_${uiColor}`);
           }
         }
       }
       entity.itemBox.visible = itemMode > 0;
       itemLimit -= itemMode > 0 ? 1 : 0;
       if (itemMode === 2) {
         let r = (targetHex >> 16 & 255) / 255;
         let g = (targetHex >> 8 & 255) / 255;
         let b = (targetHex & 255) / 255;
         if (lineVertexCount + 2 <= MAX_TRACER_LINES * 2) {
           const pi = lineVertexCount * 3,
             ci = lineVertexCount * 4;
           linePositionBuffer[pi] = lineOrigin.x;
           linePositionBuffer[pi + 1] = lineOrigin.y;
           linePositionBuffer[pi + 2] = lineOrigin.z;
           linePositionBuffer[pi + 3] = entity.itemBox.position.x;
           linePositionBuffer[pi + 4] = entity.itemBox.position.y;
           linePositionBuffer[pi + 5] = entity.itemBox.position.z;
           lineColorBuffer[ci] = r;
           lineColorBuffer[ci + 1] = g;
           lineColorBuffer[ci + 2] = b;
           lineColorBuffer[ci + 3] = 0.8;
           lineColorBuffer[ci + 4] = r;
           lineColorBuffer[ci + 5] = g;
           lineColorBuffer[ci + 6] = b;
           lineColorBuffer[ci + 7] = 0.8;
           lineVertexCount += 2;
         }
       }
     }
   });
   colorsDirty = false;
   indexToCheck++;
   indexToCheck %= aliveEnemyCount;
   if (qeqehaxConfig.spinbot && !keyDown('w') && !keyDown('a') && !keyDown('s') && !keyDown('d') && !shootKey && !keyDown('c') && !keyDown(' ')) {
     let tempRot = {
       x: Math.random() * 10000 - 5000,
       y: -1e9, //worldCamera.position.YbY,
       z: Math.random() * 10000 - 5000,
     }
     dummyLookAt.position.copy(selfPos);
     dummyLookAt.lookAt(tempRot.x, tempRot.y, tempRot.z);
     worldCamera.rotation.set(dummyLookAt.rotation.x, dummyLookAt.rotation.y, dummyLookAt.rotation.z);
   }
   // Always update realRot with the current camera rotation (recoil included)

   const aimbotActive = qeqehaxConfig.aimbot && shouldAimbot && aimbotTarget.target;

   // Raycast point visualization
   raycastCenterPoint.visible = false;
   for (let i = 0; i < 4; i++) raycastOffsetPoints[i].visible = false;
   if (qeqehaxConfig.showRaycastPoints && aimbotTarget.entity) {
     const ent = aimbotTarget.entity;
     if (ent._raycastCenter) {
       raycastCenterPoint.position.copy(ent._raycastCenter);
       raycastCenterPoint.visible = true;
     }
     if (ent._raycastOffsets) {
       const mat = ent._raycastIsSniper ? raycastSniperMat : raycastNormalMat;
       for (let i = 0; i < 4; i++) {
         raycastOffsetPoints[i].position.copy(ent._raycastOffsets[i]);
         raycastOffsetPoints[i].material = mat;
         raycastOffsetPoints[i].visible = true;
       }
     }
   }

   let realRot = xyz2YawPitch(worldCamera);

   if (aimbotActive) {
     const randomOffset = 0;
     aimbotTarget.target.x += Math.random() * (randomOffset * 2) - randomOffset;
     aimbotTarget.target.y += Math.random() * (randomOffset * 2) - randomOffset;
     aimbotTarget.target.z += Math.random() * (randomOffset * 2) - randomOffset;
     // Calculate target look direction from real position
     dummyLookAt.position.copy(selfPos);
     dummyLookAt.lookAt(aimbotTarget.target);
     const targetDir = xyz2YawPitch(dummyLookAt);

     // Compute total yaw/pitch from real camera + current aimbot offset
     const combinedYaw = realRot.yaw + currentRot.yaw;
     const combinedPitch = realRot.pitch + currentRot.pitch;

     // Difference between desired and current combined rotation
     let deltaYaw = angleDiff(targetDir.yaw, combinedYaw);
     let deltaPitch = angleDiff(targetDir.pitch, combinedPitch);

     // Instant threshold (in radians)
     const instantThreshold = 1e5 * Math.PI / 180;

     if (Math.abs(deltaYaw) > instantThreshold || Math.abs(deltaPitch) > instantThreshold) {
       // Instant snap to target
       currentRot.yaw = angleDiff(targetDir.yaw, realRot.yaw);
       currentRot.pitch = angleDiff(targetDir.pitch, realRot.pitch);
     } else {
       // Smoothly approach target
       const aimLerpYaw = qeqehaxConfig.aimPowerX;
       const aimLerpPitch = qeqehaxConfig.aimPowerY;
       currentRot.yaw += deltaYaw * aimLerpYaw;
       currentRot.pitch += deltaPitch * aimLerpPitch;
     }

     offsetRot = currentRot;

     // Final target rotation = real camera rotation + offset
     const finalYaw = realRot.yaw + currentRot.yaw;
     const finalPitch = realRot.pitch + currentRot.pitch;

     const tempCam = yawPitch2XYZ({
       yaw: finalYaw,
       pitch: finalPitch
     });

     if (qeqehaxConfig.aimDelay === 0) {
       worldCamera.rotation.set(tempCam.x, tempCam.y, tempCam.z);
     } else {
       setTimeout(() => {
         worldCamera.rotation.set(tempCam.x, tempCam.y, tempCam.z);
       }, qeqehaxConfig.aimDelay);
     }

     if (qeqehaxConfig.silentAim) {
       worldCamera.updateMatrixWorld(true);
       isSilentSnapped = true;
     } else {
       isSilentSnapped = false;
     }

     wasAimbotActive = true;
   } else {
     offsetRot.pitch = clampOffsetPitch(realRot.pitch, offsetRot.pitch);
     const finalYaw = realRot.yaw + offsetRot.yaw;
     let finalPitch = realRot.pitch + offsetRot.pitch;
     const tempCam = yawPitch2XYZ({
       yaw: finalYaw,
       pitch: finalPitch
     });

     currentRot = {
       yaw: 0,
       pitch: 0
     };

     wasAimbotActive = false;
   }

   const shouldTrigger = ((qeqehaxConfig.triggerBot === 1 && aimKey) || (qeqehaxConfig.triggerBot === 2)) && ((worldCamera.fov < 30 && deltaFov < 1e-5) || !(qeqehaxConfig.gunDelay === 3));
   let targetDistance = -1;
   if (shouldTrigger) {
     _tmpVec3B.copy(camera.position);
     _tmpEuler.copy(camera.rotation);
     camera.rotation.copy(worldCamera.rotation);
     camera.position.copy(selfPos);
     raycaster.set(selfPos, camera.getWorldDirection(_tmpVec3C));
     camera.rotation.copy(_tmpEuler);
     camera.position.copy(_tmpVec3B);
     let hasHit = false;
     for (const entity of entities) {
       if (!entity.myObject3D.visible) continue;
       if (entity.isPlayer && (entity.ennemy || qeqehaxConfig.allEnnemies) && !(entity.bot && (!qeqehaxConfig.allEnnemies || qeqehaxConfig.ignoreBots))) {
         const triggerMesh = entity.myObject3D.triggerMesh;
         const basePos = key2pos(entity.position);
         const halfHeight = triggerMesh.scale.y / 2;
         triggerMesh.isTemp = true;
         triggerMesh.position.x = entity.predictedTargetPosition.x - basePos.x;
         triggerMesh.position.y = entity.predictedTargetPosition.y - basePos.y + halfHeight;
         triggerMesh.position.z = entity.predictedTargetPosition.z - basePos.z;
         const hit = raycaster.intersectObject(triggerMesh);
         triggerMesh.position = basePos;
         if (hit.length) {
           hasHit = true;
           if (entity.friend) {
             hasHit = false;
             break;
           }
           const hitDistance = hit[0].distance;
           let wallHits = 0;
           for (const chunk of chunks) {
             if (raycaster.ray.intersectsBox(chunk.box)) {
               const chunkHits = raycaster.intersectObject(chunk);
               if (chunkHits[0] && chunkHits[0].distance < hitDistance) {
                 hasHit = false;
                 wallHits += chunkHits.length;
                 if (wallHits > 1) break;
               }
             }
           }
           // Single hit = water (passable), 2+ = solid wall
           if (wallHits == 1) hasHit = true;
           if (hasHit) {
             targetDistance = getDist(selfPos, entity.position, false);
             break;
           }
         }
       }
     }
     setFiring(hasHit, targetDistance);
   } else {
     setFiring(false, targetDistance);
   }
   // Ghost tracer line from freecam to real position
   if (qeqehaxConfig.freecam && qeqehaxConfig.ghostTracers && lineVertexCount + 2 <= MAX_TRACER_LINES * 2) {
     const pi = lineVertexCount * 3,
       ci = lineVertexCount * 4;
     linePositionBuffer[pi] = lineOrigin.x;
     linePositionBuffer[pi + 1] = lineOrigin.y;
     linePositionBuffer[pi + 2] = lineOrigin.z;
     linePositionBuffer[pi + 3] = savedGhostPos.x;
     linePositionBuffer[pi + 4] = savedGhostPos.y - 0.7;
     linePositionBuffer[pi + 5] = savedGhostPos.z;
     lineColorBuffer[ci] = 1;
     lineColorBuffer[ci + 1] = 1;
     lineColorBuffer[ci + 2] = 0;
     lineColorBuffer[ci + 3] = 0.8;
     lineColorBuffer[ci + 4] = 1;
     lineColorBuffer[ci + 5] = 1;
     lineColorBuffer[ci + 6] = 0;
     lineColorBuffer[ci + 7] = 0.8;
     lineVertexCount += 2;
   }
   // Marker rendering — position sprites and draw tracer lines
   if (!qeqehaxConfig.markPosition && window.savedMarks.length > 0) {
     window.savedMarks.forEach(m => {
       if (m.sprite) m.sprite.visible = false;
     });
   }
   if (qeqehaxConfig.markPosition && window.savedMarks.length > 0) {
     window.savedMarks.forEach(m => {
       if (m.sprite) {
         m.sprite.visible = m.active;
         if (m.active) {
           m.sprite.position.copy(m.pos);
           m.sprite.position.y += 1.5;
         }
       }
       if (m.active && lineVertexCount + 2 <= MAX_TRACER_LINES * 2) {
         const pi = lineVertexCount * 3,
           ci = lineVertexCount * 4;
         linePositionBuffer[pi] = lineOrigin.x;
         linePositionBuffer[pi + 1] = lineOrigin.y;
         linePositionBuffer[pi + 2] = lineOrigin.z;
         linePositionBuffer[pi + 3] = m.pos.x;
         linePositionBuffer[pi + 4] = m.pos.y;
         linePositionBuffer[pi + 5] = m.pos.z;
         lineColorBuffer[ci] = 1;
         lineColorBuffer[ci + 1] = 0;
         lineColorBuffer[ci + 2] = 0.27;
         lineColorBuffer[ci + 3] = 0.8;
         lineColorBuffer[ci + 4] = 1;
         lineColorBuffer[ci + 5] = 0;
         lineColorBuffer[ci + 6] = 0.27;
         lineColorBuffer[ci + 7] = 0.8;
         lineVertexCount += 2;
       }
     });
   }

   line.geometry.attributes.position.needsUpdate = true;
   line.geometry.attributes.color.needsUpdate = true;
   line.geometry.setDrawRange(0, lineVertexCount);
   line.visible = qeqehaxConfig.showLine || (qeqehaxConfig.freecam && qeqehaxConfig.ghostTracers) || Array.from(window.tracedItemKeys.values()).includes(2) || (qeqehaxConfig.markPosition && window.savedMarks.some(m => m.active));

   if (qeqehaxConfig.freecam) {
     clientCamera.updateMatrixWorld(true);
     camera.position.copy(clientCamera.position);
     camera.quaternion.copy(clientCamera.quaternion);
     camera.updateMatrixWorld(true);
   }
   renderer.render(scene, camera);

   // Minimap — layers handle render exclusion, but we still reset item visibility
   // so stale item boxes (entities removed from array) become invisible
   const scale = qeqehaxConfig.mapZoom / 3;
   entities.forEach(entity => {
     if (entity.isPlayer) {
       entity.myObject3D.playerMiniMap.visible = true;
       entity.myObject3D.playerMiniMap.scale.set(scale, 1, scale);
     }
   });
   if (worldCamera) {
     minimapCamera.left = -qeqehaxConfig.mapZoom;
     minimapCamera.right = qeqehaxConfig.mapZoom;
     minimapCamera.top = qeqehaxConfig.mapZoom;
     minimapCamera.bottom = -qeqehaxConfig.mapZoom;
     minimapCamera.position.copy(camera.position);
     minimapCamera.position.y += 50;
     minimapCamera.position.z += qeqehaxConfig.mapOffsetZ;
     minimapCamera.rotation.y = camera.rotation.y;
     minimapCamera.updateProjectionMatrix();

     // Minimap self-arrow
     myCenterArrowGroup.visible = true;
     myCenterArrowGroup.position.copy(camera.position);
     myCenterArrowGroup.position.y += 1;
     myCenterArrowGroup.rotation.set(0, camera.rotation.y, 0);
     myArrow.scale.set(scale / 2, scale / 2, scale / 2);

     renderer.getViewport(saveViewport);
     renderer.getScissor(saveScissor);
     let saveScissorTest = renderer.getScissorTest();
     renderer.setViewport(minimapViewport);
     renderer.setScissor(minimapViewport);
     renderer.setScissorTest(true);

     renderer.render(scene, minimapCamera);

     renderer.setViewport(saveViewport);
     renderer.setScissor(saveScissor);
     renderer.setScissorTest(saveScissorTest);
     myCenterArrowGroup.visible = false;
   }
   if (targetIndex >= playerCount) targetIndex = 0;
   else if (targetIndex < 0) targetIndex = playerCount - 1;
   let color2;
   if (playerCount === 0) {
     color2 = '#018a1f';
   } else if (playerCount >= 1 && playerCount <= 4) {
     color2 = '#b0b300';
   } else if (playerCount >= 5 && playerCount <= 9) {
     color2 = '#cf8002';
   } else if (playerCount >= 10 && playerCount <= 14) {
     color2 = '#b82e00';
   } else {
     color2 = '#630000';
   }
   playerCountElement.innerHTML = 'Player count: ' + playerCount;
   playerCountElement.style.color = color2;
   playerCountElement.style.display = qeqehaxConfig.playerCount ? 'block' : 'none';

   const childrenToRemove = [];
   window.myScene = scene;
   scene.children.forEach(child => {
     if (child.visible === false && (child.type === 'Object3D' || child.type === 'Mesh')) {
       if ((child.isItem && child.keep.bool === false) || child.renderBox) {
         childrenToRemove.push(child);
       } else if (child._isEntityObj && child._lastSeenFrame !== raycastFrame) {
         childrenToRemove.push(child);
       }
     }
     if (child.type === 'Object3D' || child.type === 'Mesh') {
       child.visible = false;
       if (child.keep !== undefined) child.keep.bool = false;
     }
   });
   childrenToRemove.forEach(child => {
     disposeObject(child);
     scene.remove(child);
   });
   if (qeqehaxConfig.freecam || qeqehaxConfig.thirdPerson == 1) {
     cube.visible = true;
     worldCamera.position.copy(pos2key(worldCamera.position, qeqehaxConfig.freecam ? freecamPos : tppPos));
   } else {
     cube.visible = false;
   }
   setTransform(camera, worldScene, false);
   if (qeqehaxConfig.freecam) {
     camera.position.copy(clientCamera.position);
     camera.quaternion.copy(clientCamera.quaternion);
   } else {
     setTransform(camera, worldCamera, false);
   }
   isShootFrame = false;
 }
 window.addEventListener('resize', () => {
   renderer.setSize(window.innerWidth, window.innerHeight);
 });

 // Anti-AFK
 setInterval(() => {
   if (qeqehaxConfig.antiAFK && !qeqehaxConfig.freecam) {
     document.dispatchEvent(new KeyboardEvent('keydown', {
       keyCode: 87
     }));
     setTimeout(() => {
       document.dispatchEvent(new KeyboardEvent('keyup', {
         keyCode: 87
       }));
       document.dispatchEvent(new KeyboardEvent('keydown', {
         keyCode: 83
       }));
       setTimeout(() => {
         document.dispatchEvent(new KeyboardEvent('keyup', {
           keyCode: 83
         }));
       }, 500);
     }, 500);
   }
 }, 5000);

 // Radar update interval
 setInterval(() => {
   const radarPanel = document.getElementById('radar-panel');
   if (!radarPanel) return;
   if (!qeqehaxConfig.showRadar) {
     radarPanel.style.display = 'none';
     return;
   } else {
     radarPanel.style.display = '';
   }
   const content = document.getElementById('radar-content');
   if (!content) return;
   let html = '';
   if (window.radarMode === 'players') {
     const count = window.playerMap ? window.playerMap.size : 0;
     html += `<div style="color:#aaa; font-size:10px; margin-bottom:6px; text-align:center;">${count} player${count !== 1 ? 's' : ''} nearby</div>`;
     if (!window.playerMap || window.playerMap.size === 0) {
       html += '<div style="color:#ffcc00; font-size:11px; text-align:center; padding: 8px;">No one in sight...</div>';
     } else {
       const sortedPlayers = Array.from(window.playerMap.entries()).map(([name, data]) => ({
         name,
         ...data
       })).sort((a, b) => a.dist - b.dist);
       sortedPlayers.forEach(p => {
         html += `<div class="radar-row" style="color:${p.color};">
 					<span style="width:20px; text-align:center; font-size:14px; margin-right:4px; flex-shrink:0;">${p.arrow || "•"}</span>
 					<span style="flex-grow:1; overflow:hidden; text-overflow:ellipsis; font-weight:bold;">${p.name}</span>
 					<span class="dist-text">${p.dist}m</span>
 				</div>`;
       });
     }
   } else if (window.radarMode === 'items') {
     html += `<div style="margin-bottom: 8px; width: 100%;">
 			<button onclick="window.resetTracers()" style="width: 100%; background: rgba(255, 0, 0, 0.2); color: #ff4444; border: 1px solid #ff0000; border-radius: 4px; font-weight: bold; cursor: pointer; font-size: 10px; padding: 4px 0;">RESET ALL ITEMS</button>
 		</div>`;
     for (const key in window.globalItemDict) {
       const itemDef = window.globalItemDict[key];
       const count = window.nearbyItemCounts.get(key) || 0;
       const itemState = window.tracedItemKeys.get(key);
       const btnColor = itemState === 0 ? "rgba(102, 0, 0, 0.7)" : itemState === 2 ? "#ff8800" : "#2dd000";
       const btnText = itemState === 0 ? "OFF" : itemState === 2 ? "TRC" : "ON";
       const itemColor = itemDef.str || "#ffffff";
       const opacity = count > 0 ? "1" : "0.5";
       const countHtml = count > 0 ? `<span style="color:#00ff00;">[${count}]</span>` : `<span style="color:#555;">[0]</span>`;
       const nameUpper = itemDef.name.toUpperCase();
       const isWeapon = (nameUpper.includes("RIFLE") || nameUpper.includes("GUN") || nameUpper.includes("PISTOL") || nameUpper.includes("SMG") || nameUpper.includes("SNIPER") || nameUpper.includes("REVOLVER") || nameUpper.includes("SHOVEL")) && !nameUpper.includes("AMMO");
       html += `<div class="radar-row" style="flex-direction: column; align-items: stretch; opacity: ${opacity};">
 				<div style="display: flex; align-items: center; width: 100%;">
 					<button onmousedown="window.toggleItemTracer('${key}')" style="margin-right: 6px; background: ${btnColor}; color: white; border: 1px solid ${itemColor}; border-radius: 4px; width: 30px; height: 20px; cursor: pointer; font-size: 9px; font-weight: bold; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">${btnText}</button>
 					<span style="flex-grow:1; overflow:hidden; text-overflow:ellipsis; font-weight:bold; color:${itemColor}; font-size:11px;">${itemDef.name}</span>
 					<span class="dist-text" style="font-size:11px;">${countHtml}</span>
 				</div>`;
       if (isWeapon) {
         const tiers = [{
             name: 'Good',
             color: '#2ecc71'
           },
           {
             name: 'Rare',
             color: '#3498db'
           },
           {
             name: 'Epic',
             color: '#9b59b6'
           },
           {
             name: 'Legend',
             color: '#f1c40f'
           },
           {
             name: 'Mythic',
             color: '#ff0000'
           }
         ];
         html += `<div style="display:flex; gap:3px; margin-left: 30px; margin-top: 3px;">`;
         tiers.forEach(t => {
           const fKey = `${key}_${t.color}`;
           const tierState = window.tracedItemKeys.get(fKey);
           const tierBg = tierState === 0 ? 'rgba(102,0,0,0.7)' : tierState === 2 ? t.color : 'transparent';
           const tierFg = tierState === 0 ? '#ff6666' : tierState === 2 ? '#fff' : t.color;
           const tierLabel = tierState === 0 ? 'X' : tierState === 2 ? '✓' : t.name;
           html += `<button onmousedown="window.toggleItemTracer('${key}', '${t.color}')" style="background:${tierBg}; color:${tierFg}; border:1px solid ${t.color}; border-radius:3px; font-size:9px; font-weight:bold; padding:1px 3px; cursor:pointer;">${tierLabel}</button>`;
         });
         html += `</div>`;
       }
       html += `</div>`;
     }
   } else if (window.radarMode === 'marks') {
     html += `<div style="margin-bottom: 8px; width: 100%;">
 			<button onclick="window.clearAllMarks()" style="width: 100%; background: rgba(255, 0, 0, 0.2); color: #ff4444; border: 1px solid #ff0000; border-radius: 4px; font-weight: bold; cursor: pointer; font-size: 10px; padding: 4px 0;">CLEAR ALL MARKS</button>
 		</div>`;
     if (window.savedMarks.length === 0) {
       html += '<div style="color:#ffcc00; font-size:11px; text-align:center; padding: 8px;">No marks yet... (Press U in-game)</div>';
     } else {
       window.savedMarks.forEach(m => {
         const dist = typeof camera !== 'undefined' ? Math.round(camera.position.distanceTo(m.pos)) : 0;
         const btnEye = m.active ? "ON" : "OFF";
         const eyeColor = m.active ? "#ff0044" : "#555";
         const opacity = m.active ? "1" : "0.5";
         const btnLock = m.isLocked ? "LK" : "UL";
         const lockColor = m.isLocked ? "#ffaa00" : "#555";
         const deleteCursor = m.isLocked ? "not-allowed" : "pointer";
         const deleteOpacity = m.isLocked ? "0.3" : "1";
         html += `<div class="radar-row" style="display: flex; align-items: center; width: 100%; opacity: ${opacity};">
 					<button onmousedown="window.toggleMark(${m.id})" style="margin-right: 3px; background: ${eyeColor}; color: white; border: 1px solid #ff0044; border-radius: 4px; width: 24px; height: 20px; cursor: pointer; font-size: 9px; font-weight: bold; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">${btnEye}</button>
 					<button onmousedown="window.toggleLock(${m.id})" style="margin-right: 3px; background: ${lockColor}; color: white; border: 1px solid #ffaa00; border-radius: 4px; width: 24px; height: 20px; cursor: pointer; font-size: 9px; font-weight: bold; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">${btnLock}</button>
 					<button onmousedown="window.renameMark(${m.id})" style="margin-right: 3px; background: #3498db; color: white; border: 1px solid #2980b9; border-radius: 4px; width: 24px; height: 20px; cursor: pointer; font-size: 9px; font-weight: bold; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">RN</button>
 					<button onmousedown="window.deleteMark(${m.id})" style="margin-right: 6px; background: #222; color: #ff4444; border: 1px solid #ff0000; border-radius: 4px; width: 24px; height: 20px; cursor: ${deleteCursor}; font-size: 9px; font-weight: bold; flex-shrink: 0; display: flex; align-items: center; justify-content: center; opacity: ${deleteOpacity};">DEL</button>
 					<span style="flex-grow:1; overflow:hidden; text-overflow:ellipsis; font-weight:bold; color:#ff0044; font-size:11px;">${m.name}</span>
 					<span class="dist-text">${dist}m</span>
 				</div>`;
       });
     }
   }
   content.innerHTML = html;
   if (window.playerMap) window.playerMap.clear();
 }, 250);

 updateGUI();
 // Wait for load
 window.addEventListener('load', () => {
   console.log('Loaded');
   if (qeqehaxConfig.autoClaimAds) {
     setTimeout(() => {
       claimAds();
     }, 500);
   }
 });
