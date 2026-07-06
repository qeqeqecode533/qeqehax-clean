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
     src: null,
     dHash: null
   },
   {
     src: null,
     dHash: null
   },
   {
     src: null,
     dHash: null
   },
   {
     src: null,
     dHash: null
   },
   {
     src: null,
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
 const embedCanvas = document.createElement("canvas");
 embedCanvas.width = 32;
 embedCanvas.height = 32;
 const embedCtx = embedCanvas.getContext("2d");

 function embed32(img) {
   embedCtx.clearRect(0, 0, 32, 32);
   embedCtx.drawImage(img, 0, 0, 32, 32);

   const pixels = embedCtx.getImageData(0, 0, 32, 32).data;

   // Store raw grayscale first
   const embedding = new Float32Array(32 * 32);

   // -------- Create embedding --------
   let mean = 0;

   for (let i = 0, j = 0; i < pixels.length; i += 4, j++) {
     const alpha = pixels[i + 3] / 255;

     const gray = alpha * (
       pixels[i] * 0.299 +
       pixels[i + 1] * 0.587 +
       pixels[i + 2] * 0.114
     );

     embedding[j] = gray;
     mean += gray;
   }

   mean /= embedding.length;

   // -------- Compute standard deviation --------
   let variance = 0;

   for (let i = 0; i < embedding.length; i++) {
     const d = embedding[i] - mean;
     variance += d * d;
   }

   const std = Math.sqrt(variance / embedding.length);

   // Avoid divide-by-zero
   if (std > 1e-6) {
     for (let i = 0; i < embedding.length; i++) {
       embedding[i] = (embedding[i] - mean) / std;
     }
   } else {
     // Completely uniform image
     embedding.fill(0);
   }

   return embedding;
 }

 function distance(a, b) {
   let sum = 0;

   for (let i = 0; i < a.length; i++) {
     const d = a[i] - b[i];
     sum += d * d;
   }

   return Math.sqrt(sum);
 }

 function sum(array) {
   let total = 0;
   for (let element of array) {
     total += element;
   }
   return total;
 }

 const gunTable = {
   "Shovel": [
     Float32Array.from([-0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 0.5923396944999695, 1.9563322067260742, 2.599651575088501, 3.2080111503601074, 1.9736002683639526, -0.18558502197265625, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 2.0119221210479736, 3.504415273666382, 3.559227228164673, 3.605125665664673, 3.3883800506591797, 2.367657423019409, -0.08432141691446304, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 2.6888179779052734, 3.559227228164673, 3.504415273666382, 3.504415273666382, 3.4810361862182617, 3.3794660568237305, 2.838087558746338, 0.2081301361322403, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.2639910578727722, 3.3110756874084473, 3.559227228164673, 3.4721224308013916, 3.504415273666382, 3.4810361862182617, 3.4028451442718506, 3.3794660568237305, 2.0419363975524902, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 1.749132513999939, 3.3794660568237305, 3.4721224308013916, 3.4810361862182617, 3.4262242317199707, 3.3246541023254395, 2.3738741874694824, -0.18681155145168304, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.24070361256599426, 2.3060970306396484, 3.4028451442718506, 3.4028451442718506, 3.3246541023254395, 2.9861958026885986, 0.4690602719783783, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.10907487571239471, 2.7894654273986816, 3.4253642559051514, 2.339510679244995, 0.5132078528404236, 2.920170783996582, 1.4320532083511353, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 0.07313552498817444, 1.9095549583435059, -0.18681155145168304, -0.26408275961875916, 1.183301329612732, 6.853865623474121, 1.5117205381393433, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 1.2605823278427124, 6.8744025230407715, 1.5117205381393433, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 1.2605823278427124, 6.853865623474121, 1.5117205381393433, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 1.2605823278427124, 6.853865623474121, 1.5117205381393433, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 1.2623300552368164, 6.846035480499268, 1.5117205381393433, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 1.2605823278427124, 6.8744025230407715, 1.5117205381393433, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 1.2605823278427124, 6.853865623474121, 1.5117205381393433, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 1.2605823278427124, 6.853865623474121, 1.5117205381393433, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 1.2605823278427124, 6.853865623474121, 1.5117205381393433, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 1.2605823278427124, 6.853865623474121, 1.4846739768981934, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 1.2605823278427124, 6.184446811676025, 0.9428173899650574, 0.5432149171829224, 0.7819927334785461, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 0.8601298332214355, -0.01420485507696867, -0.26408275961875916, 0.18229058384895325, 1.105381965637207, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 0.514936089515686, -0.26408275961875916, -0.26408275961875916, 0.43609556555747986, 0.8086338043212891, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 0.8013761043548584, 0.177250474691391, 0.43609556555747986, 0.8086338043212891, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, 1.074298620223999, 0.7981386780738831, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916, -0.26408275961875916]),
     Float32Array.from([-0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, 0.47871971130371094, 2.0868358612060547, 3.068291664123535, 3.1834733486175537, 2.276358127593994, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, 2.1992063522338867, 3.21049165725708, 3.2605960369110107, 3.2605960369110107, 3.1176445484161377, 2.653184175491333, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, 3.1509506702423096, 3.2605960369110107, 3.21049165725708, 3.2605960369110107, 3.189120292663574, 3.1176445484161377, 3.1176445484161377, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, 3.1969823837280273, 3.2605960369110107, 3.2605960369110107, 3.21049165725708, 3.2605960369110107, 3.1176445484161377, 3.1176445484161377, 2.510749578475952, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, 1.8505076169967651, 3.1176445484161377, 3.189120292663574, 3.2605960369110107, 3.21049165725708, 3.1176445484161377, 2.6627750396728516, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, 2.517256736755371, 3.1176445484161377, 3.1176445484161377, 3.1176445484161377, 2.8317413330078125, -0.1637217402458191, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, 3.0286943912506104, 3.1176445484161377, 2.7232916355133057, -0.1637217402458191, 2.592397928237915, 0.15466910600662231, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, 2.531275749206543, -0.23435667157173157, -0.23435667157173157, -0.007149343844503164, 7.307384490966797, 0.15466910600662231, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.007149343844503164, 7.307384490966797, 0.15466910600662231, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.007149343844503164, 7.307384490966797, 0.15466910600662231, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.007149343844503164, 7.307384490966797, 0.15466910600662231, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.007149343844503164, 7.307384490966797, 0.15466910600662231, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.007149343844503164, 7.307384490966797, 0.15466910600662231, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.007149343844503164, 7.307384490966797, 0.15466910600662231, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.007149343844503164, 7.307384490966797, 0.15466910600662231, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.007149343844503164, 7.307384490966797, 0.15466910600662231, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.007149343844503164, 7.286096572875977, 0.15466910600662231, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.007149343844503164, 7.064584255218506, 1.0330712795257568, 1.0342912673950195, 1.1887845993041992, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, 1.0342912673950195, -0.23435667157173157, -0.23435667157173157, -0.1637217402458191, 1.4789034128189087, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, 1.0342912673950195, -0.23435667157173157, -0.23435667157173157, 0.09734941273927689, 0.7559690475463867, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, 1.1477997303009033, -0.1637217402458191, 0.13996383547782898, 0.7644320130348206, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, 1.4706268310546875, 0.7795538306236267, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157, -0.23435667157173157]),
     Float32Array.from([-0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 0.5923120975494385, 1.956424355506897, 2.5998003482818604, 3.2082130908966064, 1.9736939668655396, -0.18568100035190582, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.9850178956985474, 3.504643440246582, 3.559460401535034, 3.559460401535034, 3.403064250946045, 2.384932279586792, -0.08440850675106049, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 2.688974618911743, 3.559460401535034, 3.504643440246582, 3.504643440246582, 3.48126220703125, 3.403064250946045, 2.838257074356079, 0.20806874334812164, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 3.311286687850952, 3.559460401535034, 3.504643440246582, 3.504643440246582, 3.48126220703125, 3.403064250946045, 3.403064250946045, 2.0275490283966064, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.7492064237594604, 3.403064250946045, 3.48126220703125, 3.48126220703125, 3.426445484161377, 3.32486629486084, 2.367605686187744, -0.18690763413906097, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.24080443382263184, 2.3062198162078857, 3.403064250946045, 3.403064250946045, 3.32486629486084, 2.9863784313201904, 0.5214739441871643, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.1087096780538559, 2.789630651473999, 3.403064250946045, 2.3396365642547607, 0.5153407454490662, 2.9274094104766846, 1.4320993423461914, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 0.07306226342916489, 1.9096430540084839, -0.18690763413906097, -0.2641856372356415, 1.1833255290985107, 6.854388236999512, 1.5117735862731934, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.2606134414672852, 6.854388236999512, 1.5117735862731934, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.2606134414672852, 6.854388236999512, 1.5117735862731934, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.2606134414672852, 6.854388236999512, 1.5117735862731934, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.2606134414672852, 6.854388236999512, 1.5117735862731934, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.2606134414672852, 6.854388236999512, 1.5117735862731934, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.2606134414672852, 6.854388236999512, 1.5117735862731934, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.2606134414672852, 6.854388236999512, 1.5117735862731934, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.2606134414672852, 6.854388236999512, 1.5117735862731934, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.2606134414672852, 6.854388236999512, 1.4847246408462524, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.2606134414672852, 6.172769546508789, 0.9465261697769165, 0.543182909488678, 0.7819817662239075, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 0.860125720500946, -0.009245532564818859, -0.2641856372356415, 0.18222691118717194, 1.1053993701934814, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 0.5149016380310059, -0.2641856372356415, -0.2641856372356415, 0.43605417013168335, 0.8086251616477966, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 0.8051074147224426, 0.17718636989593506, 0.43605417013168335, 0.8086251616477966, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, 1.101854681968689, 0.798129141330719, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415, -0.2641856372356415]),
   ],
   "Combat Assault Rifle": [
     Float32Array.from([-0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.04255259782075882, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 0.3127448558807373, 1.2725398540496826, 2.0917506217956543, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 1.6131457090377808, 1.4367084503173828, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 0.37481069564819336, 1.6201083660125732, -0.2807447910308838, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 0.02243264578282833, 2.100432872772217, 1.9713767766952515, 0.8607977032661438, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 0.308004230260849, 1.4281560182571411, 1.3793399333953857, 1.1328538656234741, 0.16510553658008575, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34062260389328003, 1.3251179456710815, 2.7458651065826416, 3.9729223251342773, 0.9620925784111023, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 0.5353842973709106, 4.568964958190918, 3.846714735031128, 4.107120513916016, 2.010500431060791, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 1.0459938049316406, 4.382404327392578, 3.956078052520752, 3.643670082092285, 1.873803973197937, -0.28071925044059753, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 0.5353842973709106, 3.97800874710083, 4.207854747772217, 2.521007776260376, 1.5758424997329712, -0.16106316447257996, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 0.27498894929885864, 4.382404327392578, 3.1822099685668945, 2.149658679962158, 2.3857855796813965, 0.1347448229789734, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 0.10769303143024445, 1.594636082649231, 2.6507253646850586, 2.7769505977630615, 3.1278138160705566, 0.5593686103820801, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.2807447910308838, 1.7403970956802368, 2.898771047592163, 3.0211129188537598, 3.3805294036865234, 1.0273213386535645, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 0.37481069564819336, 1.9003589153289795, 2.3917953968048096, 2.7435262203216553, 2.705904722213745, 3.5015451908111572, 1.6828769445419312, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 0.2624155879020691, 0.6144306063652039, 1.0862047672271729, 1.8626155853271484, 2.283616781234741, 2.3007571697235107, 2.0241751670837402, 2.1667640209198, 2.039813756942749, 2.50770902633667, 3.367907762527466, 2.300490140914917, -0.24554948508739471, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 1.407122015953064, 2.3186147212982178, 2.3007571697235107, 2.181309938430786, 2.3536722660064697, 1.8707761764526367, 0.6054472327232361, 0.6798849701881409, 1.2224187850952148, 2.066279649734497, 2.783198118209839, 3.323931932449341, 1.5542229413986206, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 1.767279863357544, 2.1846137046813965, 1.9230049848556519, 1.4421863555908203, 0.43219226598739624, -0.34070271253585815, -0.34070271253585815, -0.16745056211948395, 0.1347448229789734, 2.363745927810669, 3.0635483264923096, 2.71589732170105, 1.341397762298584, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.28149473667144775, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 0.3481181561946869, 4.279257774353027, 2.741689682006836, 2.774035930633545, 3.3093924522399902, -0.030519815161824226, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 1.5863399505615234, 4.595102787017822, 1.2226505279541016, 1.7787811756134033, 4.577245712280273, 3.0468058586120605, -0.2628173828125, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 2.9778497219085693, 3.6471056938171387, -0.34059590101242065, -0.2205732762813568, 3.6660099029541016, 4.5421881675720215, 3.374410390853882, 0.364294171333313, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 1.3385274410247803, 0.8437942266464233, -0.34070271253585815, -0.34070271253585815, 0.5347554087638855, 4.595102787017822, 4.619112014770508, 4.060277462005615, 0.3389284312725067, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 2.557276964187622, 4.661635398864746, 4.672027111053467, 3.9019083976745605, 0.1666049212217331, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.14318165183067322, 4.098798751831055, 4.654826641082764, 4.619112014770508, 3.7721381187438965, 0.027979683130979538, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 1.2966570854187012, 4.595102787017822, 4.485614776611328, 2.304818630218506, -0.10368157178163528, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, 2.9772145748138428, 1.7318474054336548, -0.28149473667144775, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.22219213843345642, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815, -0.34070271253585815]),
     Float32Array.from([-0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 1.0014456510543823, 0.4458196759223938, 2.796656847000122, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 2.152735948562622, 1.1202346086502075, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.10579529404640198, 2.2626466751098633, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 3.0127992630004883, 2.5062766075134277, 0.5574560165405273, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.10251187533140182, 1.949189305305481, 0.6024231314659119, 1.2069169282913208, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 1.6613425016403198, 2.0803472995758057, 4.2885661125183105, 0.1439427137374878, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.03628983348608017, 4.34438419342041, 3.564716339111328, 4.23429536819458, 1.8173799514770508, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 0.1999797821044922, 4.2885661125183105, 4.216058731079102, 4.075735092163086, 2.0001919269561768, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.14310722053050995, 4.232748031616211, 4.2885661125183105, 1.6219414472579956, 1.952034831047058, -0.16434966027736664, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 4.271876811981201, 3.0540599822998047, 2.3114640712738037, 3.2393553256988525, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 2.053820848464966, 2.4824767112731934, 2.244523286819458, 3.224839448928833, -0.12696856260299683, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 2.067392349243164, 2.801346778869629, 2.919112205505371, 3.3364756107330322, 0.6499372720718384, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.048663750290870667, 2.1378917694091797, 2.3169920444488525, 2.7391655445098877, 2.4213454723358154, 3.2806572914123535, 1.67885422706604, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 0.29402396082878113, 0.11682073771953583, 1.0504781007766724, 2.1542093753814697, 2.032618999481201, 2.249528169631958, 2.0262553691864014, 2.170593500137329, 1.9768545627593994, 2.244518518447876, 3.2806572914123535, 2.6329948902130127, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 1.7896959781646729, 2.200073480606079, 2.200073480606079, 2.0262553691864014, 2.200073480606079, 2.08207368850708, 0.23371057212352753, 0.7262239456176758, 1.2804656028747559, 1.826827049255371, 2.3400509357452393, 3.266519784927368, 1.4354431629180908, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 2.095848798751831, 2.249528169631958, 2.1378917694091797, 1.6692228317260742, 0.0047465963289141655, -0.32447120547294617, -0.32447120547294617, -0.10119850188493729, 0.06275371462106705, 2.0833351612091064, 2.9066200256347656, 2.4776015281677246, 1.6529133319854736, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 4.274648666381836, 2.067392349243164, 2.4402220249176025, 3.997746706008911, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 1.023917555809021, 4.327694892883301, 0.252020001411438, 1.308560848236084, 4.327694892883301, 3.451012372970581, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 3.852836847305298, 4.127475261688232, -0.32447120547294617, -0.32447120547294617, 4.2885661125183105, 4.327694892883301, 3.9527692794799805, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 1.0715874433517456, 0.36211252212524414, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 4.34438419342041, 4.327694892883301, 4.271876811981201, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 2.5170891284942627, 4.34438419342041, 4.327694892883301, 4.271876811981201, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 4.271876811981201, 4.34438419342041, 4.327694892883301, 4.216058731079102, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 0.2560168504714966, 4.34438419342041, 4.276813983917236, 2.2990243434906006, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, 3.6590304374694824, 1.6397844552993774, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617, -0.32447120547294617]),
     Float32Array.from([-0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.04272104427218437, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 0.3124273121356964, 1.2718195915222168, 2.090686321258545, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 1.612282395362854, 1.445999026298523, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 0.3744671046733856, 1.6192421913146973, -0.2808132767677307, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 0.019786927849054337, 2.10408878326416, 1.9935877323150635, 0.8602501153945923, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 0.3135978579521179, 1.4488084316253662, 1.3785747289657593, 1.1321921348571777, 0.16484993696212769, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 1.3135955333709717, 2.7445266246795654, 3.9710686206817627, 0.9615024924278259, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 0.5349732637405396, 4.5736403465271, 3.844914197921753, 4.105210781097412, 2.0094704627990723, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 1.0453685522079468, 4.380378723144531, 3.9542315006256104, 3.6419546604156494, 1.8728313446044922, -0.2817497253417969, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 0.5349732637405396, 3.9761528968811035, 4.188052177429199, 2.519763469696045, 1.5749949216842651, -0.16118186712265015, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 0.2746872305870056, 4.380378723144531, 3.1806881427764893, 2.1485702991485596, 2.3845980167388916, 0.13450197875499725, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 0.10746153444051743, 1.593780517578125, 2.6494266986846924, 2.781843900680542, 3.1426947116851807, 0.5589475631713867, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.2808132767677307, 1.744444489479065, 2.8973681926727295, 3.0196588039398193, 3.3789243698120117, 1.026703953742981, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 0.3744671046733856, 1.930295467376709, 2.3838531970977783, 2.7421886920928955, 2.7109076976776123, 3.499889373779297, 1.6819844245910645, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 0.25483572483062744, 0.6139864921569824, 1.0855625867843628, 1.861647605895996, 2.2824721336364746, 2.299605369567871, 2.075202703475952, 2.165668249130249, 2.038771390914917, 2.506470203399658, 3.3663079738616943, 2.2993385791778564, -0.24563273787498474, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 1.4019415378570557, 2.299605369567871, 2.299605369567871, 2.180208206176758, 2.3524982929229736, 1.8698047399520874, 0.6074088215827942, 0.6813883185386658, 1.22171950340271, 2.0652260780334473, 2.781843900680542, 3.3223507404327393, 1.53538179397583, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 1.7663519382476807, 2.1835105419158936, 1.9220117330551147, 1.4659937620162964, 0.43182459473609924, -0.3407460153102875, -0.3407460153102875, -0.1677801012992859, 0.13450197875499725, 2.362567663192749, 3.0620763301849365, 2.714571237564087, 1.375279426574707, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.2817497253417969, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 0.34269827604293823, 4.277275562286377, 2.7403526306152344, 2.7726852893829346, 3.322587251663208, -0.030693309381604195, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 1.5854878425598145, 4.592988014221191, 1.2219511270523071, 1.7778483629226685, 4.575138568878174, 3.0453407764434814, -0.2628933787345886, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 2.9647936820983887, 3.6453888416290283, -0.3407460153102875, -0.22088050842285156, 3.664285182952881, 4.575138568878174, 3.3728079795837402, 0.36395499110221863, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 1.3377792835235596, 0.8432537913322449, -0.3407460153102875, -0.3407460153102875, 0.5343446731567383, 4.592988014221191, 4.6348371505737305, 4.058387279510498, 0.33859989047050476, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 2.5560176372528076, 4.652686595916748, 4.6348371505737305, 3.9000844955444336, 0.16634869575500488, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.1433078646659851, 4.090726852416992, 4.652686595916748, 4.6348371505737305, 3.770368814468384, 0.027781639248132706, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 1.295926570892334, 4.592988014221191, 4.483545780181885, 2.3036649227142334, -0.10382436215877533, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, 2.9804227352142334, 1.7309343814849854, -0.2817497253417969, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.222285196185112, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875, -0.3407460153102875]),
   ],
   "Tactical Assault Rifle": [
     Float32Array.from([-0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 0.8575405478477478, -0.2474086731672287, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 1.1680374145507812, 2.56195068359375, -0.08986587822437286, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 0.2292119860649109, 2.326097249984741, -0.009712524712085724, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.24495185911655426, 1.9637181758880615, 0.4583093225955963, -0.014011946506798267, 0.3750849664211273, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 1.7094385623931885, 1.3823907375335693, 0.3016878366470337, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 0.8360434770584106, 2.263448715209961, 0.8587689399719238, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.08925166726112366, 3.06866717338562, 3.1889724731445312, 1.694278597831726, -0.324658066034317, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 0.06552717834711075, 2.820222854614258, 3.2114694118499756, 2.393045425415039, -0.16817662119865417, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.1694050282239914, 2.44891095161438, 3.122102975845337, 2.991892099380493, 0.2233770787715912, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.2474086731672287, 2.018763542175293, 3.139300584793091, 1.9755771160125732, 0.6186160445213318, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 0.5264857411384583, 3.6054799556732178, 3.548973321914673, 1.2414166927337646, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 1.3105144500732422, 3.45131516456604, 3.4371883869171143, 3.528090476989746, 1.6406480073928833, 0.14715708792209625, -0.16817662119865417, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.24738870561122894, 3.1836657524108887, 4.972692966461182, 3.69515323638916, 3.7049806118011475, 4.103904724121094, 3.5446739196777344, 0.9911825656890869, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.2474086731672287, 2.9389889240264893, 3.9746153354644775, 4.134307861328125, 3.3512003421783447, 3.574155569076538, 4.400564193725586, 3.857916831970215, 3.7713143825531006, 0.6192302107810974, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 0.5301709771156311, 3.6736562252044678, 4.277416706085205, 3.982292652130127, 1.8473743200302124, 0.5375413298606873, 0.8480204343795776, 5.015072822570801, 4.812386512756348, 4.067052364349365, 2.0128543376922607, 0.4583093225955963, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 2.627056360244751, 4.268524169921875, 4.060603618621826, 1.870366096496582, -0.3247981071472168, -0.3247062861919403, 1.724793553352356, 3.8606808185577393, 1.6446402072906494, 0.9355441927909851, 2.1750035285949707, 3.9288570880889893, 1.1631059646606445, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 0.9281737804412842, 3.5271904468536377, 1.0110909938812256, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 1.6983829736709595, 4.060603618621826, -0.324155330657959, -0.3247981071472168, 0.6909659504890442, 2.9384567737579346, 3.59780216217041, 1.8725091218948364, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.324658066034317, -0.014011946506798267, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 2.5508997440338135, 3.7713143825531006, -0.3247981071472168, -0.3247981071472168, -0.011555139906704426, 3.8735787868499756, 2.681572437286377, 3.6675143241882324, 2.600050926208496, -0.1694050282239914, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.24648736417293549, 2.263141632080078, 3.1365368366241455, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 1.246023178100586, 4.125094413757324, 3.0681257247924805, 3.4371883869171143, 3.3059921264648438, 0.1416882425546646, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.010019620880484581, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 3.50045108795166, 3.946361780166626, 2.7928905487060547, 3.946361780166626, 3.20072078704834, -0.013397754170000553, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 1.3114356994628906, 4.096227169036865, 3.9693944454193115, 2.018996238708496, 1.4103221893310547, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 3.190492868423462, 3.8588383197784424, 1.8852696418762207, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, 1.4081724882125854, 2.353736400604248, -0.24618026614189148, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.1700192242860794, -0.014011946506798267, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168, -0.3247981071472168]),
     Float32Array.from([-0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 0.9310839176177979, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 0.7148908972740173, 3.026603937149048, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.23469099402427673, 3.677482843399048, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 2.8710713386535645, -0.08720824122428894, -0.3071386516094208, 0.42222532629966736, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 2.0681099891662598, 1.5144027471542358, 0.27646756172180176, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 0.6289311647415161, 2.67356538772583, 0.34144049882888794, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 3.4023542404174805, 2.709214210510254, 1.7073090076446533, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 3.431678295135498, 2.6350417137145996, 2.898383140563965, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 2.834272623062134, 2.7477381229400635, 3.578298568725586, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 2.3285765647888184, 3.226410150527954, 2.142282485961914, 0.05826205760240555, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 0.05854957923293114, 3.9163875579833984, 3.724918842315674, 0.553321123123169, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 0.3460403382778168, 3.0907142162323, 3.517350673675537, 3.504988431930542, 1.2841225862503052, -0.3071386516094208, -0.1622433215379715, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 2.934319496154785, 4.897881031036377, 3.0133793354034424, 3.471639633178711, 3.9281749725341797, 3.15482497215271, 0.12927226722240448, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 3.5644991397857666, 3.9448494911193848, 4.095494270324707, 3.692432403564453, 4.603203296661377, 4.560654640197754, 3.250559091567993, 3.4750893115997314, 0.2011449784040451, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.16051837801933289, 4.094632148742676, 4.01815938949585, 3.431678295135498, 1.5914502143859863, 0.8571988344192505, 0.8658235669136047, 4.824571132659912, 4.585378646850586, 3.4302408695220947, 2.004286766052246, -0.019935401156544685, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 3.151662588119507, 4.091469764709473, 3.65160870552063, 1.8835407495498657, -0.3071386516094208, -0.3071386516094208, 1.8706037998199463, 3.9879729747772217, 0.8543239235877991, -0.09209557622671127, 2.128770351409912, 3.9448494911193848, 0.5622333884239197, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 0.499272882938385, 3.798229217529297, 0.1988450586795807, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 1.3048219680786133, 4.01815938949585, -0.3071386516094208, -0.3071386516094208, -0.1622433215379715, 2.9627809524536133, 3.392867088317871, 1.7895313501358032, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 3.0435659885406494, 3.9448494911193848, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 4.6325273513793945, 2.0272862911224365, 3.032353639602661, 3.0907142162323, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 2.7546377182006836, 3.798229217529297, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 0.1327221840620041, 4.284663677215576, 2.443572759628296, 3.257746696472168, 3.855152130126953, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 4.180591583251953, 3.3704428672790527, 2.2222049236297607, 4.01815938949585, 3.3227193355560303, -0.23612843453884125, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 0.3460403382778168, 3.2488343715667725, 4.001197338104248, 0.42251282930374146, 1.4454048871994019, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 4.01815938949585, 3.761430263519287, 2.3285765647888184, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, 1.216849684715271, 2.8952207565307617, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208, -0.3071386516094208]),
     Float32Array.from([-0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 0.8576271533966064, -0.24739401042461395, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 1.1647480726242065, 2.562148094177246, -0.08984097093343735, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 0.22925765812397003, 2.326279401779175, -0.009682398289442062, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.24493703246116638, 1.963876724243164, 0.4583698809146881, -0.013982100412249565, 0.37514013051986694, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 1.709580659866333, 1.3778899908065796, 0.3017382323741913, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 0.8361286520957947, 2.2636265754699707, 0.8588556051254272, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.08922672271728516, 3.0688977241516113, 3.2117092609405518, 1.706816554069519, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 0.06556220352649689, 2.82043719291687, 3.2117092609405518, 2.3932318687438965, -0.16815680265426636, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.16938529908657074, 2.431929111480713, 3.1223368644714355, 2.992117404937744, 0.22342237830162048, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.24739401042461395, 2.0044167041778564, 3.139535665512085, 1.9454494714736938, 0.6186870336532593, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 0.5265507698059082, 3.605745315551758, 3.5492351055145264, 1.2415282726287842, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 1.310630440711975, 3.451570510864258, 3.4374430179595947, 3.528350830078125, 1.640785574913025, 0.14817774295806885, -0.16815680265426636, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.24647264182567596, 3.1487491130828857, 4.973047256469727, 3.6954243183135986, 3.7052524089813232, 4.1042022705078125, 3.544935464859009, 0.9979813694953918, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.24739401042461395, 2.9451282024383545, 3.974904775619507, 4.134607315063477, 3.3514492511749268, 3.574418783187866, 4.400881290435791, 3.858198642730713, 3.7715904712677, 0.6193012595176697, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 0.5302362442016602, 3.6739261150360107, 4.277725696563721, 3.9825825691223145, 1.8523917198181152, 0.5376070737838745, 0.8481063842773438, 5.015429973602295, 4.812730312347412, 4.067348003387451, 2.0130159854888916, 0.4583698809146881, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 2.627258062362671, 4.277725696563721, 4.060898303985596, 1.866212248802185, -0.32478848099708557, -0.32478848099708557, 1.724936604499817, 3.8609628677368164, 1.6447780132293701, 0.9356358647346497, 2.175175905227661, 3.9291434288024902, 1.1632124185562134, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 0.9282649159431458, 3.5062382221221924, 1.0111875534057617, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 1.6985242366790771, 4.060898303985596, -0.32478848099708557, -0.32478848099708557, 0.6933174133300781, 2.938678741455078, 3.598067045211792, 1.8726617097854614, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.013982100412249565, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 2.5790398120880127, 3.7715904712677, -0.32478848099708557, -0.32478848099708557, -0.011525132693350315, 3.87386155128479, 2.7018883228302, 3.667783737182617, 2.5940887928009033, -0.16938529908657074, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.24647264182567596, 2.263319492340088, 3.1367716789245605, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 1.2461349964141846, 4.125393867492676, 3.0762689113616943, 3.4374430179595947, 3.2869534492492676, 0.1417282223701477, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.009989514015614986, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 3.5007097721099854, 3.9466493129730225, 2.7931032180786133, 3.9466493129730225, 3.2009599208831787, -0.013367868028581142, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 1.311551809310913, 4.096524715423584, 3.9696834087371826, 2.019158363342285, 1.410444736480713, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 3.2086377143859863, 3.8591201305389404, 1.8717403411865234, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, 1.408294916152954, 2.3539204597473145, -0.24616552889347076, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.16999953985214233, -0.013982100412249565, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557, -0.32478848099708557]),
   ],
   "Surge Assault Rifle": [
     Float32Array.from([-0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.06225510314106941, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.16459807753562927, 2.0358030796051025, 0.3928409218788147, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.32365697622299194, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.1920822411775589, 1.3895795345306396, 0.7046061754226685, -0.4268617331981659, -0.4268617331981659, 1.0913554430007935, 2.828589677810669, 2.1880300045013428, -0.29129913449287415, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.9761134386062622, 1.545051097869873, 0.7749801874160767, 3.1973330974578857, 1.4567972421646118, 0.6638431549072266, 2.6843197345733643, 0.08833077549934387, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.9620033502578735, 2.620912790298462, 3.132460117340088, 1.358191728591919, -0.03263420611619949, 0.32006552815437317, 2.780975580215454, 0.6728496551513672, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.08509509265422821, 2.9247281551361084, 3.2893288135528564, 3.0715951919555664, 1.7176672220230103, 0.27081194519996643, -0.045824356377124786, 2.689943313598633, 1.4535939693450928, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.2986832559108734, 1.86175537109375, 3.1921699047088623, 2.994004726409912, 2.1099696159362793, -0.23446908593177795, -0.12776261568069458, 2.310986042022705, 2.23691725730896, -0.29209068417549133, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4195982813835144, 1.4813874959945679, 2.7552685737609863, 2.970292329788208, 2.5346908569335938, 0.5836981534957886, -0.36289742588996887, 1.9307563304901123, 2.8010072708129883, 0.08833077549934387, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 1.6108812093734741, 3.0795438289642334, 3.0163674354553223, 2.685743570327759, 0.19772976636886597, -0.4268617331981659, 1.4188783168792725, 3.2046518325805664, 0.6859861016273499, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.675372302532196, 1.1509389877319336, 3.1197731494903564, 3.049743413925171, 2.883269786834717, 0.3916178345680237, -0.4268617331981659, 1.0321218967437744, 3.290356159210205, 1.3943670988082886, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.3369200825691223, -0.17400282621383667, 1.0873409509658813, 3.052232027053833, 2.9855263233184814, 2.811095714569092, 0.711063802242279, -0.36289742588996887, 2.925252914428711, 2.9163131713867188, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4265521466732025, 0.2249925285577774, -0.4268617331981659, -0.318109929561615, 0.8428719639778137, 2.9646193981170654, 3.09666109085083, 2.9543514251708984, 2.301748514175415, 2.807955265045166, 0.45873913168907166, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.17400282621383667, 0.0861390009522438, -0.4268617331981659, -0.4268617331981659, 1.4759016036987305, 2.1195476055145264, 2.501970052719116, 3.1725082397460938, 2.6434731483459473, 1.899972677230835, -0.04207644611597061, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.32363399863243103, -0.4268617331981659, -0.35477694869041443, 2.2112812995910645, 2.315599203109741, 0.1940910369157791, 0.5193352699279785, 2.752117156982422, 2.1195995807647705, 2.198117733001709, 0.71285480260849, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.15338249504566193, -0.18865889310836792, 0.44965994358062744, 2.3420982360839844, 2.315599203109741, -0.2261207550764084, -0.4268617331981659, 1.3428938388824463, 1.9827113151550293, 2.1367156505584717, 2.3683090209960938, 1.158273458480835, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.18238404393196106, 1.548521637916565, 2.289285182952881, 1.3797427415847778, -0.4268617331981659, -0.4268617331981659, 1.2213410139083862, 1.9052236080169678, 2.4595015048980713, 2.3420982360839844, 2.3793137073516846, 1.6117032766342163, -0.29611220955848694, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.19155678153038025, 0.6027476787567139, -0.30293089151382446, -0.4268617331981659, 0.024240050464868546, 2.4925382137298584, 3.3530256748199463, 2.6034014225006104, 2.2940499782562256, 2.2854654788970947, 2.3242907524108887, 1.7359524965286255, -0.3614962100982666, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.36289742588996887, 1.2197145223617554, 1.9613326787948608, 2.0557398796081543, 2.1796207427978516, 2.5778696537017822, 3.394221305847168, 3.021313428878784, 3.1202361583709717, 3.1476593017578125, 3.092973232269287, 0.6400266885757446, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.013892322778701782, 1.6138888597488403, 2.09814190864563, 2.1881704330444336, 2.2255709171295166, 1.844311237335205, -0.10704018175601959, 1.9267611503601074, 3.3792366981506348, 3.401484489440918, 3.431621551513672, 3.394221305847168, 3.304192543029785, 1.300201654434204, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 1.4087883234024048, 2.1072158813476562, 2.251884698867798, 2.289285182952881, 1.797938585281372, -0.10928895324468613, -0.4268617331981659, -0.3618979752063751, 2.089094400405884, 3.4122321605682373, 3.4579355716705322, 3.431621551513672, 3.3488564491271973, 3.1212785243988037, 1.4219127893447876, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.4460899531841278, 2.23650860786438, 2.1809070110321045, 1.5527461767196655, -0.10928895324468613, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, 0.4718253016471863, 2.4831349849700928, 3.416490316390991, 3.394221305847168, 3.121943235397339, 2.296720027923584, 0.7693332433700562, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.29893311858177185, 1.7411656379699707, 0.8977711796760559, -0.36289742588996887, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.16748245060443878, 1.0970665216445923, 3.31577205657959, 3.2637369632720947, 2.35772705078125, 1.4249755144119263, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.17500226199626923, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.2994328439235687, 2.824312210083008, 2.695840358734131, 1.6355992555618286, -0.36289742588996887, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.03779582679271698, 1.2110670804977417, -0.3193334937095642, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659, -0.4268617331981659]),
     Float32Array.from([-0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.2826542854309082, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 2.743924140930176, 0.1125204786658287, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 1.9665273427963257, 0.1767273098230362, -0.40829986333847046, -0.40829986333847046, 1.3069878816604614, 2.4845314025878906, 2.7459425926208496, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 0.6505876779556274, 1.6004465818405151, 0.006801688577979803, 3.1135878562927246, 1.143770694732666, -0.050274789333343506, 3.233872890472412, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 0.6599064469337463, 2.828734874725342, 2.9532840251922607, 1.056481957435608, 0.34102073311805725, -0.2880147397518158, 3.219589948654175, 0.013684830628335476, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.305997371673584, 3.172429323196411, 3.219589948654175, 2.8235435485839844, 1.9788529872894287, 0.49713000655174255, -0.40829986333847046, 3.1338918209075928, 1.3846478462219238, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 2.036698341369629, 3.2053067684173584, 2.732187271118164, 2.4890024662017822, -0.40829986333847046, -0.30720093846321106, 2.7867796421051025, 2.7242207527160645, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 1.5401549339294434, 2.2007529735565186, 2.505300521850586, 2.9754745960235596, 1.2526293992996216, -0.40829986333847046, 2.2000627517700195, 3.233872890472412, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 1.5043578147888184, 3.063978433609009, 2.6894421577453613, 3.0031981468200684, -0.3488648533821106, -0.40829986333847046, 1.3814449310302734, 3.233872890472412, 0.013684830628335476, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 1.3146659135818481, 0.6578167080879211, 3.131588935852051, 2.8235435485839844, 2.991267681121826, -0.17055988311767578, -0.40829986333847046, 0.6582611203193665, 3.219589948654175, 1.3846478462219238, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 0.6896048188209534, -0.3419817388057709, 0.7740588784217834, 3.039869785308838, 2.8332273960113525, 2.9247944355010986, 0.07923970371484756, -0.40829986333847046, 3.1910240650177, 3.233872890472412, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.23093828558921814, -0.40829986333847046, -0.40829986333847046, 0.36647772789001465, 3.012718915939331, 3.050938606262207, 2.8503639698028564, 2.755028486251831, 2.7811686992645264, -0.22405515611171722, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 2.0750999450683594, 2.053274631500244, 2.2440786361694336, 3.1665124893188477, 2.5456979274749756, 1.835256576538086, -0.3481573164463043, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 0.2227148711681366, -0.40829986333847046, -0.40829986333847046, 2.215719699859619, 2.215719699859619, -0.30705517530441284, -0.10805878788232803, 3.1135878562927246, 1.892261028289795, 2.01798677444458, 0.5875369906425476, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.11395511776208878, -0.40829986333847046, 0.12661506235599518, 2.240558624267578, 2.215719699859619, -0.40829986333847046, -0.40829986333847046, 1.886939287185669, 1.7733259201049805, 1.9643218517303467, 2.240558624267578, 1.2170532941818237, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 0.23068998754024506, 1.827839970588684, 2.1804161071777344, 1.5541516542434692, -0.40829986333847046, -0.40829986333847046, 1.5048489570617676, 1.7182708978652954, 2.9511430263519287, 2.240558624267578, 2.240558624267578, 1.8555575609207153, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 0.5910311341285706, -0.40829986333847046, -0.40829986333847046, 0.18605007231235504, 2.8365981578826904, 3.233872890472412, 2.0515615940093994, 2.1886203289031982, 2.0395255088806152, 2.240558624267578, 1.832489013671875, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 1.368269920349121, 1.9329895973205566, 1.872847080230713, 1.7081867456436157, 2.863773822784424, 3.233872890472412, 3.1737303733825684, 3.1384267807006836, 3.258711814880371, 3.1135878562927246, 0.1313670426607132, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 2.0115609169006348, 1.999988317489624, 2.0954346656799316, 2.215719699859619, 2.035292148590088, -0.40829986333847046, 2.2150535583496094, 3.258711814880371, 3.258711814880371, 3.233872890472412, 3.233872890472412, 3.1384267807006836, 1.1450209617614746, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 1.8661900758743286, 2.035292148590088, 2.1804161071777344, 2.215719699859619, 2.0601308345794678, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 2.023926019668579, 3.258711814880371, 3.258711814880371, 3.258711814880371, 3.233872890472412, 3.09977650642395, 1.494242548942566, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 0.247651144862175, 2.2054293155670166, 2.1804161071777344, 1.9947065114974976, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 0.17869147658348083, 2.137789249420166, 3.258711814880371, 3.233872890472412, 3.0721540451049805, 2.2054293155670166, 0.7077407836914062, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 1.3203896284103394, 0.8985647559165955, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.3488648533821106, 0.7031939029693604, 3.1737303733825684, 3.1596832275390625, 2.0969181060791016, 1.7363842725753784, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.2880147397518158, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 3.004704713821411, 2.689091205596924, 2.01798677444458, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, 1.546663522720337, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046, -0.40829986333847046]),
     Float32Array.from([-0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.062267232686281204, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.1645532250404358, 2.0355305671691895, 0.3928053677082062, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.3236313760280609, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.19203342497348785, 1.3894001245498657, 0.7021617889404297, -0.42677903175354004, -0.42677903175354004, 1.0946651697158813, 2.828202724456787, 2.1622190475463867, -0.2928490936756134, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.9759937524795532, 1.5448492765426636, 0.7748895287513733, 3.1968929767608643, 1.4566081762313843, 0.663768470287323, 2.6839537620544434, 0.08833914250135422, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.9618856906890869, 2.620555877685547, 3.1249947547912598, 1.358016848564148, -0.032608386129140854, 0.3276660740375519, 2.780595302581787, 0.6749097108840942, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.08286301046609879, 2.9243273735046387, 3.2888753414154053, 3.0711731910705566, 1.7174404859542847, 0.27079400420188904, -0.04579663649201393, 2.720078706741333, 1.4534053802490234, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.2986190617084503, 1.8615078926086426, 3.191730499267578, 2.993593692779541, 2.1096863746643066, -0.23441416025161743, -0.1277230679988861, 2.310673952102661, 2.2366156578063965, -0.2928490936756134, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.4195166528224945, 1.4811949729919434, 2.754892349243164, 2.952629804611206, 2.534346342086792, 0.5836350321769714, -0.3628239631652832, 1.9304989576339722, 2.816908359527588, 0.08833914250135422, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 1.6106699705123901, 3.079120635986328, 2.981198310852051, 2.6853771209716797, 0.1918564736843109, -0.42677903175354004, 1.4186947345733643, 3.2042107582092285, 0.6749097108840942, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.6752959489822388, 1.1507940292358398, 3.1193442344665527, 3.0674760341644287, 2.8828749656677246, 0.3890404999256134, -0.42677903175354004, 1.0319942235946655, 3.289902448654175, 1.394187092781067, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.33689260482788086, -0.17395661771297455, 1.0968598127365112, 3.0518126487731934, 2.985116720199585, 2.810711145401001, 0.7109823226928711, -0.3628239631652832, 2.924852132797241, 2.9159135818481445, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.2167689949274063, -0.42677903175354004, -0.31804290413856506, 0.8427714705467224, 2.9642128944396973, 3.0962352752685547, 2.9891417026519775, 2.3014376163482666, 2.8075714111328125, 0.4586940407752991, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.17395661771297455, 0.08614768087863922, -0.42677903175354004, -0.42677903175354004, 1.4757097959518433, 2.119263172149658, 2.5016303062438965, 3.172071695327759, 2.626380681991577, 1.8997197151184082, -0.042049262672662735, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.3236084282398224, -0.42677903175354004, -0.35470467805862427, 2.2109835147857666, 2.31528639793396, 0.19408415257930756, 0.5192814469337463, 2.751741409301758, 2.1193149089813232, 2.163212776184082, 0.7127730846405029, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.15338148176670074, -0.19062741100788116, 0.4496161937713623, 2.3417813777923584, 2.31528639793396, -0.22606702148914337, -0.42677903175354004, 1.3427212238311768, 1.9652658700942993, 2.1364285945892334, 2.3679885864257812, 1.1581275463104248, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.1823788434267044, 1.5483193397521973, 2.2889761924743652, 1.3795647621154785, -0.42677903175354004, -0.42677903175354004, 1.2211859226226807, 1.9049698114395142, 2.459167718887329, 2.304533004760742, 2.3789916038513184, 1.6114917993545532, -0.2993685305118561, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.19150803983211517, 0.6026818752288818, -0.3028660714626312, -0.42677903175354004, 0.028070498257875443, 2.492199659347534, 3.3525631427764893, 2.6030468940734863, 2.2937402725219727, 2.2851569652557373, 2.3168563842773438, 1.7357231378555298, -0.3628239631652832, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.3628239631652832, 1.219559669494629, 1.9610708951950073, 2.0374624729156494, 2.1793274879455566, 2.584012508392334, 3.3937525749206543, 3.0208985805511475, 3.112658977508545, 3.147226333618164, 3.092548131942749, 0.639955461025238, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.013911429792642593, 1.6136771440505981, 2.116908311843872, 2.187875747680664, 2.225270986557007, 1.8440663814544678, -0.10700362175703049, 1.9265042543411255, 3.378770112991333, 3.457458019256592, 3.431147575378418, 3.3937525749206543, 3.303736925125122, 1.3000351190567017, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 1.421976923942566, 2.1069328784942627, 2.2515809535980225, 2.2889761924743652, 1.79770028591156, -0.10925207287073135, -0.42677903175354004, -0.3618246614933014, 2.0888140201568604, 3.4117608070373535, 3.457458019256592, 3.431147575378418, 3.3674423694610596, 3.120849370956421, 1.409179449081421, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.44604671001434326, 2.2362070083618164, 2.1806135177612305, 1.55254328250885, -0.10925207287073135, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, 0.47177836298942566, 2.482797861099243, 3.416018486022949, 3.431147575378418, 3.1145362854003906, 2.296409845352173, 0.7692434191703796, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.298868864774704, 1.7409355640411377, 0.8940457105636597, -0.3628239631652832, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.16743718087673187, 1.0969293117523193, 3.315314769744873, 3.26328706741333, 2.357408046722412, 1.412017822265625, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.17495590448379517, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.2993685305118561, 2.8239259719848633, 2.6954727172851562, 1.6353843212127686, -0.3628239631652832, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.03776926174759865, 1.2109134197235107, -0.31926631927490234, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004, -0.42677903175354004]),
   ],
   "Elite Assault Rifle": [
     Float32Array.from([-0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.8950636982917786, 0.0773935616016388, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.15049098432064056, 0.9931710958480835, 0.36891064047813416, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.835201621055603, 0.7378333210945129, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.5543670058250427, 1.1601938009262085, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.4174601137638092, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.17782685160636902, 1.3527134656906128, -0.05607882887125015, 0.7550159692764282, 0.0388876274228096, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.05644834414124489, 1.7726719379425049, 2.1057770252227783, 2.744668960571289, -0.10722804814577103, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.08600133657455444, 2.340062141418457, 2.921633720397949, 2.756570816040039, 0.22431331872940063, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.8303978443145752, 2.184107542037964, 3.0299482345581055, 2.765667676925659, 0.7322466969490051, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.4573681652545929, 2.5613269805908203, 3.585890054702759, 2.786895275115967, 1.1192231178283691, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.13015888631343842, 1.4965623617172241, 2.8468642234802246, 3.11140775680542, 1.769512414932251, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.06651442497968674, 4.376284599304199, 4.258862018585205, 3.3362343311309814, 2.3071208000183105, -0.1821691393852234, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 2.063657522201538, 5.19223165512085, 4.661920070648193, 4.230688095092773, 4.3666582107543945, 3.2336246967315674, 0.17700394988059998, -0.2909083068370819, -0.1963113695383072, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 1.2212107181549072, 4.851902961730957, 4.464749336242676, 4.180607318878174, 4.461404323577881, 4.094717979431152, 4.460886001586914, 3.4454174041748047, 1.17123281955719, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.1314915418624878, 4.140434265136719, 5.089288234710693, 3.9101364612579346, 0.5255125164985657, 2.1622884273529053, 3.800493001937866, 4.108805179595947, 4.293598651885986, 3.6643879413604736, 0.4161436855792999, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 1.881919264793396, 3.767038345336914, 0.3277929127216339, -0.24360983073711395, 1.7822893857955933, 3.846571922302246, 3.585233449935913, 4.11389684677124, 4.0117506980896, 4.385243892669678, 0.2819725573062897, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.05199470371007919, -0.2909083068370819, -0.2909083068370819, 2.899561643600464, 2.9619340896606445, -0.2490018606185913, 2.3004467487335205, 4.3448920249938965, 4.859090805053711, 4.385243892669678, 0.2819725573062897, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 3.8126380443573, 2.5614540576934814, -0.2909083068370819, -0.2909083068370819, 1.7280293703079224, 4.805528163909912, 4.620177268981934, 3.641129493713379, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.5048748254776001, 0.9846813678741455, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.9200695157051086, 4.18904972076416, 4.714404582977295, 2.986131429672241, 0.08515051752328873, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.22946760058403015, 4.67697811126709, 4.9062042236328125, 2.6831719875335693, -0.20083576440811157, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.3711473047733307, 4.919773101806641, 2.8564975261688232, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, 0.31529372930526733, 3.4026851654052734, -0.09373745322227478, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.06832948327064514, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819, -0.2909083068370819]),
     Float32Array.from([-0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 1.5634835958480835, -0.014749343506991863, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 1.0535606145858765, -0.14863677322864532, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 0.6518984436988831, 0.25564050674438477, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 0.029879793524742126, 1.228590488433838, -0.276945561170578, -0.276945561170578, -0.276945561170578, 0.8260566592216492, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 2.176959753036499, -0.276945561170578, 0.7293021082878113, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 2.657071828842163, 1.4480055570602417, 3.2958128452301025, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.19047658145427704, 2.3884313106536865, 3.0749471187591553, 3.5074477195739746, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 0.8260566592216492, 1.8892927169799805, 2.940337896347046, 2.8495166301727295, -0.022135471925139427, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 0.029879793524742126, 2.2411081790924072, 3.8872694969177246, 2.1915855407714844, 0.4582935869693756, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 1.6689302921295166, 2.289386034011841, 2.196653366088867, 1.768236756324768, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 4.440820693969727, 4.348266124725342, 2.668541193008423, 3.0822343826293945, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 2.4001715183258057, 4.941204071044922, 4.852294445037842, 4.033926010131836, 4.1571550369262695, 3.56461238861084, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 0.437879353761673, 4.799615383148193, 4.042639255523682, 4.401433944702148, 4.7107062339782715, 3.4629929065704346, 4.285451412200928, 3.2870850563049316, 1.9389958381652832, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 3.9404377937316895, 4.755160808563232, 4.537954330444336, 0.01740594208240509, 1.8058189153671265, 1.7641525268554688, 3.264146566390991, 4.303811073303223, 3.9876418113708496, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 1.9350577592849731, 4.184227466583252, -0.276945561170578, -0.276945561170578, 1.637535572052002, 3.683844566345215, 3.7982873916625977, 3.1282496452331543, 2.889392375946045, 4.883457660675049, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 3.6127703189849854, 3.3150668144226074, -0.276945561170578, 2.5209121704101562, 4.626863956451416, 4.83900260925293, 4.883457660675049, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 4.451879024505615, 2.5146782398223877, -0.276945561170578, -0.276945561170578, 1.257337212562561, 4.922844409942627, 4.126481056213379, 4.640156269073486, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 1.0514765977859497, -0.276945561170578, -0.276945561170578, -0.276945561170578, 0.15676045417785645, 3.7778217792510986, 4.755160808563232, 3.3805642127990723, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 4.83900260925293, 4.852294445037842, 3.0573346614837646, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 4.922844409942627, 3.225680351257324, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, 0.07537920027971268, 4.003252029418945, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.09296192228794098, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578, -0.276945561170578]),
     Float32Array.from([-0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.8952605128288269, 0.0825323686003685, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.15049408376216888, 0.9933866858482361, 0.36508384346961975, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.8353869915008545, 0.7380000948905945, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.5544987320899963, 1.160441279411316, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.41756564378738403, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.17788654565811157, 1.3529977798461914, -0.05606387183070183, 0.7551860213279724, 0.038920748978853226, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.056433454155921936, 1.7730365991592407, 2.1062052249908447, 2.7452194690704346, -0.10722286999225616, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.08604346215724945, 2.3405354022979736, 2.922218084335327, 2.7571234703063965, 0.22438189387321472, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.830582320690155, 2.170682191848755, 3.0218358039855957, 2.7789857387542725, 0.7358934283256531, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.457481324672699, 2.561842441558838, 3.586601495742798, 2.7874538898468018, 1.1194628477096558, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.13020946085453033, 1.508090615272522, 2.8474345207214355, 3.1120283603668213, 1.7698763608932495, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.06650146096944809, 4.3771467208862305, 4.245612621307373, 3.3368980884552, 2.3075876235961914, -0.1821782886981964, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 2.064077854156494, 5.1932501792907715, 4.662837028503418, 4.231523036956787, 4.367518901824951, 3.2342686653137207, 0.1770634800195694, -0.29093825817108154, -0.1963232308626175, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 1.2214699983596802, 4.852856636047363, 4.465628623962402, 4.181432723999023, 4.456910610198975, 4.095526695251465, 4.461764335632324, 3.4461019039154053, 1.1714824438095093, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.13154236972332, 4.167177200317383, 5.090287208557129, 3.91090989112854, 0.5256386995315552, 2.1627275943756104, 3.8012454509735107, 4.109616279602051, 4.294445514678955, 3.665114402770996, 0.41624894738197327, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 1.8823047876358032, 3.767784357070923, 0.3278812766075134, -0.24363073706626892, 1.7826558351516724, 3.8728246688842773, 3.585944652557373, 4.087481498718262, 4.012543678283691, 4.373786926269531, 0.2820521593093872, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.05197896435856819, -0.29093825817108154, -0.29093825817108154, 2.9091482162475586, 2.9625260829925537, -0.24902379512786865, 2.300912380218506, 4.345748424530029, 4.860045433044434, 4.3861083984375, 0.2820521593093872, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 3.8133928775787354, 2.561969518661499, -0.29093825817108154, -0.29093825817108154, 1.7224735021591187, 4.806473255157471, 4.621086120605469, 3.6306347846984863, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.5049970746040344, 0.989039421081543, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.9275388717651367, 4.189876556396484, 4.715331554412842, 2.9867281913757324, 0.0851924791932106, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.22948579490184784, 4.677897930145264, 4.907168388366699, 2.683710813522339, -0.20171628892421722, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.371243953704834, 4.893078804016113, 2.857069492340088, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, 0.31537970900535583, 3.4033613204956055, -0.09372969716787338, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.067832350730896, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154, -0.29093825817108154]),
   ],
   "Burst Shotgun": [
     Float32Array.from([-0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.2878550589084625, 2.064802646636963, 0.13936255872249603, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 0.5627062320709229, 2.104464530944824, 1.019777774810791, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 0.9369105100631714, 1.8947045803070068, 2.627338409423828, 1.0870333909988403, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 1.2833749055862427, 2.4421911239624023, 2.3387157917022705, 1.6418415307998657, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 0.7162913084030151, 2.661702871322632, 2.0154378414154053, 2.289735794067383, -0.21590857207775116, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 0.2805708646774292, 2.6125600337982178, 1.8622514009475708, 2.5581231117248535, -0.0010019000619649887, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.004377397242933512, 2.45841121673584, 1.7582905292510986, 1.8898398876190186, 0.2892909049987793, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.2170337438583374, 1.2380869388580322, 3.1089468002319336, 2.909363269805908, 0.8680052757263184, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 0.6746180057525635, 5.476486682891846, 4.597990989685059, 3.2070584297180176, 1.5196598768234253, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 0.02188059315085411, 2.114327907562256, 3.910879135131836, 3.238645315170288, 2.0081310272216797, -0.14265915751457214, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 1.41716468334198, 3.914619207382202, 3.1324548721313477, 2.765167713165283, 0.5053227543830872, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 0.9251672029495239, 3.4682400226593018, 4.503015995025635, 3.9738142490386963, 0.793083906173706, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 1.4047240018844604, 4.309783458709717, 4.631779670715332, 4.436652183532715, 1.422333002090454, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 0.5441254377365112, 3.9181034564971924, 4.745614528656006, 4.631779670715332, 1.618383526802063, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 1.4764658212661743, 3.5330731868743896, 4.2321014404296875, 3.661438465118408, 0.13908123970031738, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 0.21137316524982452, 0.4293740391731262, 3.169663190841675, 5.524021148681641, 2.1123969554901123, 0.7252516150474548, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 0.145550936460495, -0.17426815629005432, 2.8579885959625244, 4.9963154792785645, 4.211811542510986, 1.6383647918701172, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 2.241713047027588, 4.853391170501709, 5.138786792755127, 4.4388508796691895, 2.4411704540252686, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 0.2885662913322449, 5.392544269561768, 4.645575523376465, 4.5369648933410645, 3.267258644104004, -0.07321224361658096, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 2.6073694229125977, 5.595468997955322, 4.845301151275635, 4.380026817321777, 3.4662928581237793, -0.15273389220237732, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.14389795064926147, 4.3004961013793945, 4.349386692047119, 5.038573741912842, 4.04424524307251, 0.7221984267234802, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 1.6094648838043213, 4.844406604766846, 4.275437355041504, 0.9728502631187439, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, 2.6975791454315186, 0.7338422536849976, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084, -0.28791919350624084]),
     Float32Array.from([-0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 3.2893080711364746, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.20654183626174927, 2.2916061878204346, 1.503830909729004, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 1.5208998918533325, 1.7692326307296753, 3.1874775886535645, 0.5497389435768127, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 1.0919698476791382, 2.8203446865081787, 2.4392213821411133, 1.5160224437713623, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 0.07174564152956009, 3.2426323890686035, 1.4314793348312378, 2.8477625846862793, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.20654183626174927, 3.435323715209961, 0.8724060654640198, 3.2016987800598145, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 3.0512242317199707, 0.7597416639328003, 1.7056242227554321, -0.20437407493591309, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 1.509519100189209, 2.6021056175231934, 2.859842538833618, 0.3378394544124603, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 0.30870217084884644, 5.506133556365967, 5.0162882804870605, 2.594022035598755, 1.4393495321273804, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 2.369251012802124, 3.646918773651123, 2.4014320373535156, 2.525622844696045, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 1.0714279413223267, 3.228938102722168, 2.890568256378174, 2.99613094329834, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 0.30603283643722534, 3.051138162612915, 4.534827709197998, 4.2869744300842285, -0.06970135122537613, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 1.168095350265503, 4.258437156677246, 4.534827709197998, 4.534827709197998, 0.7507995963096619, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 4.396632194519043, 4.534827709197998, 4.534827709197998, 1.4152119159698486, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 2.439260482788086, 4.103606224060059, 3.4727935791015625, 3.52693772315979, 0.48253804445266724, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 0.20560544729232788, 0.2760579586029053, 2.6701226234436035, 5.416376113891602, 1.1466821432113647, -0.0003327135927975178, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 2.444197177886963, 5.188422679901123, 4.271146297454834, 1.2453221082687378, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 2.177591562271118, 4.391059875488281, 5.347278118133545, 4.515971660614014, 2.5775973796844482, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 5.4854736328125, 4.254946708679199, 4.534827709197998, 3.810580253601074, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 2.446765899658203, 5.4854736328125, 4.748867511749268, 4.534827709197998, 4.279879093170166, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 4.8941755294799805, 3.982006072998047, 5.2781805992126465, 4.211539268493652, 0.20777320861816406, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 0.4451180398464203, 4.4311203956604, 3.8663442134857178, 0.0647004023194313, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, 3.740427017211914, -0.06970135122537613, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346, -0.27347174286842346]),
     Float32Array.from([-0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 2.0645828247070312, 0.139350026845932, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 0.5626481175422668, 2.104240655899048, 0.9991655349731445, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 0.9368121027946472, 1.9262022972106934, 2.6270580291748047, 1.0869189500808716, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 1.2832392454147339, 2.4419307708740234, 2.3384666442871094, 1.6416672468185425, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 0.7162166833877563, 2.661418914794922, 2.009740114212036, 2.289491653442383, -0.21588286757469177, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 0.28054314851760864, 2.6461267471313477, 1.8620535135269165, 2.5578501224517822, -0.0009993220446631312, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.004374456126242876, 2.4262845516204834, 1.787821888923645, 1.889638900756836, 0.28926223516464233, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.21700792014598846, 1.237956166267395, 3.108614683151245, 2.9475207328796387, 0.8652852177619934, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 0.6662928462028503, 5.475899696350098, 4.617598056793213, 3.2067155838012695, 1.5194987058639526, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 0.021880706772208214, 2.114102840423584, 3.9104604721069336, 3.2382993698120117, 1.993704915046692, -0.14613009989261627, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 1.4170145988464355, 3.9142003059387207, 3.132120132446289, 2.749734878540039, 0.5052708387374878, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 0.9138431549072266, 3.467869281768799, 4.502533912658691, 3.973389148712158, 0.7930009961128235, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 1.4045753479003906, 4.268542289733887, 4.631283760070801, 4.4361772537231445, 1.422182321548462, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 0.5440693497657776, 3.9176840782165527, 4.703005313873291, 4.631283760070801, 1.6182118654251099, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 1.4763094186782837, 3.5326952934265137, 4.2316484451293945, 3.6610467433929443, 0.13906873762607574, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 0.2113528847694397, 0.4293302893638611, 3.1693246364593506, 5.523428916931152, 2.1121721267700195, 0.7145291566848755, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 0.14553774893283844, -0.17424693703651428, 2.8576834201812744, 4.995779991149902, 4.211360931396484, 1.6381908655166626, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 2.241474151611328, 4.852871417999268, 5.138236045837402, 4.438375473022461, 2.4409103393554688, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 0.2885376811027527, 5.391966342926025, 4.645077705383301, 4.5364789962768555, 3.266909599304199, -0.07272092252969742, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 2.607091188430786, 5.594869136810303, 4.84478235244751, 4.3795576095581055, 3.4659223556518555, -0.15271498262882233, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.1438799947500229, 4.30003547668457, 4.3680949211120605, 5.078648567199707, 4.043812274932861, 0.7221231460571289, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 1.609294056892395, 4.843887805938721, 4.274979591369629, 0.9727480411529541, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, 2.697291135787964, 0.7235295176506042, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946, -0.28788572549819946]),
   ],
   "Light Submachine Gun": [
     Float32Array.from([-0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.7877037525177002, -0.3515706956386566, -0.1381753832101822, 0.2913195788860321, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.28097882866859436, 2.0014917850494385, 1.8474537134170532, 2.6054446697235107, 2.622123956680298, 1.4902385473251343, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.2806987166404724, 2.483869791030884, 2.5161921977996826, 2.7165541648864746, 2.723402261734009, 0.2927201986312866, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.28571707010269165, 2.3895039558410645, 2.4931581020355225, 2.3415653705596924, 2.729274034500122, 0.7269163131713867, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.4945933520793915, 3.0856893062591553, 2.038665294647217, 2.5897574424743652, 2.6433844566345215, 3.584442377090454, 1.296413540840149, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.15097621083259583, 3.485980272293091, 1.5315165519714355, -0.06416092067956924, 1.7481493949890137, 2.491565704345703, 3.2329978942871094, 3.7833569049835205, 1.9387434720993042, -0.28097882866859436, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.20870620012283325, 2.9539217948913574, 2.301492214202881, -0.28803354501724243, -0.3515706956386566, -0.28016898036003113, 2.1631247997283936, 3.552572011947632, 3.4113807678222656, 3.7200679779052734, 2.273803472518921, -0.2103869616985321, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.29111623764038086, -0.13587331771850586, -0.3515706956386566, -0.3515706956386566, 0.35854995250701904, 3.112297296524048, 3.3087291717529297, 3.1670982837677, 3.4113807678222656, 3.4100804328918457, 2.8654019832611084, 0.07394144684076309, -0.0658416897058487, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.20982670783996582, 3.068337917327881, 3.5988948345184326, 3.5075600147247314, 2.9292514324188232, 3.085455894470215, 3.4113807678222656, 3.4070584774017334, 2.9309515953063965, 1.906678557395935, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.07394144684076309, 2.9472179412841797, 3.337897777557373, 3.6238515377044678, 3.17861008644104, 1.8321038484573364, 3.2710251808166504, 2.9450016021728516, 3.452343225479126, 3.4976279735565186, 3.5875253677368164, 2.478050470352173, -0.20786581933498383, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.7224342823028564, 3.324249267578125, 3.6404924392700195, 2.9460785388946533, 0.42276531457901, 0.9232513308525085, -0.3515706956386566, 1.7199647426605225, 3.303041696548462, 2.822679281234741, 3.4221532344818115, 3.4976279735565186, 3.5887720584869385, 0.07728251069784164, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 1.4485222101211548, 3.4582715034484863, 3.7119247913360596, 2.344717264175415, -0.20982670783996582, -0.3515706956386566, 0.29663920402526855, 0.4039514660835266, -0.13853029906749725, 4.067427635192871, 3.7713279724121094, 3.320887804031372, 3.2928626537323, 2.552780866622925, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.28097882866859436, 1.9375804662704468, 3.6322481632232666, 1.5676122903823853, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.07870358973741531, 0.9336496591567993, 4.648687362670898, 4.476321220397949, 2.0684421062469482, 2.0014917850494385, 1.4262521266937256, 1.5075918436050415, -0.35091298818588257, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.0044700466096401215, 0.7299074530601501, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 1.5093095302581787, 4.619185447692871, 4.119160175323486, -0.1386745721101761, -0.28097882866859436, -0.3515706956386566, 0.07868172228336334, 1.7034372091293335, -0.20982670783996582, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 2.7976112365722656, 4.619185447692871, 3.1527469158172607, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.2798583209514618, 1.8678715229034424, 0.1520967334508896, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 4.055920600891113, 4.619185447692871, 2.017179012298584, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 1.3569207191467285, 0.6523516178131104, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.28711768984794617, 1.8670310974121094, 3.259716510772705, 0.719913125038147, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.9969582557678223, 1.0863186120986938, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.28097882866859436, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.6659590601921082, 1.4391491413116455, -0.35123568773269653, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.1520967334508896, 1.9385104179382324, 0.7768012285232544, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, 0.007271336857229471, 1.9854328632354736, -0.2798583209514618, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.280298113822937, 2.082728385925293, -0.13853029906749725, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.27920058369636536, -0.06332055479288101, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566, -0.3515706956386566]),
     Float32Array.from([-0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 0.8333472609519958, -0.33551812171936035, -0.33551812171936035, -0.1368110179901123, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 2.207933187484741, 1.644280195236206, 3.34371018409729, 2.995713949203491, 2.3606648445129395, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 2.4484469890594482, 2.2902023792266846, 2.9466559886932373, 3.1577532291412354, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.1422657072544098, 2.510279655456543, 2.4456024169921875, 2.416016101837158, 2.8907437324523926, 0.32528048753738403, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 3.233659267425537, 2.3375470638275146, 2.486571788787842, 2.2063746452331543, 3.56483793258667, 0.853236734867096, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 3.6656792163848877, 1.296017050743103, -0.33551812171936035, 2.1352035999298096, 2.539891004562378, 3.108738660812378, 3.56483793258667, 2.0926051139831543, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 3.3933517932891846, 2.438830852508545, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 2.435581922531128, 3.641481399536133, 3.1011879444122314, 3.4986021518707275, 2.5711476802825928, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.14018772542476654, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 3.020324230194092, 3.1674234867095947, 3.1009464263916016, 3.034952163696289, 3.228612184524536, 3.3684866428375244, -0.07265328615903854, 0.09582436829805374, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 3.2318334579467773, 3.014190435409546, 3.1356818675994873, 2.846393346786499, 2.663011312484741, 3.1674234867095947, 3.2998950481414795, 3.3015477657318115, 2.937849283218384, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 3.1674234867095947, 3.2998950481414795, 3.6945292949676514, 3.8431787490844727, 1.5505366325378418, 2.6876988410949707, 2.473914861679077, 3.2856383323669434, 3.233659267425537, 3.4986021518707275, 2.6938204765319824, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 0.12163812667131424, 3.233659267425537, 3.4986021518707275, 3.1011879444122314, -0.33551812171936035, 0.39047715067863464, -0.33551812171936035, 1.3788177967071533, 3.809976100921631, 2.2736494541168213, 3.351614475250244, 3.233659267425537, 3.506152868270874, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 1.5777846574783325, 3.233659267425537, 3.4986021518707275, 2.5281519889831543, -0.33551812171936035, -0.33551812171936035, -0.07369227707386017, -0.07369227707386017, -0.33551812171936035, 4.27362585067749, 3.0176804065704346, 2.98630952835083, 3.2713818550109863, 3.170039176940918, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 2.1767637729644775, 3.4986021518707275, 1.3588879108428955, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 0.6463288068771362, 4.27362585067749, 4.27362585067749, 1.6468775272369385, 1.9718221426010132, 0.8333472609519958, 1.9678605794906616, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 0.19436752796173096, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 0.5871062874794006, 4.27362585067749, 4.074918746948242, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 2.7231175899505615, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 3.375225067138672, 4.27362585067749, 3.478797674179077, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 2.7231175899505615, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 4.406097412109375, 4.27362585067749, 1.9451849460601807, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 1.5777846574783325, -0.07369227707386017, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.13966824114322662, 2.466641902923584, 2.9580702781677246, 0.22528015077114105, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 0.384762704372406, 0.6463288068771362, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.07812618464231491, 1.8188307285308838, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 2.7296340465545654, 0.8395812511444092, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 2.8870937824249268, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, 2.9045770168304443, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035, -0.33551812171936035]),
     Float32Array.from([-0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.7880246043205261, -0.35160839557647705, -0.13584312796592712, 0.2914842367172241, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.2809942960739136, 2.002194881439209, 1.8481080532073975, 2.606337547302246, 2.6230220794677734, 1.4907805919647217, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.28071409463882446, 2.484724521636963, 2.517057180404663, 2.7356631755828857, 2.739999771118164, 0.29288527369499207, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.2858799695968628, 2.390328884124756, 2.494015693664551, 2.3423752784729004, 2.730205774307251, 0.7272180318832397, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.5030462741851807, 3.08673357963562, 2.039379835128784, 2.5906455516815186, 2.644289255142212, 3.5856435298919678, 1.2968944311141968, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.15109668672084808, 3.4871504306793213, 1.560856580734253, -0.06410815566778183, 1.7331886291503906, 2.4924228191375732, 3.2131423950195312, 3.784620523452759, 1.9394265413284302, -0.2809942960739136, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.20869892835617065, 2.9549245834350586, 2.3022894859313965, -0.2880512475967407, -0.35160839557647705, -0.2809942960739136, 2.1638786792755127, 3.553762912750244, 3.412527322769165, 3.7131659984588623, 2.2745919227600098, -0.2103802114725113, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.29316550493240356, -0.13584312796592712, -0.35160839557647705, -0.35160839557647705, 0.35873574018478394, 3.0760114192962646, 3.3098433017730713, 3.16816782951355, 3.412527322769165, 3.411226749420166, 2.8663766384124756, 0.07403767108917236, -0.06578945368528366, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.20981979370117188, 3.0693764686584473, 3.579070806503296, 3.5087368488311768, 2.9496004581451416, 3.0864999294281006, 3.412527322769165, 3.4082038402557373, 2.9319469928741455, 1.9073516130447388, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.07403767108917236, 2.948218584060669, 3.2977352142333984, 3.6327638626098633, 3.1796834468841553, 1.832753300666809, 3.272127628326416, 2.9460012912750244, 3.453502655029297, 3.4988017082214355, 3.609506130218506, 2.478903293609619, -0.20785827934741974, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.7227346301078796, 3.3253684043884277, 3.6417112350463867, 2.9470787048339844, 0.43103110790252686, 0.9261704087257385, -0.35160839557647705, 1.7205790281295776, 3.30415415763855, 2.8236405849456787, 3.4233033657073975, 3.4988017082214355, 3.5899744033813477, 0.07964194566011429, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 1.449051022529602, 3.4384028911590576, 3.7131659984588623, 2.3455283641815186, -0.20981979370117188, -0.35160839557647705, 0.2956874668598175, 0.4041515588760376, -0.13724419474601746, 4.068780899047852, 3.772588014602661, 3.3220057487487793, 3.2939720153808594, 2.553657293319702, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.2809942960739136, 1.938263177871704, 3.6334643363952637, 1.5790705680847168, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.07880131900310516, 0.9340164661407471, 4.650223255157471, 4.477802753448486, 2.0691661834716797, 2.002194881439209, 1.4267739057540894, 1.5081392526626587, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.004544407594949007, 0.7120864391326904, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 1.5098575353622437, 4.6207122802734375, 4.1205291748046875, -0.1386452615261078, -0.2809942960739136, -0.35160839557647705, 0.07964194566011429, 1.7040462493896484, -0.20981979370117188, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 2.7985646724700928, 4.6207122802734375, 3.171490430831909, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.27987346053123474, 1.868532419204712, 0.1522175669670105, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 4.057270050048828, 4.6207122802734375, 2.0178868770599365, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 1.3574206829071045, 0.6546424031257629, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.28728100657463074, 1.8676916360855103, 3.2099196910858154, 0.7202126383781433, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.997344970703125, 1.0867334604263306, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.2809942960739136, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.656043529510498, 1.4361610412597656, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.1522175669670105, 1.9391934871673584, 0.7793547511100769, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, 0.007346579805016518, 1.9909861087799072, -0.27987346053123474, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.28015366196632385, 2.0834569931030273, -0.13724419474601746, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.27987346053123474, -0.0632675290107727, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705, -0.35160839557647705]),
   ],
   "Compact Submachine Gun": [
     Float32Array.from([-0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.36746057868003845, 0.3854302167892456, 0.33558592200279236, -0.14337527751922607, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.3086998462677002, 1.9813765287399292, 0.5837152004241943, -0.01627882570028305, 1.569809079170227, 1.7070640325546265, 2.455775260925293, 0.406230628490448, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, 0.15046337246894836, 1.9049910306930542, 1.4637199640274048, 1.8418238162994385, 1.0926005840301514, 1.6131258010864258, 1.6189780235290527, 0.8169007897377014, -0.38417720794677734, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, 0.9754487872123718, 1.9093130826950073, 1.539690375328064, 1.6321018934249878, 2.00602388381958, 1.25563645362854, 1.703214406967163, 1.0316216945648193, -0.29371654987335205, -0.296634316444397, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, 1.0356736183166504, 2.656083822250366, 2.2981719970703125, 2.112966537475586, 1.5015913248062134, 1.7295507192611694, 2.381657600402832, 0.7937734127044678, 0.8649016618728638, 2.048799991607666, 0.3923405110836029, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42483869194984436, 0.5663520097732544, -0.13564375042915344, 2.5010135173797607, 2.5069239139556885, 2.3208391666412354, 1.806423544883728, 1.4990565776824951, 2.736882448196411, 1.6026071310043335, 1.3908032178878784, -0.18372754752635956, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.425394743680954, 2.8539342880249023, 1.9149645566940308, 1.0697500705718994, 1.8129868507385254, 2.110231876373291, 1.1755338907241821, 2.03324556350708, 1.892896294593811, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, 0.38422736525535583, 2.8634252548217773, -0.010976985096931458, -0.42552998661994934, -0.30893027782440186, 1.860497236251831, 1.9802772998809814, 1.8115966320037842, 2.0178465843200684, 1.6164919137954712, -0.36746057868003845, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, 0.20554913580417633, 3.09846830368042, 2.0210797786712646, 1.4854536056518555, 1.2256159782409668, 2.442819356918335, 2.11142635345459, 2.2796719074249268, 2.2597756385803223, 2.377103090286255, 1.9973273277282715, -0.13034376502037048, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, 1.9224255084991455, 3.0397074222564697, 1.6646158695220947, 2.48222279548645, 3.0429749488830566, 2.9434151649475098, 1.7865490913391113, 2.9814229011535645, 2.6399216651916504, 2.0733633041381836, 2.454085350036621, 0.14508965611457825, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.3590497374534607, 0.8053320646286011, -0.42552998661994934, 1.0305718183517456, 3.132960557937622, 1.698443055152893, -0.42552998661994934, 0.39626848697662354, 2.7590534687042236, 2.852156162261963, 2.078200340270996, 2.684894561767578, 0.5068345069885254, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.07411782443523407, 3.111697196960449, 1.758037805557251, -0.42552998661994934, -0.42552998661994934, 0.08425500243902206, 2.6942663192749023, 2.8176069259643555, 2.8817732334136963, 1.7024551630020142, 0.3371994197368622, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, 1.8753533363342285, 2.9566783905029297, 0.3862493932247162, -0.42552998661994934, -0.18910448253154755, 2.7875936031341553, 2.6009390354156494, 2.2796719074249268, 2.622901201248169, 2.9849534034729004, 1.0717209577560425, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.12601621448993683, 2.5247581005096436, 2.907585859298706, 1.7464622259140015, 2.5595037937164307, 3.132960557937622, 2.8903608322143555, 2.539623737335205, 2.9383792877197266, 2.8915648460388184, 3.09846830368042, 1.580237627029419, -0.36746057868003845, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.06879570335149765, 2.3493576049804688, 3.1227362155914307, 3.132960557937622, 3.132960557937622, 3.026118278503418, 2.263895273208618, 2.9301514625549316, 3.09846830368042, 3.157228946685791, 3.09846830368042, 2.051121950149536, -0.25039997696876526, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, 0.02991078980267048, 1.2158349752426147, 2.3534650802612305, 2.3523435592651367, 2.8942532539367676, 3.1262619495391846, 2.9809467792510986, 3.09846830368042, 3.1463582515716553, 3.116037607192993, 2.4495673179626465, -0.033627308905124664, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, 1.8858625888824463, 2.9533512592315674, 2.9520535469055176, 3.132960557937622, 3.01543927192688, 3.0397074222564697, 2.664808750152588, 3.084648609161377, 2.473773956298828, 0.06617286056280136, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.24225184321403503, 2.0227086544036865, 3.0397074222564697, 3.1396594047546387, 3.132960557937622, 3.01543927192688, 2.9809467792510986, 2.934816837310791, 1.386618971824646, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.3672301471233368, 1.6133116483688354, 3.074199914932251, 3.1051669120788574, 3.132960557937622, 2.9110302925109863, 1.5501673221588135, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, 1.1336616277694702, 3.0019452571868896, 2.5530457496643066, 2.217919111251831, -0.33126214146614075, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, 0.6894260048866272, 2.4432802200317383, -0.015537070110440254, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.1284523755311966, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934, -0.42552998661994934]),
     Float32Array.from([-0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 0.35117989778518677, -0.30008789896965027, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 2.5824007987976074, 0.6537389159202576, -0.19017575681209564, 1.9431836605072021, 1.4280697107315063, 2.5662312507629395, 0.3519916534423828, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.29305219650268555, 2.014491319656372, 1.630776286125183, 1.7579600811004639, 0.8671448230743408, 1.2913986444473267, 1.5168852806091309, 1.052963376045227, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 0.8805369734764099, 1.9641941785812378, 1.4473841190338135, 1.9080535173416138, 2.148111581802368, 1.23771333694458, 1.7349460124969482, 1.3003710508346558, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 0.8845551609992981, 2.7527809143066406, 2.323194980621338, 2.5307841300964355, 1.7074633836746216, 1.5857186317443848, 2.6262261867523193, 0.013292455114424229, 0.9459235072135925, 3.165573835372925, 0.09360950440168381, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 0.7372984290122986, -0.4113163650035858, 2.769508123397827, 2.6223602294921875, 2.594874620437622, 1.7323386669158936, 0.9095906615257263, 2.912316083908081, 1.4872218370437622, 1.6706939935684204, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 3.2003273963928223, 1.7454787492752075, 1.141343355178833, 1.7277331352233887, 1.9084702730178833, 0.3136930763721466, 2.0294899940490723, 2.019918203353882, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 2.9996588230133057, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 1.3549439907073975, 1.9251317977905273, 1.6058332920074463, 2.038816213607788, 1.8396931886672974, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 3.038875102996826, 2.0756661891937256, 1.68799889087677, 1.2539644241333008, 2.300534248352051, 1.7521165609359741, 1.885793924331665, 2.3961434364318848, 2.455270767211914, 2.173200845718384, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 2.1796467304229736, 2.9765541553497314, 1.5478419065475464, 2.8087241649627686, 2.9765541553497314, 2.9206109046936035, 1.474737286567688, 2.9765541553497314, 2.9765541553497314, 1.8073135614395142, 2.761362075805664, -0.24589969217777252, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 0.9518604874610901, -0.4113163650035858, 0.6901810169219971, 2.9765541553497314, 1.594003677368164, -0.4113163650035858, -0.04515667259693146, 2.963268518447876, 2.9765541553497314, 1.1156840324401855, 2.8805148601531982, -0.09534858167171478, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 2.9996588230133057, 1.9135538339614868, -0.4113163650035858, -0.4113163650035858, -0.30074605345726013, 2.6995513439178467, 2.881394863128662, 3.128439426422119, 1.6039589643478394, -0.24546091258525848, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 2.288431167602539, 2.9437155723571777, -0.18670815229415894, -0.4113163650035858, -0.4113163650035858, 2.9437155723571777, 2.463287591934204, 1.8110347986221313, 2.8004326820373535, 2.9437155723571777, 1.0301947593688965, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 2.7633867263793945, 2.9437155723571777, 1.8486974239349365, 2.9729061126708984, 2.9765541553497314, 2.851820707321167, 2.058793306350708, 2.881394863128662, 2.88777232170105, 2.9437155723571777, 1.6999478340148926, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 2.6278188228607178, 2.9996588230133057, 2.9765541553497314, 2.9765541553497314, 2.9206109046936035, 1.6230390071868896, 2.7527809143066406, 2.9996588230133057, 2.9996588230133057, 2.9996588230133057, 2.4958388805389404, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 1.0819969177246094, 2.787585735321045, 2.12052583694458, 2.9437155723571777, 2.9765541553497314, 2.8087241649627686, 2.9996588230133057, 2.9996588230133057, 2.9996588230133057, 2.775885581970215, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 2.5009753704071045, 2.9206109046936035, 2.88777232170105, 2.9765541553497314, 2.8646674156188965, 2.9765541553497314, 2.18949818611145, 2.9765541553497314, 2.5130467414855957, -0.08240263909101486, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 2.3892180919647217, 2.9765541553497314, 2.9996588230133057, 2.9765541553497314, 2.9206109046936035, 2.9206109046936035, 2.787371873855591, 1.5985338687896729, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 1.8528084754943848, 2.9765541553497314, 2.9996588230133057, 2.9765541553497314, 2.8684821128845215, 1.87473726272583, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 1.0341427326202393, 2.9437155723571777, 2.302959442138672, 2.8447885513305664, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, 0.3846449553966522, 2.4771034717559814, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.33941495418548584, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858, -0.4113163650035858]),
     Float32Array.from([-0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.36747169494628906, 0.38498455286026, 0.3351690173149109, -0.14351573586463928, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.308744877576828, 1.98000967502594, 0.58315509557724, -0.01649264059960842, 1.5686798095703125, 1.7058554887771606, 2.454134702682495, 0.40577295422554016, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 0.15015330910682678, 1.9036681652069092, 1.4482600688934326, 1.8405375480651855, 1.0917466878890991, 1.6119714975357056, 1.617820382118225, 0.8162060379981995, -0.38417866826057434, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 0.9746625423431396, 1.9079878330230713, 1.5385785102844238, 1.630936622619629, 2.031139373779297, 1.2546885013580322, 1.7020081281661987, 1.0308030843734741, -0.2907961308956146, -0.2966862916946411, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 1.0348526239395142, 2.636906147003174, 2.326228141784668, 2.1115238666534424, 1.5005013942718506, 1.7502294778823853, 2.3800597190856934, 0.7930920720100403, 0.864179253578186, 2.047394037246704, 0.39189085364341736, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 0.5658019185066223, -0.1357886642217636, 2.505253791809082, 2.505253791809082, 2.3192765712738037, 1.8051576614379883, 1.497968077659607, 2.735079526901245, 1.6014589071273804, 1.3897773027420044, -0.1829783022403717, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 2.8520636558532715, 1.9136359691619873, 1.0689094066619873, 1.81171715259552, 2.108790636062622, 1.17463219165802, 2.031848907470703, 1.8915804624557495, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 0.38378238677978516, 2.8615493774414062, -0.01119386125355959, -0.4255076050758362, -0.3089751899242401, 1.859200119972229, 1.97891104221344, 1.8103277683258057, 2.016458749771118, 1.6153357028961182, -0.36747169494628906, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 0.20520728826522827, 3.096456527709961, 2.0341508388519287, 1.4843729734420776, 1.2246853113174438, 2.4411861896514893, 2.1099843978881836, 2.278132915496826, 2.2582480907440186, 2.3755078315734863, 1.9959512948989868, -0.1304917335510254, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 1.9210926294326782, 3.0377297401428223, 1.6634318828582764, 2.5120654106140137, 3.058485984802246, 2.941492795944214, 1.785294771194458, 2.9794788360595703, 2.6288440227508545, 2.0719432830810547, 2.4524457454681396, 0.14478270709514618, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.3590656816959381, 0.8046440482139587, -0.4255076050758362, 1.0297538042068481, 3.1309292316436768, 1.6972395181655884, -0.4255076050758362, 0.39581653475761414, 2.757237672805786, 2.8659398555755615, 2.076777696609497, 2.6831214427948, 0.5063187479972839, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.07429825514554977, 3.0754756927490234, 1.7567999362945557, -0.4255076050758362, -0.4255076050758362, 0.0839831605553627, 2.692487955093384, 2.8157572746276855, 2.8798866271972656, 1.7012492418289185, 0.3386981189250946, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 1.8740476369857788, 2.9547486305236816, 0.3858032524585724, -0.4255076050758362, -0.18921855092048645, 2.785761594772339, 2.599214553833008, 2.278132915496826, 2.621164083480835, 3.017209529876709, 1.074029564857483, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.1261666864156723, 2.5230777263641357, 2.905684232711792, 1.745231032371521, 2.5578033924102783, 3.1309292316436768, 2.8884692192077637, 2.5379347801208496, 2.936460018157959, 2.922793388366699, 3.096456527709961, 1.5791023969650269, -0.36747169494628906, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.06897920370101929, 2.3477783203125, 3.1551833152770996, 3.1309292316436768, 3.1309292316436768, 3.024148464202881, 2.2623653411865234, 2.928236961364746, 3.096456527709961, 3.1551833152770996, 3.096456527709961, 2.0497148036956787, -0.25047868490219116, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 0.029670314863324165, 1.2149099111557007, 2.35188364982605, 2.360646963119507, 2.892359495162964, 3.089761734008789, 2.9790029525756836, 3.096456527709961, 3.1551833152770996, 3.096456527709961, 2.447930335998535, -0.03472374007105827, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 1.8845508098602295, 2.951423406600952, 2.9501264095306396, 3.1309292316436768, 3.0134754180908203, 3.0377297401428223, 2.6630473136901855, 3.0826449394226074, 2.47212290763855, 0.06591145694255829, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.2423352301120758, 2.021317958831787, 3.0377297401428223, 3.1551833152770996, 3.1309292316436768, 3.0134754180908203, 3.0134754180908203, 2.939279556274414, 1.3777453899383545, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.36724138259887695, 1.6121572256088257, 3.072202205657959, 3.1376240253448486, 3.1309292316436768, 2.875523090362549, 1.5677050352096558, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 1.132784128189087, 2.9999895095825195, 2.551348924636841, 2.2164158821105957, -0.33129414916038513, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, 0.681918740272522, 2.4416468143463135, -0.015751313418149948, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.12860144674777985, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362, -0.4255076050758362]),
   ],
   "Light Sniper Rifle": [
     Float32Array.from([-0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 1.9211400747299194, -0.13987407088279724, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 0.661522626876831, 2.7091848850250244, 0.15827801823616028, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 0.24733741581439972, 2.2451019287109375, 0.25157976150512695, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.23791339993476868, 1.854949951171875, 0.6360915303230286, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 1.4412431716918945, 1.151402235031128, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 0.9423295855522156, 1.560083031654358, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 0.4577968716621399, 1.9769154787063599, -0.1414167433977127, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 4.9531941413879395, 3.1035830974578857, 0.05907279625535011, -0.2386052906513214, -0.2386052906513214, -0.23815251886844635, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 0.056431353092193604, 4.477121353149414, 3.251903772354126, 0.3595913350582123, 0.9138656258583069, 2.702298402786255, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 2.951838970184326, 4.059274673461914, 2.0299079418182373, 3.8922104835510254, 1.1485505104064941, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 2.7250428199768066, 6.490670204162598, 1.8069820404052734, 1.9276963472366333, 1.4606159925460815, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.23856131732463837, 7.633190155029297, 6.499171257019043, 3.084568500518799, 1.5212185382843018, 1.5162842273712158, -0.23847338557243347, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.13987407088279724, 6.050832271575928, 8.288116455078125, 6.701167106628418, 2.79770827293396, 1.5466187000274658, 3.2137906551361084, 0.5160386562347412, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.1414167433977127, 4.719059467315674, 6.419181823730469, 5.687930107116699, 2.7243332862854004, 1.4459960460662842, 3.181067943572998, -0.23825934529304504, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 2.001391649246216, 2.031694173812866, 5.973301887512207, 0.9396129846572876, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 0.6612310409545898, 4.512834548950195, 5.266837120056152, 0.935756266117096, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 0.45817136764526367, 4.187992572784424, -0.041142843663692474, 5.9314727783203125, 3.280684471130371, 0.35571032762527466, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 0.25273677706718445, 1.2604739665985107, -0.2386052906513214, 2.1101176738739014, 4.109957218170166, 5.901507377624512, 1.2366145849227905, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 0.5480283498764038, 0.9334468841552734, 5.9021830558776855, 6.199723720550537, 2.0129663944244385, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, 1.241919755935669, 5.543709754943848, 4.402120590209961, 0.9496402740478516, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.040782246738672256, 3.1427228450775146, 1.561747670173645, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214, -0.2386052906513214]),
     Float32Array.from([-0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 2.5244877338409424, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.03644225373864174, 3.077648639678955, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 2.9231932163238525, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 2.419586181640625, -0.13082635402679443, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 1.1389988660812378, 0.5507474541664124, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 0.3682367503643036, 1.4916990995407104, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.1318291574716568, 2.546537399291992, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 6.509588718414307, 2.8229479789733887, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 5.411349296569824, 2.603163957595825, -0.13082635402679443, 0.29168927669525146, 2.956125259399414, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 3.27512788772583, 3.084294557571411, 1.0143828392028809, 3.7243411540985107, 0.12528494000434875, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 1.2284270524978638, 6.775120258331299, 0.9758756756782532, 1.296285629272461, 1.0354371070861816, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 7.2885894775390625, 6.292656898498535, 2.0328948497772217, 0.8569375276565552, 1.6368063688278198, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 6.412872791290283, 7.314075946807861, 5.74567985534668, 2.29585599899292, 0.5460677146911621, 3.994751453399658, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 4.813208103179932, 5.7953267097473145, 5.309885501861572, 2.5002024173736572, 0.12488918006420135, 3.6764605045318604, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 2.176499366760254, 0.03965066745877266, 6.463375091552734, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 0.6272949576377869, 4.388949394226074, 6.921486854553223, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 4.538572788238525, -0.21606487035751343, 6.268299102783203, 4.633551597595215, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 0.7981062531471252, -0.21606487035751343, 2.147883176803589, 3.843904495239258, 5.696532249450684, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 5.937434196472168, 6.370314121246338, 2.386216640472412, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 2.0763497352600098, 6.664416313171387, 3.6239843368530273, 0.28667521476745605, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, 3.2367753982543945, 1.053924798965454, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343, -0.21606487035751343]),
     Float32Array.from([-0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 1.9218342304229736, -0.13977792859077454, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 0.6618512868881226, 2.7101075649261475, 0.15727323293685913, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 0.24754589796066284, 2.245889902114868, 0.2517894506454468, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 1.8556249141693115, 0.6364127993583679, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 1.4417980909347534, 1.151872992515564, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 0.942739725112915, 1.560672402381897, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 0.4558674991130829, 1.944110631942749, -0.14132104814052582, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 4.954768180847168, 3.1046202182769775, 0.05311242863535881, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 0.05658445134758949, 4.478557109832764, 3.2304909229278564, 0.35170668363571167, 0.9142675399780273, 2.703219175338745, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 2.940028429031372, 4.060588836669922, 2.0306336879730225, 3.8934764862060547, 1.1490205526351929, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 2.7259702682495117, 6.464199066162109, 1.8076430559158325, 1.9283924102783203, 1.4558111429214478, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 7.6355414390563965, 6.554410457611084, 3.0856001377105713, 1.5217965841293335, 1.5168609619140625, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.13977792859077454, 6.052724361419678, 8.290657997131348, 6.6763715744018555, 2.789069175720215, 1.5472041368484497, 3.214859962463379, 0.5163251161575317, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.14132104814052582, 4.720565319061279, 6.421180725097656, 5.6897172927856445, 2.7252604961395264, 1.4465522766113281, 3.1821274757385254, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 2.0021090507507324, 2.0324203968048096, 5.9751715660095215, 0.9400222897529602, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 0.6615595817565918, 4.514280319213867, 5.261289596557617, 0.9361644387245178, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 0.45509594678878784, 4.18934440612793, -0.041018057614564896, 5.933330535888672, 3.2679309844970703, 0.355950266122818, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 0.2529468238353729, 1.2428600788116455, -0.23853778839111328, 2.1108667850494385, 4.082607269287109, 5.903356552124023, 1.242531418800354, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 0.5438254475593567, 0.9363611936569214, 5.904032230377197, 6.201659202575684, 2.0136871337890625, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, 1.2258857488632202, 5.545454978942871, 4.414309024810791, 0.9500525593757629, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.04178962856531143, 3.183627128601074, 1.5623375177383423, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328, -0.23853778839111328]),
   ],
   "Heavy Sniper Rifle": [
     Float32Array.from([-0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 1.595657229423523, 0.8390887975692749, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 0.06126711517572403, 2.0437183380126953, 1.2738455533981323, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.14835162460803986, 1.628531813621521, 1.3190956115722656, -0.3051164448261261, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 0.9086541533470154, 1.7053662538528442, -0.20082665979862213, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 0.4284605085849762, 1.9326597452163696, 0.008453684858977795, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 0.11811985820531845, 1.8608925342559814, 0.3323940336704254, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.14855822920799255, 1.750311255455017, 0.5259948372840881, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.2533016800880432, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.16923338174819946, 2.636341094970703, 2.8582401275634766, 0.9296213388442993, -0.3053635060787201, 0.5463846921920776, 1.3707777261734009, -0.1490999162197113, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.1220913827419281, 2.7933688163757324, 3.8311169147491455, 3.0441606044769287, 1.348435401916504, 0.5856227874755859, 1.7972910404205322, 0.9279958605766296, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.22201375663280487, 2.5715322494506836, 4.045571804046631, 3.1215548515319824, 1.6576744318008423, 0.23414546251296997, 0.811905026435852, 0.6501364707946777, -0.20082665979862213, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 1.8635202646255493, 4.098379611968994, 4.1152215003967285, 2.685251235961914, 1.1171799898147583, 0.5332039594650269, 1.5880759954452515, -0.20123983919620514, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 1.384486436843872, 4.46710205078125, 4.610780239105225, 2.39882755279541, 0.7659302949905396, 0.430939644575119, 1.1591789722442627, 0.21525485813617706, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 3.1128804683685303, 4.768825054168701, 4.481808662414551, 2.589298725128174, 1.59415864944458, 0.2808090150356293, 1.9265507459640503, 0.28136512637138367, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 0.217033252120018, 3.9827048778533936, 4.710137844085693, 4.418259143829346, 3.6012156009674072, 0.7356331944465637, 0.12377148121595383, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.2533016800880432, 1.0007046461105347, 3.124593496322632, 3.661257743835449, 4.4937825202941895, 3.4239561557769775, -0.12182177603244781, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 0.1191212609410286, 0.01447362545877695, 3.162184238433838, 4.710137844085693, 3.7483813762664795, 0.217033252120018, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 0.20555832982063293, 3.9771742820739746, 2.359754800796509, 4.453380584716797, 4.206313133239746, 0.9573065042495728, 0.06278806179761887, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 2.2092573642730713, 3.832449197769165, -0.3053635060787201, 4.000096797943115, 4.8155012130737305, 4.455748081207275, 3.010535955429077, 0.43259239196777344, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 1.3370399475097656, 3.4733195304870605, 4.045161724090576, 4.920864105224609, 4.79974889755249, 4.79374361038208, 4.663461685180664, 3.4225614070892334, 0.7495085000991821, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 0.881463348865509, 3.1192467212677, 4.79374361038208, 4.8306732177734375, 4.8306732177734375, 4.06870698928833, 2.273536205291748, -0.09277768433094025, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.20632599294185638, 3.241013765335083, 4.824667453765869, 4.552412509918213, 2.803920030593872, 1.3127671480178833, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.11560411751270294, 3.840884208679199, 2.9990012645721436, 1.7967842817306519, -0.25198113918304443, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, 1.5446970462799072, 1.8535500764846802, -0.20082665979862213, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.2533016800880432, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201, -0.3053635060787201]),
     Float32Array.from([-0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 2.127617597579956, 0.5947740077972412, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 2.3402860164642334, 1.2857450246810913, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 2.0289859771728516, 1.1726430654525757, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 0.681335985660553, 2.0465292930603027, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 0.05274433270096779, 2.431898355484009, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.24397018551826477, 2.3998403549194336, -0.19646471738815308, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 2.0304088592529297, 0.24666012823581696, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 2.7874436378479004, 2.951589345932007, 0.8763023018836975, -0.2930332124233246, 0.30259740352630615, 1.6200834512710571, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 3.3443143367767334, 3.5253212451934814, 2.9889872074127197, 1.3518590927124023, 0.34999698400497437, 1.8531122207641602, 1.1446735858917236, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 2.8983020782470703, 3.7046587467193604, 3.0463688373565674, 1.632940649986267, -0.2930332124233246, 0.7948880791664124, 0.9767701625823975, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 1.3955644369125366, 4.089879512786865, 4.178145885467529, 2.2118802070617676, 1.9264848232269287, 0.2910504639148712, 1.9438966512680054, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 0.22692780196666718, 4.103745937347412, 4.433570861816406, 2.0342469215393066, 0.6872538924217224, -0.14818045496940613, 1.3663299083709717, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 3.803356647491455, 4.483217716217041, 4.433570861816406, 1.595893383026123, 1.5824594497680664, -0.2930332124233246, 1.8034651279449463, 0.29922765493392944, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 4.240642070770264, 4.483217716217041, 3.7369630336761475, 4.01131534576416, 0.9826967120170593, 0.0005661824834533036, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 1.0795634984970093, 3.5444915294647217, 4.0439605712890625, 4.326338768005371, 4.094929218292236, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.06638108938932419, -0.2930332124233246, 3.2929275035858154, 4.462713718414307, 4.418725967407227, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.07166939228773117, 4.222862720489502, 1.9167883396148682, 4.371220111846924, 4.512360572814941, -0.117365762591362, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 2.2672460079193115, 4.17509651184082, -0.2930332124233246, 4.603015899658203, 4.532865047454834, 4.512360572814941, 2.927807331085205, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 0.7074905037879944, 4.039988994598389, 4.493515968322754, 4.696104526519775, 4.518020153045654, 4.518020153045654, 4.518020153045654, 2.8341095447540283, 0.19915466010570526, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 3.1865170001983643, 4.518020153045654, 4.518020153045654, 4.518020153045654, 4.389583110809326, 2.4868156909942627, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 3.735447883605957, 4.518020153045654, 4.518020153045654, 2.3534910678863525, 1.3167015314102173, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 3.742828130722046, 2.3636274337768555, 2.051478862762451, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, 1.6274340152740479, 2.2395503520965576, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246, -0.2930332124233246]),
     Float32Array.from([-0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 1.597785472869873, 0.8403631448745728, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 0.0640135258436203, 2.0463523864746094, 1.2756106853485107, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.14819176495075226, 1.6306971311569214, 1.3209117650985718, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 0.9100069999694824, 1.7076184749603271, -0.20072603225708008, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 0.429271399974823, 1.9101582765579224, 0.008790523745119572, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 0.11323854327201843, 1.8633201122283936, 0.3330964744091034, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.14839860796928406, 1.7526140213012695, 0.5327907204627991, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.2532602846622467, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.16909709572792053, 2.639644145965576, 2.8617935180664062, 0.930997908115387, -0.3053808808326721, 0.5473286509513855, 1.349584698677063, -0.14839860796928406, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.12190189212560654, 2.806929111480713, 3.835768461227417, 3.0479238033294678, 1.3502845764160156, 0.5866110920906067, 1.7996469736099243, 0.9293705821037292, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.22193704545497894, 2.5747621059417725, 4.017988204956055, 3.1254055500030518, 1.6598727703094482, 0.23473703861236572, 0.8131487369537354, 0.651197612285614, -0.20072603225708008, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 1.8659509420394897, 4.10333251953125, 4.096909999847412, 2.674076795578003, 1.1187682151794434, 0.5341330766677856, 1.5901957750320435, -0.2011396884918213, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 1.3863763809204102, 4.4426045417785645, 4.616311550140381, 2.401862382888794, 0.7601958513259888, 0.43175333738327026, 1.1831536293029785, 0.21582511067390442, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 3.120823860168457, 4.768522262573242, 4.456721305847168, 2.5925486087799072, 1.5853391885757446, 0.2814532518386841, 1.8983365297317505, 0.2820099890232086, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 0.21760550141334534, 3.958510637283325, 4.715781211853027, 4.423573017120361, 3.5999014377593994, 0.733654797077179, 0.12423847615718842, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.2532602846622467, 0.986014187335968, 3.1038014888763428, 3.665717601776123, 4.499182224273682, 3.428148031234741, -0.12163197994232178, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 0.11958301067352295, 0.014369281008839607, 3.1660807132720947, 4.715781211853027, 3.752939462661743, 0.21760550141334534, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 0.20444795489311218, 3.9819905757904053, 2.362745523452759, 4.458734035491943, 4.197349548339844, 0.9587143063545227, 0.06318622827529907, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 2.212078094482422, 3.837102174758911, -0.3053808808326721, 4.004939079284668, 4.821263790130615, 4.461104869842529, 3.014261245727539, 0.4334079325199127, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 1.3388763666152954, 3.477566957473755, 4.050054550170898, 4.957704544067383, 4.8054938316345215, 4.8054938316345215, 4.669052600860596, 3.4267518520355225, 0.7506817579269409, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 0.878642201423645, 3.1230945587158203, 4.8054938316345215, 4.8054938316345215, 4.8054938316345215, 4.073626518249512, 2.2764296531677246, -0.09255509823560715, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.2057986855506897, 3.2449991703033447, 4.8054938316345215, 4.557878017425537, 2.8074121475219727, 1.3145761489868164, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.115407295525074, 3.8455467224121094, 2.997267007827759, 1.8218427896499634, -0.2524329721927643, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, 1.5308634042739868, 1.8559694290161133, -0.20072603225708008, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.2532602846622467, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721, -0.3053808808326721]),
   ],
   "Strike Pistol": [
     Float32Array.from([-0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 0.044815052300691605, 0.10978899151086807, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.14956305921077728, 3.7619543075561523, 4.762916564941406, 0.8377788066864014, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 0.40676143765449524, 3.9845151901245117, 5.240817070007324, 4.977566719055176, 1.1589179039001465, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 0.22535280883312225, 2.8943755626678467, 4.427340507507324, 4.5364766120910645, 5.143446445465088, 2.047215223312378, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 1.4779664278030396, 3.162299871444702, 2.8768274784088135, 4.46060037612915, 5.262524604797363, 2.334035873413086, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 0.9508448839187622, 3.0328471660614014, 3.9577479362487793, 5.280787467956543, 4.494900703430176, 1.722241997718811, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 0.40724900364875793, 2.873173236846924, 4.008498668670654, 5.229909420013428, 4.542982578277588, 2.380028247833252, 0.1690143644809723, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.1481003314256668, 1.3380320072174072, 2.4128940105438232, 3.8566882610321045, 5.110570907592773, 3.704751491546631, 3.9559569358825684, 1.1636625528335571, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.21039892733097076, 0.6581069827079773, 0.04107925668358803, 2.5589230060577393, 3.598191738128662, 3.457252025604248, 2.7772698402404785, 3.192460060119629, 2.336700439453125, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 0.4145626425743103, 1.0622886419296265, 0.7919466495513916, 3.8454699516296387, 3.3541555404663086, 2.635289192199707, 3.5278866291046143, 5.023740768432617, 1.2290587425231934, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 0.288036584854126, 2.93125319480896, 4.2778825759887695, 4.802558422088623, 3.3696258068084717, 3.990907669067383, 3.8529818058013916, 0.517301082611084, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 0.10251384228467941, 3.554647207260132, 4.864724636077881, 4.015210151672363, 1.7914936542510986, 1.0100188255310059, 0.5325560569763184, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 2.0542845726013184, 4.3628692626953125, 4.846137046813965, 3.1999316215515137, -0.1485879123210907, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 0.16443602740764618, 3.677882194519043, 4.887984752655029, 4.7641401290893555, 2.029550552368164, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 0.3495970070362091, 3.341275215148926, 4.248842716217041, 3.9531667232513428, 1.2778143882751465, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, 0.22694624960422516, 2.66475510597229, 2.6075382232666016, 0.0743221864104271, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.21129070222377777, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481, -0.2729198634624481]),
     Float32Array.from([-0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, 4.4073052406311035, 5.100000381469727, 0.1568436473608017, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, 0.25053685903549194, 3.820002794265747, 5.1671648025512695, 5.106873512268066, 0.27553489804267883, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, 2.952943801879883, 4.876623630523682, 4.1319098472595215, 5.16029167175293, 1.7132911682128906, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, 1.6912680864334106, 2.974350690841675, 2.8488709926605225, 4.411316394805908, 5.1671648025512695, 2.8968346118927, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, 0.5743908286094666, 3.241342306137085, 4.090325355529785, 5.1671648025512695, 4.160416603088379, 1.8154702186584473, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.20206721127033234, 3.361616611480713, 3.4333693981170654, 5.1671648025512695, 4.597790718078613, 3.0503556728363037, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, 0.7212877869606018, 2.6763129234313965, 3.2709567546844482, 5.145875453948975, 3.41856050491333, 3.7902204990386963, 0.3360626697540283, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, 0.03342372179031372, -0.2616492509841919, 2.3041718006134033, 3.368213653564453, 3.348360538482666, 2.266812562942505, 2.908574104309082, 2.504132032394409, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, 0.21500708162784576, 0.15447929501533508, -0.2616492509841919, 3.7778713703155518, 2.979694128036499, 2.7837698459625244, 3.081737518310547, 5.064767360687256, 0.5575293302536011, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, 3.0491604804992676, 4.247444152832031, 4.7210693359375, 3.061704635620117, 4.296585559844971, 3.840552806854248, -0.023321090266108513, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, 3.4554901123046875, 4.781360626220703, 4.05485200881958, 1.887560248374939, 0.8822314143180847, 0.5753365755081177, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, 2.298819065093994, 4.508120059967041, 4.7210693359375, 3.2706403732299805, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, 3.425752878189087, 4.781360626220703, 4.703042030334473, 2.931710720062256, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.14248517155647278, 3.977447032928467, 4.56346321105957, 4.485451698303223, 1.2550230026245117, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.0807752013206482, 3.1877810955047607, 3.48286509513855, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919, -0.2616492509841919]),
     Float32Array.from([-0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 0.21201850473880768, 0.13669942319393158, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.09031398594379425, 4.004156112670898, 4.746877670288086, 0.8810757398605347, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 0.5203353762626648, 4.1259846687316895, 5.139325141906738, 4.846694469451904, 1.172323226928711, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 0.39274775981903076, 3.1839547157287598, 4.3573899269104, 4.489513874053955, 5.008448123931885, 2.039588689804077, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 1.5082422494888306, 3.2858519554138184, 2.902186632156372, 4.373228073120117, 5.160640239715576, 2.347862482070923, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 0.9404411315917969, 3.1174328327178955, 4.110752582550049, 5.178572654724121, 4.471440315246582, 1.7192708253860474, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 0.4525918960571289, 2.997418165206909, 3.929307222366333, 5.093346118927002, 4.587298393249512, 2.385100841522217, 0.3155112564563751, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.15207311511039734, 1.3071658611297607, 2.3680825233459473, 3.803278923034668, 5.018204689025879, 3.9225993156433105, 3.940382719039917, 1.133905291557312, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.2133534997701645, 0.6395449638366699, 0.03368304297327995, 2.5059633255004883, 3.566194772720337, 3.8280656337738037, 2.7203588485717773, 3.13458514213562, 2.470928192138672, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 0.4004078209400177, 1.0364123582839966, 0.7709625959396362, 3.76922869682312, 3.4310944080352783, 2.8335797786712646, 3.457392454147339, 5.042993068695068, 1.4119795560836792, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 0.27617138624191284, 2.871556043624878, 4.193816661834717, 4.70899772644043, 3.365995168685913, 4.1259846687316895, 4.055657386779785, 0.5153084993362427, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 0.09400589764118195, 3.517111301422119, 4.770038604736328, 3.9358973503112793, 1.7476187944412231, 1.0191960334777832, 0.8916083574295044, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 2.0765247344970703, 4.2772650718688965, 4.7517876625061035, 3.1353724002838135, -0.15255187451839447, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 0.15480753779411316, 3.6378350257873535, 4.792877674102783, 4.671274662017822, 1.9917646646499634, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 0.3989715874195099, 3.414112091064453, 4.235650062561035, 3.9284229278564453, 1.2554606199264526, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, 0.2779456675052643, 2.8176023960113525, 2.7546257972717285, 0.0663243979215622, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.21431100368499756, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164, -0.27463388442993164]),
   ],
   "Magnum Pistol": [
     Float32Array.from([-0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 0.4634655714035034, -0.1662677526473999, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 1.5257487297058105, 4.366292476654053, 1.3790959119796753, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.2873702943325043, 3.87703800201416, 4.682393550872803, 4.3689374923706055, 1.493422508239746, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.21470877528190613, 3.2570877075195312, 4.368666648864746, 4.285177707672119, 4.492428779602051, 2.1817495822906494, -0.2386443316936493, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 0.7741388082504272, 3.4514217376708984, 4.384909152984619, 4.405710220336914, 4.317946434020996, 2.856577157974243, -0.11782672256231308, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 0.48626136779785156, 2.8889360427856445, 4.346725940704346, 4.386441707611084, 4.35066032409668, 3.5323469638824463, 0.2693215310573578, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 0.07761002331972122, 2.62611985206604, 4.104331016540527, 4.46348762512207, 4.2646613121032715, 4.103856086730957, 1.2414664030075073, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.11839661747217178, 2.087284564971924, 3.8863461017608643, 4.504206657409668, 4.284702777862549, 4.611536979675293, 2.378690719604492, -0.26314979791641235, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 1.485761046409607, 3.466809034347534, 4.4585676193237305, 4.304553985595703, 4.222488880157471, 3.3742010593414307, 0.2934470772743225, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 2.1764731407165527, 3.6776700019836426, 4.528047561645508, 4.277198791503906, 4.244714736938477, 4.2739691734313965, 0.9022842049598694, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 0.9206029772758484, 0.19561521708965302, 0.46204084157943726, 3.400606155395508, 3.327944755554199, 3.15596604347229, 3.87142014503479, 3.3805649280548096, 0.5838865041732788, -0.045477595180273056, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 0.9966967701911926, 0.026926463469862938, -0.14366193115711212, 2.139619827270508, 3.723261594772339, 2.877918243408203, 3.0443274974823, 3.5663504600524902, 2.9504847526550293, 0.31814250349998474, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 0.6087886095046997, 1.8186744451522827, 3.6771950721740723, 1.989357829093933, 3.184331178665161, 3.0815603733062744, 2.992846727371216, 3.3860740661621094, 1.2649270296096802, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 1.605913758277893, 1.3338842391967773, 0.6814501881599426, 0.6814501881599426, 2.5621964931488037, 3.1077754497528076, 3.9583427906036377, 2.1110141277313232, -0.23892928659915924, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 2.483574628829956, 0.6814501881599426, 0.6814501881599426, 0.8167701959609985, 3.462249994277954, 2.647110939025879, 2.1375303268432617, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 1.5018131732940674, 1.432286024093628, 0.6572296619415283, 0.6572296619415283, 0.6897135972976685, 0.2438662350177765, -0.3115908205509186, 0.5859928131103516, 0.22135542333126068, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 0.7802878022193909, 2.832956552505493, 0.6814501881599426, 0.6572296619415283, 0.633009135723114, 0.0597270205616951, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.2872753143310547, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 0.5341324806213379, 2.389803647994995, 0.70168137550354, 0.6115497350692749, 0.4989889860153198, -0.2617250680923462, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 0.2697014808654785, 2.189485788345337, 0.7198881506919861, 0.14033542573451996, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, 0.007217800710350275, 1.1416399478912354, -0.23940418660640717, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186, -0.3115908205509186]),
     Float32Array.from([-0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.011519644409418106, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 1.309248924255371, 4.384432315826416, 0.9285110235214233, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 4.586245059967041, 4.573457717895508, 4.478945255279541, 1.1708155870437622, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 3.374629020690918, 4.254524230957031, 3.944948434829712, 4.5161943435668945, 2.3346188068389893, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 0.13136132061481476, 2.8096840381622314, 4.2826924324035645, 4.424461364746094, 4.424461364746094, 3.388157606124878, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 0.1975201815366745, 2.8675038814544678, 4.2877888679504395, 4.530834197998047, 3.947172164916992, 3.8318114280700684, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 2.8244171142578125, 4.033808708190918, 4.502573490142822, 3.5393776893615723, 4.502573490142822, 0.27238908410072327, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 2.3826167583465576, 3.6320371627807617, 4.4316887855529785, 3.1874568462371826, 4.62071418762207, 2.490565061569214, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 1.874842643737793, 3.273630380630493, 4.241273403167725, 3.674938678741455, 4.469493865966797, 4.068741798400879, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 2.328503370285034, 2.815892457962036, 4.478945255279541, 4.253967761993408, 4.5262017250061035, 4.597085952758789, 0.177505761384964, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 0.5329475998878479, -0.2939457893371582, -0.2939457893371582, 3.293830156326294, 3.1652185916900635, 3.244905948638916, 4.195406913757324, 3.4517221450805664, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 1.2182573080062866, -0.2939457893371582, -0.2939457893371582, 1.4948458671569824, 3.69560170173645, 2.7571463584899902, 2.9069764614105225, 2.972301483154297, 2.560337543487549, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 0.3673650622367859, 1.359840989112854, 4.769710540771484, 1.3363981246948242, 4.107380390167236, 3.1159238815307617, 2.53031587600708, 3.0455026626586914, -0.05877599120140076, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 0.22587400674819946, 0.9110910296440125, 0.6984374523162842, 0.6748092770576477, 2.53031587600708, 2.264012575149536, 4.460227966308594, 2.4669368267059326, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 4.100338459014893, 0.6748092770576477, 0.6748092770576477, 0.6748092770576477, 4.030009746551514, 3.084882974624634, 1.592138409614563, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 0.7220656275749207, 0.6748092770576477, 0.6748092770576477, 0.6511811017990112, 0.4857839047908783, -0.2939457893371582, -0.2939457893371582, 0.05880892649292946, -0.22306127846240997, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.034962501376867294, 3.871840000152588, 0.6748092770576477, 0.6511811017990112, 0.6511811017990112, 0.06001350283622742, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, 0.15452620387077332, 2.969151258468628, 0.6275529265403748, 0.6275529265403748, 0.5802965760231018, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.13281093537807465, 2.9800851345062256, 0.5802965760231018, 0.1932578682899475, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.24798668920993805, 1.825732946395874, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582, -0.2939457893371582]),
     Float32Array.from([-0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 0.4636150896549225, -0.1662186086177826, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 1.5260676145553589, 4.367063999176025, 1.3793914318084717, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.2873404622077942, 3.8777318000793457, 4.683215618133545, 4.353194713592529, 1.4811338186264038, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.21466735005378723, 3.2576825618743896, 4.369439125061035, 4.28593635559082, 4.493220806121826, 2.186490535736084, -0.23860673606395721, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 0.7772020101547241, 3.45204758644104, 4.385683536529541, 4.406487941741943, 4.3187103271484375, 2.8694276809692383, -0.11776985973119736, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 0.48641452193260193, 2.889472246170044, 4.347494602203369, 4.393948078155518, 4.3490142822265625, 3.5329856872558594, 0.2694401144981384, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 0.07602512091398239, 2.6266140937805176, 4.105060577392578, 4.466906547546387, 4.265416622161865, 4.104585647583008, 1.2417398691177368, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.11833985149860382, 2.087692975997925, 3.8870413303375244, 4.505000591278076, 4.28546142578125, 4.612347602844238, 2.379145383834839, -0.26311609148979187, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 1.486073613166809, 3.467437267303467, 4.43831205368042, 4.305315971374512, 4.22323751449585, 3.374814748764038, 0.29356950521469116, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 2.1768956184387207, 3.6783320903778076, 4.528844833374023, 4.277956008911133, 4.245467185974121, 4.274726390838623, 0.9025036692619324, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 0.92264324426651, 0.1957220435142517, 0.4621901512145996, 3.40122389793396, 3.3285508155822754, 3.1539454460144043, 3.8650968074798584, 3.3811793327331543, 0.5867318511009216, -0.0450967438519001, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 0.9969313144683838, 0.027006398886442184, -0.1436091959476471, 2.1400365829467773, 3.723930835723877, 2.878452777862549, 3.044888496398926, 3.5669946670532227, 2.951030731201172, 0.31826886534690857, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 0.6089613437652588, 1.819040060043335, 3.677856922149658, 1.989750623703003, 3.1849145889282227, 3.082127332687378, 2.9933993816375732, 3.3866896629333496, 1.2652043104171753, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 1.606245517730713, 1.3341726064682007, 0.6816344261169434, 0.6816344261169434, 2.562680721282959, 3.108346700668335, 3.9590494632720947, 2.115147352218628, -0.23889173567295074, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 2.4739530086517334, 0.6816344261169434, 0.6816344261169434, 0.8027563095092773, 3.4628775119781494, 2.647608518600464, 2.137946605682373, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 1.50212824344635, 1.4325900077819824, 0.6574100852012634, 0.6574100852012634, 0.689899206161499, 0.2439807504415512, -0.3115648627281189, 0.5861619114875793, 0.22146636247634888, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 0.7778669595718384, 2.840073585510254, 0.6816344261169434, 0.6574100852012634, 0.6331856846809387, 0.05094576254487038, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.2872454822063446, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 0.5342932939529419, 2.3902602195739746, 0.7018688917160034, 0.6089613437652588, 0.49914419651031494, -0.2616911232471466, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 0.26982009410858154, 2.189910411834717, 0.7058588266372681, 0.1404334455728531, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, 0.0024970152880996466, 1.1418975591659546, -0.23936671018600464, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189, -0.3115648627281189]),
   ],
 };

 /*
  const gunTable = {
    "Combat Assault Rifle": [7523573881950653281n, 658679024666610441n, 18032025525158144n, 27048071976387328n, 9024877407306496n],
    "Tactical Assault Rifle": [5363006839146370378n, 9829736814746768201n, 18014432936722688n, 9060027453473024n, 27074408750187264n, 27039241590997248n],
    "Surge Assault Rifle": [12254761081905449385n, 5265315266451049217n, 18058396221769984n, 4547597373081856n, 4547666092559104n, 22561995882563840n, 22544472684432128n],
    "Elite Assault Rifle": [6138838692495953290n, 7577737714175398794n, 17626646773760n, 9016012779618560n, 9016047122318080n],
    "Burst Shotgun": [6082737041408478098n, 1329715390734373769n, 18049686028025856n, 27074494682301184n, 27039293231268608n, 9130464917259008n],
    "Light Submachine Gun": [5889733684382894484n, 7570600784694972489n, 52863196200960n, 13519681646952704n, 4547906711912448n, 4512791629857024n, 4547906711912704n],
    "Compact Submachine Gun": [10105015594539254668n, 671345360117502226n, 17626881524224n, 13572526186365696n, 22544421011128576n, 13537341881254144n, 22579605248999680n],
    "Light Sniper Rifle": [1170991554324810601n, 9974656634444663169n, 18014432936722432n, 18067295561777920n, 27039310410744064n],
    "Heavy Sniper Rifle": [5922825721814862701n, 5941462170624803649n, 17643826512128n, 9033708027904768n, 27039310444430080n],
    "Strike Pistol": [9820461884561465698n, 9388116559694285194n, 17609567764480n, 8847801188352n, 8813441187840n],
    "Magnum Pistol": [5925639033755160128n, 5303478137744132429n, 17643759861760n, 13537238869216256n, 4565189626824704n],
    "Shovel": [4718780965916748620n, 7006501547450764169n, 27056782136312320n, 31648377255363328n, 13528425629679872n],
  };
 */
 const gunModes = {
   "Combat Assault Rifle": 1,
   "Tactical Assault Rifle": 2,
   "Surge Assault Rifle": 5,
   "Elite Assault Rifle": 4,
   "Burst Shotgun": 0,
   "Light Submachine Gun": 0,
   "Compact Submachine Gun": 0,
   "Light Sniper Rifle": 3,
   "Heavy Sniper Rifle": 3,
   "Strike Pistol": 0,
   "Magnum Pistol": 0,
   "Shovel": 0,
 };

 function matchGun(hash) {
   let bestName = null;
   let bestDist = Infinity;
   for (const [name, hashes] of Object.entries(gunTable)) {
     for (const refHash of hashes) {
       const dist = hammingDistance(hash, refHash);
       if (dist < bestDist) {
         bestDist = dist;
         bestName = name;
       }
     }
   }
   if (bestDist <= 10) return gunModes[bestName] || 0;
   return 0;
 }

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
         // @Claude TODO: replace this console.log to print the gun name that we currently holds.
         console.log(JSON.stringify(Array.from(embed32(img))));
         const src = img.getAttribute("src");
         if (hotbar[n].src !== src) {
           hotbar[n].src = src;
           hotbar[n].dHash = dHash(img);
         }
         const mode = hotbar[n].dHash !== null ? matchGun(hotbar[n].dHash) : 0;
         if (qeqehaxConfig.gunDelay !== mode) {
           qeqehaxConfig.gunDelay = mode;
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
