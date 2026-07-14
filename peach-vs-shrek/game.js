// ==========================================
// PEACH VS SHREK: THE COPYRIGHT ESCAPE
// ==========================================

// --- CONFIGURATION DU JEU ---
const MAP_SIZE = 2500; // Taille du champ de bataille
const MAX_BURGERS = 20; // Nombre max de burgers sur la map
const MAX_HEARTS = 5; // Nombre max de cœurs de soin
const MAX_TACOS = 10; // Nombre max de tacos sur la map (Level 2+)
const MAX_DINOSAURS = 8; // Nombre max de dinosaures sur la map (Level 2+)

// --- SYSTÈME AUDIO (Web Audio API) ---
class SoundGenerator {
    constructor() {
        this.ctx = null;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    playHit() {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.15);

        gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.15);
    }

    playShovelHit() {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const noise = this.createNoiseBuffer();
        const gain = this.ctx.createGain();
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(80, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.25);
        
        osc.connect(gain);
        
        if (noise) {
            const noiseNode = this.ctx.createBufferSource();
            noiseNode.buffer = noise;
            const noiseGain = this.ctx.createGain();
            noiseGain.gain.setValueAtTime(0.1, this.ctx.currentTime);
            noiseGain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
            noiseNode.connect(noiseGain);
            noiseGain.connect(this.ctx.destination);
            noiseNode.start();
        }

        gain.connect(this.ctx.destination);
        gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.25);
    }

    playCollect() {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, this.ctx.currentTime);
        osc.frequency.setValueAtTime(450, this.ctx.currentTime + 0.08);
        osc.frequency.setValueAtTime(600, this.ctx.currentTime + 0.16);

        gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.25);
    }

    playThrow() {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.15);

        gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.15);
    }

    playEat() {
        if (!this.ctx) return;
        for (let i = 0; i < 3; i++) {
            const time = this.ctx.currentTime + i * 0.08;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(120 - i * 30, time);
            gain.gain.setValueAtTime(0.2, time);
            gain.gain.exponentialRampToValueAtTime(0.01, time + 0.06);

            osc.start(time);
            osc.stop(time + 0.06);
        }
    }

    playCrunch() {
        if (!this.ctx) return;
        // Bruit de croustillements pour les tacos
        for (let i = 0; i < 5; i++) {
            const time = this.ctx.currentTime + i * 0.05;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(250 + Math.random()*200, time);
            gain.gain.setValueAtTime(0.15, time);
            gain.gain.exponentialRampToValueAtTime(0.01, time + 0.04);

            osc.start(time);
            osc.stop(time + 0.04);
        }
    }

    playDinoRoar() {
        if (!this.ctx) return;
        // Cri de dinosaure grrr de George
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(90, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(180, this.ctx.currentTime + 0.1);
        osc.frequency.exponentialRampToValueAtTime(50, this.ctx.currentTime + 0.45);

        gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.45);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.45);
    }

    playSpeedUp() {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.4);

        gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.4);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.4);
    }

    playDamage() {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(110, this.ctx.currentTime + 0.3);

        gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.3);
    }

    playBossDeath() {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(100, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(10, this.ctx.currentTime + 0.8);

        gain.gain.setValueAtTime(0.5, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.8);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.8);

        const noise = this.createNoiseBuffer();
        if (noise) {
            const noiseNode = this.ctx.createBufferSource();
            noiseNode.buffer = noise;
            const noiseGain = this.ctx.createGain();
            noiseGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
            noiseGain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.8);
            noiseNode.connect(noiseGain);
            noiseGain.connect(this.ctx.destination);
            noiseNode.start();
        }
    }

    createNoiseBuffer() {
        if (!this.ctx) return null;
        const bufferSize = this.ctx.sampleRate * 0.8;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        return buffer;
    }
}

const sfx = new SoundGenerator();

// --- VARIABLES DU JEU ---
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let gameState = 'MENU'; // MENU, PLAYING, GAMEOVER, VICTORY
let gameTime = 0;
let lastTime = 0;
let bossesDefeated = 0;
let burgersThrownCount = 0;
let notificationTimer = 0;
let notificationText = '';
let screenShake = 0;
let currentLevel = 1; // Niveau actuel (1, 2, 3)

// Caméra
const camera = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    lerp: 0.1
};

// Clavier / Souris
const keys = {};
const mouse = { x: 0, y: 0, worldX: 0, worldY: 0, isDown: false };

// Éléments du DOM
const uiMenu = document.getElementById('main-menu');
const uiHUD = document.getElementById('hud');
const uiGameOver = document.getElementById('game-over-screen');
const uiVictory = document.getElementById('victory-screen');
const btnStart = document.getElementById('start-btn');
const btnRestart = document.getElementById('restart-btn');
const btnVictoryRestart = document.getElementById('victory-restart-btn');

// Stats HUD
const hudPlayerHealth = document.getElementById('player-health');
const hudPlayerHealthText = document.getElementById('player-health-text');
const hudBossContainer = document.getElementById('boss-hud');
const hudBossName = document.getElementById('boss-name');
const hudBossHealth = document.getElementById('boss-health');
const hudBossHealthText = document.getElementById('boss-health-text');
const hudBurgerCount = document.getElementById('burger-count');
const hudTacoCount = document.getElementById('taco-count');
const hudTacoBoostTimer = document.getElementById('taco-boost-timer');
const hudDinoCount = document.getElementById('dino-count');
const hudWeaponIcon = document.getElementById('weapon-icon');
const hudWeaponName = document.getElementById('weapon-name');
const hudNotification = document.getElementById('game-notification');

// Stats Fin de partie
const statsBosses = document.getElementById('stats-bosses');
const statsBurgers = document.getElementById('stats-burgers');
const statsTime = document.getElementById('stats-time');
const winBurgers = document.getElementById('win-burgers');
const winTime = document.getElementById('win-time');

// --- DÉFINITIONS DU JOUEUR (PEACH) ---
const player = {
    x: MAP_SIZE / 2,
    y: MAP_SIZE / 2,
    radius: 22,
    speed: 5.5,
    vx: 0,
    vy: 0,
    friction: 0.82,
    health: 100,
    maxHealth: 100,
    burgers: 0,
    maxBurgers: 5,
    tacos: 0,
    maxTacos: 3,
    dinosaurs: 0,
    maxDinosaurs: 3,
    speedBoostTimer: 0, // En frames (~60fps)
    weapon: null, // null (poings), 'stick', 'shovel'
    weaponAngle: 0,
    weaponSwingTimer: 0,
    weaponSwingDuration: 12,
    weaponCooldown: 0,
    throwCooldown: 0,
    dinoThrowCooldown: 0,
    isAttacking: false,
    damageFlash: 0,
    animTime: 0,
    angle: 0
};

// --- DÉFINITION DE L'ALLIÉ (GEORGE PIG) ---
const george = {
    x: MAP_SIZE / 2 - 50,
    y: MAP_SIZE / 2 + 50,
    vx: 0,
    vy: 0,
    radius: 17,
    speed: 4.8,
    followDistance: 70,
    bobbing: 0,
    attackCooldown: 0,
    animTime: 0,
    angle: 0,
    isActive: false,
    balloonTimer: 0,
    balloonText: ''
};

// --- LISTES D'ENTITÉS ---
let boss = null;
let burgers = [];
let hearts = [];
let tacos = [];
let dinosaurs = [];
let weapons = [];
let projectiles = [];
let particles = [];
let backgroundElements = [];

// --- DÉCORATIONS DE FOND (Générées une fois) ---
function initBackground() {
    backgroundElements = [];
    for (let i = 0; i < 400; i++) {
        backgroundElements.push({
            x: Math.random() * MAP_SIZE,
            y: Math.random() * MAP_SIZE,
            type: Math.random() > 0.82 ? 'flower' : 'grass',
            color: Math.random() > 0.5 ? '#90ee90' : '#7ccd7c',
            size: 3 + Math.random() * 4
        });
    }
    for (let i = 0; i < 30; i++) {
        backgroundElements.push({
            x: Math.random() * MAP_SIZE,
            y: Math.random() * MAP_SIZE,
            type: 'dirt',
            radius: 40 + Math.random() * 80
        });
    }
}

// --- CLASSE BOSS ---
class Boss {
    constructor(type) {
        this.type = type; // 'shrek', 'lawyer', 'mickey'
        this.x = player.x + (Math.random() > 0.5 ? 650 : -650);
        this.y = player.y + (Math.random() > 0.5 ? 650 : -650);
        this.vx = 0;
        this.vy = 0;
        this.flash = 0;
        this.burgerSlowTimer = 0;
        this.attackTimer = 0;
        this.angle = 0;
        this.bobbing = 0;

        if (type === 'shrek') {
            this.name = 'SHREK';
            this.radius = 35;
            this.maxHealth = 100;
            this.health = 100;
            this.speed = 3.6;
            this.color = '#588f27';
            this.damage = 15;
        } else if (type === 'lawyer') {
            this.name = "L'AVOCAT DU COPYRIGHT";
            this.radius = 30;
            this.maxHealth = 180;
            this.health = 180;
            this.speed = 4.2;
            this.color = '#3b5998';
            this.damage = 20;
        } else if (type === 'mickey') {
            this.name = 'MICKEY LE MONSTRE DU COPYRIGHT';
            this.radius = 55;
            this.maxHealth = 450;
            this.health = 450;
            this.speed = 4.8;
            this.color = '#111111';
            this.damage = 28;
        }
    }

    update() {
        if (this.flash > 0) this.flash--;
        
        let currentSpeed = this.speed;
        if (this.burgerSlowTimer > 0) {
            this.burgerSlowTimer--;
            const slowFactor = this.type === 'lawyer' ? 0.7 : 0.5;
            currentSpeed *= slowFactor;
        }

        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const dist = Math.hypot(dx, dy);
        
        this.angle = Math.atan2(dy, dx);
        this.bobbing += 0.15;

        if (dist > 5) {
            let targetVx = (dx / dist) * currentSpeed;
            let targetVy = (dy / dist) * currentSpeed;
            
            if (this.type === 'lawyer') {
                if (dist < 260) {
                    targetVx = -(dx / dist) * currentSpeed * 0.8;
                    targetVy = -(dy / dist) * currentSpeed * 0.8;
                } else if (dist < 340) {
                    targetVx = -(dy / dist) * currentSpeed;
                    targetVy = (dx / dist) * currentSpeed;
                }
                
                this.attackTimer++;
                if (this.attackTimer > 60) {
                    this.attackTimer = 0;
                    this.shootPaper(dx, dy);
                }
            } else if (this.type === 'mickey') {
                // Mickey est super agressif : il charge toutes les 2.5 secondes
                this.attackTimer++;
                
                if (this.attackTimer > 150) { // 2.5s
                    this.attackTimer = 0;
                    this.mickeyCharge(dx, dy);
                }
            }

            this.vx += (targetVx - this.vx) * 0.1;
            this.vy += (targetVy - this.vy) * 0.1;
        }

        this.x += this.vx;
        this.y += this.vy;

        // Collision avec Peach
        const collisionDist = this.radius + player.radius;
        if (dist < collisionDist) {
            const pushX = (dx / dist) * 15;
            const pushY = (dy / dist) * 15;
            player.vx = pushX;
            player.vy = pushY;
            damagePlayer(this.damage);
        }

        // Collision avec George l'allié (si actif)
        if (george.isActive) {
            const gDist = Math.hypot(george.x - this.x, george.y - this.y);
            if (gDist < this.radius + george.radius) {
                // Repousser George sans lui faire de dégâts (George est invincible pour le fun)
                const gPushX = ((george.x - this.x) / gDist) * 10;
                const gPushY = ((george.y - this.y) / gDist) * 10;
                george.vx = gPushX;
                george.vy = gPushY;
            }
        }
    }

    shootPaper(dx, dy) {
        sfx.playThrow();
        const angle = Math.atan2(dy, dx);
        projectiles.push({
            x: this.x,
            y: this.y,
            vx: Math.cos(angle) * 7.5,
            vy: Math.sin(angle) * 7.5,
            radius: 12,
            type: 'paper',
            damage: 10,
            angle: angle,
            life: 200
        });
        for(let i=0; i<4; i++) {
            createParticle(this.x, this.y, '#ffffff', 2, 3);
        }
    }

    mickeyCharge(dx, dy) {
        sfx.playDinoRoar(); // Rugissement terrifiant
        screenShake = 12;
        showNotification("☠️ MICKEY LANCE UN PROJECTILE LASER DU COPYRIGHT !");
        
        // Tirer des lasers noirs/rouges circulaires
        const angle = Math.atan2(dy, dx);
        for (let i = -1; i <= 1; i++) {
            const spreadAngle = angle + i * 0.25;
            projectiles.push({
                x: this.x,
                y: this.y,
                vx: Math.cos(spreadAngle) * 9.5,
                vy: Math.sin(spreadAngle) * 9.5,
                radius: 16,
                type: 'laser',
                damage: 22,
                life: 180
            });
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);

        // Ombre portée
        ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
        ctx.beginPath();
        ctx.ellipse(0, this.radius - 5, this.radius, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        const bob = Math.sin(this.bobbing) * 3;
        ctx.translate(0, bob);
        ctx.rotate(this.vx * 0.05);

        // Flash de dégâts
        if (this.flash > 0 && Math.floor(this.flash / 2) % 2 === 0) {
            ctx.fillStyle = '#ff6b6b';
        } else {
            ctx.fillStyle = this.color;
        }

        if (this.type === 'shrek') {
            const size = this.radius;
            ctx.beginPath();
            ctx.arc(0, 0, size, 0, Math.PI * 2);
            ctx.fill();

            // Oreilles
            ctx.beginPath();
            ctx.ellipse(-size * 0.9, -size * 0.5, size * 0.3, size * 0.15, -Math.PI / 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(-size * 1.1, -size * 0.6, size * 0.15, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.ellipse(size * 0.9, -size * 0.5, size * 0.3, size * 0.15, Math.PI / 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(size * 1.1, -size * 0.6, size * 0.15, 0, Math.PI * 2);
            ctx.fill();

            // Yeux
            ctx.fillStyle = '#ffd700';
            ctx.beginPath();
            ctx.arc(-size * 0.35, -size * 0.2, size * 0.18, 0, Math.PI * 2);
            ctx.arc(size * 0.35, -size * 0.2, size * 0.18, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = '#000000';
            ctx.beginPath();
            ctx.arc(-size * 0.35, -size * 0.2, size * 0.08, 0, Math.PI * 2);
            ctx.arc(size * 0.35, -size * 0.2, size * 0.08, 0, Math.PI * 2);
            ctx.fill();

            // Nez
            ctx.fillStyle = 'rgba(0,0,0,0.15)';
            ctx.beginPath();
            ctx.ellipse(0, size * 0.05, size * 0.2, size * 0.1, 0, 0, Math.PI * 2);
            ctx.fill();

            // Bouche
            ctx.strokeStyle = '#222';
            ctx.lineWidth = size * 0.08;
            ctx.beginPath();
            ctx.arc(0, size * 0.3, size * 0.4, Math.PI, 0, true);
            ctx.stroke();

            // Gilet
            ctx.fillStyle = '#8b5a2b';
            ctx.beginPath();
            ctx.ellipse(0, size * 0.8, size * 0.7, size * 0.3, 0, 0, Math.PI * 2);
            ctx.fill();

        } else if (this.type === 'lawyer') {
            const size = this.radius;
            ctx.fillStyle = '#1c1e22';
            ctx.beginPath();
            ctx.ellipse(0, size * 0.7, size * 0.9, size * 0.5, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.moveTo(-size * 0.2, size * 0.3);
            ctx.lineTo(size * 0.2, size * 0.3);
            ctx.lineTo(0, size * 0.7);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#cc1111';
            ctx.beginPath();
            ctx.moveTo(-size * 0.06, size * 0.4);
            ctx.lineTo(size * 0.06, size * 0.4);
            ctx.lineTo(0, size * 0.8);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = this.flash > 0 && Math.floor(this.flash / 2) % 2 === 0 ? '#ff6b6b' : '#ffdbac';
            ctx.beginPath();
            ctx.arc(0, -size * 0.1, size * 0.7, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#000000';
            ctx.fillRect(-size * 0.5, -size * 0.25, size * 0.35, size * 0.2);
            ctx.fillRect(size * 0.15, -size * 0.25, size * 0.35, size * 0.2);
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-size * 0.15, -size * 0.15);
            ctx.lineTo(size * 0.15, -size * 0.15);
            ctx.stroke();

            ctx.fillStyle = '#444';
            ctx.beginPath();
            ctx.arc(0, -size * 0.5, size * 0.5, Math.PI, 0);
            ctx.fill();
            
        } else if (this.type === 'mickey') {
            const size = this.radius;
            // Mickey silhouette noire géante
            ctx.fillStyle = this.flash > 0 && Math.floor(this.flash / 2) % 2 === 0 ? '#ff3333' : '#111111';
            
            // Tête principale
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.75, 0, Math.PI * 2);
            ctx.fill();

            // Oreille gauche géante
            ctx.beginPath();
            ctx.arc(-size * 0.7, -size * 0.7, size * 0.45, 0, Math.PI * 2);
            ctx.fill();

            // Oreille droite géante
            ctx.beginPath();
            ctx.arc(size * 0.7, -size * 0.7, size * 0.45, 0, Math.PI * 2);
            ctx.fill();

            // Culotte rouge
            ctx.fillStyle = '#cc1111';
            ctx.beginPath();
            ctx.ellipse(0, size * 0.6, size * 0.7, size * 0.4, 0, 0, Math.PI * 2);
            ctx.fill();

            // Boutons jaunes de la culotte
            ctx.fillStyle = '#ffd700';
            ctx.beginPath();
            ctx.arc(-size * 0.2, size * 0.55, size * 0.1, 0, Math.PI * 2);
            ctx.arc(size * 0.2, size * 0.55, size * 0.1, 0, Math.PI * 2);
            ctx.fill();

            // Yeux rouges brillants maléfiques
            ctx.fillStyle = '#ff0000';
            ctx.beginPath();
            ctx.arc(-size * 0.18, -size * 0.1, size * 0.12, 0, Math.PI * 2);
            ctx.arc(size * 0.18, -size * 0.1, size * 0.12, 0, Math.PI * 2);
            ctx.fill();

            // Sourire grimaçant blanc
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, size * 0.15, size * 0.25, 0, Math.PI);
            ctx.stroke();
        }

        if (this.burgerSlowTimer > 0) {
            ctx.fillStyle = 'rgba(57, 255, 20, 0.35)';
            ctx.beginPath();
            ctx.arc(0, 0, this.radius + 3, 0, Math.PI * 2);
            ctx.strokeStyle = 'var(--accent-green)';
            ctx.lineWidth = 3;
            ctx.stroke();
        }

        ctx.restore();
    }
}

// --- ALLIÉ GEORGE PIG UPDATE ET RENDERING ---
function updateGeorge(dt) {
    if (!george.isActive || gameState !== 'PLAYING') return;

    george.attackCooldown--;

    // Crier "Dinausore! Grrr!" périodiquement
    if (george.balloonTimer > 0) {
        george.balloonTimer--;
    } else if (Math.random() > 0.993) {
        george.balloonText = Math.random() > 0.4 ? "Dine-saw! Grrr!" : "Grrr!";
        george.balloonTimer = 120; // 2s
        sfx.playDinoRoar();
    }

    // Calculer distance par rapport à Peach
    const dx = player.x - george.x;
    const dy = player.y - george.y;
    const dist = Math.hypot(dx, dy);

    // Ajustement de rotation/animation
    if (dist > george.followDistance) {
        george.animTime += 0.2;
        george.angle = Math.atan2(dy, dx);
        
        // Aller vers Peach ( spring / lerp )
        const targetX = player.x - Math.cos(george.angle) * george.followDistance;
        const targetY = player.y - Math.sin(george.angle) * george.followDistance;

        george.vx += (targetX - george.x) * george.speed * 0.08;
        george.vy += (targetY - george.y) * george.speed * 0.08;
    }

    george.vx *= 0.85;
    george.vy *= 0.85;
    george.x += george.vx;
    george.y += george.vy;

    // Attaque automatique du boss
    if (boss && george.attackCooldown <= 0) {
        const bdx = boss.x - george.x;
        const bdy = boss.y - george.y;
        const bdist = Math.hypot(bdx, bdy);

        // Si le boss est à portée (600px), lancer un dinosaure !
        if (bdist < 600) {
            george.attackCooldown = 150; // Toutes les 2.5s
            george.balloonText = "🦖 Dinosaur !";
            george.balloonTimer = 90;
            
            sfx.playThrow();

            const angle = Math.atan2(bdy, bdx);
            projectiles.push({
                x: george.x,
                y: george.y,
                vx: Math.cos(angle) * 9,
                vy: Math.sin(angle) * 9,
                radius: 15,
                type: 'dinosaur',
                life: 180
            });
        }
    }
}

function drawGeorge() {
    if (!george.isActive) return;

    ctx.save();
    ctx.translate(george.x, george.y);

    // Ombre
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.ellipse(0, george.radius - 2, george.radius * 1.1, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    const bob = Math.sin(george.animTime) * 3;
    ctx.translate(0, bob);
    ctx.rotate(george.vx * 0.05);

    // Corps / Vêtement bleu de George Pig
    ctx.fillStyle = '#6ab0ff';
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(-george.radius, george.radius - 2);
    ctx.lineTo(george.radius, george.radius - 2);
    ctx.closePath();
    ctx.fill();

    // Bottes de pluie jaunes
    ctx.fillStyle = 'var(--primary-gold)';
    ctx.fillRect(-george.radius * 0.6, george.radius - 2, 5, 4);
    ctx.fillRect(george.radius * 0.3, george.radius - 2, 5, 4);

    // Tête rose
    ctx.fillStyle = '#ffb6c1';
    ctx.beginPath();
    ctx.arc(0, -9, george.radius * 0.7, 0, Math.PI * 2);
    ctx.fill();

    // Groin / Nez de cochon
    ctx.fillStyle = '#ff9999';
    ctx.beginPath();
    ctx.ellipse(-george.radius * 0.5, -9, george.radius * 0.3, george.radius * 0.2, 0, 0, Math.PI*2);
    ctx.fill();

    // Joue rouge rose
    ctx.fillStyle = '#ff6b8b';
    ctx.beginPath();
    ctx.arc(0, -7, 3, 0, Math.PI*2);
    ctx.fill();

    // Yeux ronds
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-2, -12, 3, 0, Math.PI*2);
    ctx.arc(4, -12, 3, 0, Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(-2, -12, 1, 0, Math.PI*2);
    ctx.arc(4, -12, 1, 0, Math.PI*2);
    ctx.fill();

    // Oreilles de cochon
    ctx.fillStyle = '#ffb6c1';
    ctx.beginPath();
    ctx.arc(-2, -16, george.radius * 0.2, 0, Math.PI * 2);
    ctx.arc(4, -16, george.radius * 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Dessin d'un petit dinosaure vert en peluche dans ses mains
    ctx.fillStyle = '#39ff14';
    ctx.fillRect(-12, 0, 8, 8); // corps du jouet
    ctx.fillRect(-14, 4, 3, 2); // queue
    ctx.fillRect(-11, -3, 5, 4); // tête

    ctx.restore();

    // Dessiner la bulle de texte si actif
    if (george.balloonTimer > 0) {
        ctx.save();
        ctx.translate(george.x, george.y - 35);
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1.5;
        
        // Rectangle bulle
        ctx.beginPath();
        ctx.roundRect(-50, -12, 100, 24, 8);
        ctx.fill();
        ctx.stroke();

        // Pointe bulle
        ctx.beginPath();
        ctx.moveTo(0, 12);
        ctx.lineTo(-5, 18);
        ctx.lineTo(5, 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Texte
        ctx.fillStyle = '#000';
        ctx.font = 'bold 11px Outfit';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(george.balloonText, 0, 0);
        ctx.restore();
    }
}

// --- PARTILLES & EXPLOSIONS ---
function createParticle(x, y, color, speedScale = 1, size = 5) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (0.5 + Math.random() * 3.5) * speedScale;
    particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: color,
        size: size * (0.6 + Math.random() * 0.8),
        alpha: 1,
        decay: 0.015 + Math.random() * 0.02
    });
}

function spawnExplosion(x, y, color, count = 15, scale = 1.2) {
    for (let i = 0; i < count; i++) {
        createParticle(x, y, color, scale, 8);
    }
}

// --- ACTIONS DU JOUEUR ---

function damagePlayer(amount) {
    if (gameState !== 'PLAYING') return;
    
    player.health -= amount;
    player.damageFlash = 25;
    sfx.playDamage();
    screenShake = 10;
    
    if (player.health <= 0) {
        player.health = 0;
        gameOver();
    }
    updateHUD();
}

function healPlayer(amount) {
    player.health = Math.min(player.maxHealth, player.health + amount);
    sfx.playCollect();
    spawnExplosion(player.x, player.y, '#ff6b8b', 10, 0.7);
    showNotification("💖 Santé restaurée !");
    updateHUD();
}

function eatTaco() {
    if (player.tacos <= 0) return;
    player.tacos--;
    sfx.playCrunch();
    sfx.playSpeedUp();
    player.speedBoostTimer = 300; // 5 secondes à 60fps
    showNotification("⚡ ACCÉLÉRATION TACO ! Vitesse boostée !");
    updateHUD();
}

function throwDinosaur() {
    if (player.dinosaurs <= 0 || player.dinoThrowCooldown > 0) return;
    player.dinosaurs--;
    player.dinoThrowCooldown = 40; // Cooldown de 0.66s
    sfx.playDinoRoar();

    const angle = Math.atan2(mouse.worldY - player.y, mouse.worldX - player.x);
    projectiles.push({
        x: player.x,
        y: player.y,
        vx: Math.cos(angle) * 10,
        vy: Math.sin(angle) * 10,
        radius: 18,
        type: 'dinosaur',
        life: 180
    });

    updateHUD();
}

function showNotification(text) {
    notificationText = text;
    notificationTimer = 180;
    hudNotification.innerText = text;
    hudNotification.classList.remove('hidden');
}

function throwBurger() {
    if (player.burgers <= 0 || player.throwCooldown > 0) return;

    player.burgers--;
    burgersThrownCount++;
    player.throwCooldown = 30;
    sfx.playThrow();

    const angle = Math.atan2(mouse.worldY - player.y, mouse.worldX - player.x);
    
    projectiles.push({
        x: player.x,
        y: player.y,
        vx: Math.cos(angle) * 11,
        vy: Math.sin(angle) * 11,
        radius: 12,
        type: 'burger',
        life: 180
    });

    updateHUD();
}

function swingWeapon() {
    if (!player.weapon || player.weaponCooldown > 0) return;

    player.isAttacking = true;
    player.weaponSwingTimer = player.weaponSwingDuration;
    
    let damage = 0;
    let range = 0;
    let knockback = 0;

    if (player.weapon === 'stick') {
        player.weaponCooldown = 28;
        damage = 18;
        range = 75;
        knockback = 8;
        sfx.playHit();
    } else if (player.weapon === 'shovel') {
        player.weaponCooldown = 45;
        damage = 38;
        range = 100;
        knockback = 20;
        sfx.playShovelHit();
    }

    const attackAngle = Math.atan2(mouse.worldY - player.y, mouse.worldX - player.x);
    player.weaponAngle = attackAngle;

    if (boss) {
        const dx = boss.x - player.x;
        const dy = boss.y - player.y;
        const dist = Math.hypot(dx, dy);
        
        const angleToBoss = Math.atan2(dy, dx);
        let angleDiff = angleToBoss - attackAngle;
        
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;

        if (dist <= range + boss.radius && Math.abs(angleDiff) < 1.0) {
            boss.health -= damage;
            boss.flash = 15;
            boss.vx += Math.cos(angleToBoss) * knockback;
            boss.vy += Math.sin(angleToBoss) * knockback;
            screenShake = player.weapon === 'shovel' ? 12 : 5;

            const contactX = player.x + Math.cos(angleToBoss) * Math.min(dist, range);
            const contactY = player.y + Math.sin(angleToBoss) * Math.min(dist, range);
            
            spawnExplosion(contactX, contactY, boss.color, 12, 1.1);

            if (boss.health <= 0) {
                bossDefeated();
            } else {
                updateHUD();
            }
        }
    }
}

function bossDefeated() {
    sfx.playBossDeath();
    spawnExplosion(boss.x, boss.y, boss.color, 45, 2.5);
    bossesDefeated++;
    
    // Drop d'objets après la défaite du boss
    for (let i = 0; i < 4; i++) {
        burgers.push({
            x: boss.x + (Math.random() * 60 - 30),
            y: boss.y + (Math.random() * 60 - 30),
            radius: 12,
            bounce: Math.random() * Math.PI
        });
    }
    
    if (boss.type === 'shrek') {
        boss = null;
        currentLevel = 2;
        showNotification("🏆 NIVEAU 2 : Trouvez la PELLE ! Des Tacos 🌮 et des Dinosaures 🦖 apparaissent.");
        
        // Spawn de la pelle
        weapons.push({
            x: player.x + (Math.random() * 400 - 200),
            y: player.y + (Math.random() * 400 - 200),
            type: 'shovel',
            radius: 20
        });

        // Activer spawn des Tacos et Dinos
        spawnTacos();
        spawnDinosaurs();

    } else if (boss.type === 'lawyer') {
        boss = null;
        currentLevel = 3;
        showNotification("🏆 NIVEAU 3 : GEORGE PIG arrive comme allié ! Lancez des Dinosaures 🦖 !");
        
        // George Pig devient actif
        george.x = player.x - 50;
        george.y = player.y + 50;
        george.isActive = true;
        george.balloonText = "Dine-saw! Grrr!";
        george.balloonTimer = 180;
        sfx.playDinoRoar();

        // Spawn du boss final après 3.5s
        setTimeout(() => {
            if (gameState === 'PLAYING') {
                boss = new Boss('mickey');
                updateHUD();
                showNotification("👹 MICKEY LE MONSTRE SUPRÊME est apparu ! Terrassez-le avec l'aide de George !");
            }
        }, 3500);

    } else if (boss.type === 'mickey') {
        boss = null;
        victory();
    }

    updateHUD();
}

// --- SPAWNERS PÉRIODIQUES ---
function spawnBurgers() {
    while (burgers.length < MAX_BURGERS) {
        burgers.push({
            x: Math.random() * MAP_SIZE,
            y: Math.random() * MAP_SIZE,
            radius: 12,
            bounce: Math.random() * Math.PI
        });
    }
}

function spawnHearts() {
    while (hearts.length < MAX_HEARTS) {
        hearts.push({
            x: Math.random() * MAP_SIZE,
            y: Math.random() * MAP_SIZE,
            radius: 12,
            bounce: Math.random() * Math.PI
        });
    }
}

function spawnTacos() {
    if (currentLevel < 2) return;
    while (tacos.length < MAX_TACOS) {
        tacos.push({
            x: Math.random() * MAP_SIZE,
            y: Math.random() * MAP_SIZE,
            radius: 12,
            bounce: Math.random() * Math.PI
        });
    }
}

function spawnDinosaurs() {
    if (currentLevel < 2) return;
    while (dinosaurs.length < MAX_DINOSAURS) {
        dinosaurs.push({
            x: Math.random() * MAP_SIZE,
            y: Math.random() * MAP_SIZE,
            radius: 15,
            bounce: Math.random() * Math.PI
        });
    }
}

// --- INITIALISATION ---

function initGame() {
    sfx.init();

    // Reset Peach
    player.x = MAP_SIZE / 2;
    player.y = MAP_SIZE / 2;
    player.vx = 0;
    player.vy = 0;
    player.health = 100;
    player.burgers = 0;
    player.tacos = 0;
    player.dinosaurs = 0;
    player.speedBoostTimer = 0;
    player.weapon = null;
    player.weaponCooldown = 0;
    player.throwCooldown = 0;
    player.dinoThrowCooldown = 0;
    player.isAttacking = false;
    player.damageFlash = 0;

    // Reset George l'allié
    george.isActive = false;
    george.vx = 0;
    george.vy = 0;
    george.attackCooldown = 0;

    currentLevel = 1;
    bossesDefeated = 0;
    burgersThrownCount = 0;
    gameTime = 0;
    screenShake = 0;
    
    burgers = [];
    hearts = [];
    tacos = [];
    dinosaurs = [];
    weapons = [];
    projectiles = [];
    particles = [];

    initBackground();
    spawnBurgers();
    spawnHearts();
    
    // Spawn baton début
    weapons.push({
        x: player.x + 120,
        y: player.y - 80,
        type: 'stick',
        radius: 18
    });

    boss = new Boss('shrek');

    updateHUD();
    
    gameState = 'PLAYING';
    
    uiMenu.classList.add('hidden');
    uiGameOver.classList.add('hidden');
    uiVictory.classList.add('hidden');
    uiHUD.classList.remove('hidden');

    showNotification("🏃 Trouvez le bâton 🪵 pour attaquer Shrek !");
}

function gameOver() {
    gameState = 'GAMEOVER';
    uiHUD.classList.add('hidden');
    uiGameOver.classList.remove('hidden');
    
    statsBosses.innerText = bossesDefeated;
    statsBurgers.innerText = burgersThrownCount;
    statsTime.innerText = Math.floor(gameTime) + 's';
}

function victory() {
    gameState = 'VICTORY';
    uiHUD.classList.add('hidden');
    uiVictory.classList.remove('hidden');
    
    winBurgers.innerText = burgersThrownCount;
    winTime.innerText = Math.floor(gameTime) + 's';
}

function updateHUD() {
    hudPlayerHealth.style.width = player.health + '%';
    hudPlayerHealthText.innerText = Math.round(player.health) + '/100';
    
    hudBurgerCount.innerText = player.burgers + '/' + player.maxBurgers;
    hudTacoCount.innerText = player.tacos + '/' + player.maxTacos;
    hudDinoCount.innerText = player.dinosaurs + '/' + player.maxDinosaurs;

    // Timer de boost de vitesse
    if (player.speedBoostTimer > 0) {
        hudTacoBoostTimer.classList.remove('hidden');
        hudTacoBoostTimer.innerText = "⚡ BOOST: " + Math.ceil(player.speedBoostTimer / 60) + "s";
    } else {
        hudTacoBoostTimer.classList.add('hidden');
    }

    if (player.weapon === null) {
        hudWeaponIcon.innerText = '👊';
        hudWeaponName.innerText = 'Poings';
    } else if (player.weapon === 'stick') {
        hudWeaponIcon.innerText = '🪵';
        hudWeaponName.innerText = 'Bâton';
    } else if (player.weapon === 'shovel') {
        hudWeaponIcon.innerText = '🥄';
        hudWeaponName.innerText = 'Pelle';
    }

    if (boss) {
        hudBossContainer.classList.remove('hidden');
        hudBossName.innerText = boss.name;
        const pct = Math.max(0, (boss.health / boss.maxHealth) * 100);
        hudBossHealth.style.width = pct + '%';
        hudBossHealthText.innerText = Math.round(boss.health) + '/' + boss.maxHealth + ' HP';
    } else {
        hudBossContainer.classList.add('hidden');
    }
}

// --- BOUCLE DE MISE À JOUR ---
function update(dt) {
    if (gameState !== 'PLAYING') return;

    gameTime += dt;

    if (player.weaponCooldown > 0) player.weaponCooldown--;
    if (player.throwCooldown > 0) player.throwCooldown--;
    if (player.dinoThrowCooldown > 0) player.dinoThrowCooldown--;
    if (player.damageFlash > 0) player.damageFlash--;
    if (notificationTimer > 0) {
        notificationTimer--;
        if (notificationTimer <= 0) {
            hudNotification.classList.add('hidden');
        }
    }
    if (screenShake > 0) screenShake *= 0.9;

    // --- DEPLACEMENTS PEACH ---
    let moveX = 0;
    let moveY = 0;

    if (keys['z'] || keys['w'] || keys['arrowup']) moveY -= 1;
    if (keys['s'] || keys['arrowdown']) moveY += 1;
    if (keys['q'] || keys['a'] || keys['arrowleft']) moveX -= 1;
    if (keys['d'] || keys['arrowright']) moveX += 1;

    if (moveX !== 0 && moveY !== 0) {
        const length = Math.hypot(moveX, moveY);
        moveX /= length;
        moveY /= length;
    }

    // Gestion du boost de vitesse taco
    let currentSpeed = player.speed;
    if (player.speedBoostTimer > 0) {
        currentSpeed *= 1.6;
        player.speedBoostTimer--;
        if (player.speedBoostTimer % 2 === 0) {
            updateHUD(); // Mettre à jour le décompte des secondes
        }
        // Particules de vitesse dorées
        if (Math.random() > 0.6) {
            createParticle(player.x, player.y + 10, '#ffd700', 0.5, 3);
        }
    }

    player.vx += moveX * currentSpeed * 0.15;
    player.vy += moveY * currentSpeed * 0.15;

    player.vx *= player.friction;
    player.vy *= player.friction;
    player.x += player.vx;
    player.y += player.vy;

    player.x = Math.max(player.radius, Math.min(MAP_SIZE - player.radius, player.x));
    player.y = Math.max(player.radius, Math.min(MAP_SIZE - player.radius, player.y));

    if (Math.hypot(player.vx, player.vy) > 0.5) {
        player.animTime += 0.25;
        player.angle = Math.atan2(player.vy, player.vx);
        if (Math.random() > 0.75) {
            createParticle(player.x, player.y + player.radius - 3, 'rgba(255,255,255,0.15)', 0.4, 4);
        }
    }

    if (player.isAttacking) {
        player.weaponSwingTimer--;
        if (player.weaponSwingTimer <= 0) {
            player.isAttacking = false;
        }
    }

    // --- COMPORTEMENT ALLIÉ GEORGE ---
    updateGeorge(dt);

    // --- COMPORTEMENT BOSS ---
    if (boss) {
        boss.update();
    } else {
        // Progression
        if (bossesDefeated === 1 && !weapons.some(w => w.type === 'shovel') && player.weapon === 'shovel') {
            boss = new Boss('lawyer');
            updateHUD();
            showNotification("⚖️ L'AVOCAT DU COPYRIGHT est là ! Tacos et Dinosaures sont disponibles !");
        }
    }

    // --- GESTION DES PROJECTILES ---
    for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life--;

        // Collision projectile / cibles
        if (p.type === 'burger') {
            if (boss) {
                const dist = Math.hypot(boss.x - p.x, boss.y - p.y);
                if (dist < boss.radius + p.radius) {
                    sfx.playEat();
                    boss.burgerSlowTimer = 240; // 4s de slow
                    spawnExplosion(p.x, p.y, '#e4a054', 12, 0.8);
                    projectiles.splice(i, 1);
                    continue;
                }
            }
        } else if (p.type === 'dinosaur') {
            // Projectile dinosaure lancé par Peach ou George
            if (boss) {
                const dist = Math.hypot(boss.x - p.x, boss.y - p.y);
                if (dist < boss.radius + p.radius) {
                    boss.health -= 50; // Gros dégâts
                    boss.flash = 15;
                    boss.vx += (p.vx / Math.hypot(p.vx, p.vy)) * 18; // Fort recul
                    boss.vy += (p.vy / Math.hypot(p.vx, p.vy)) * 18;
                    screenShake = 12;
                    sfx.playShovelHit();
                    
                    // Explosion de jouets verts
                    spawnExplosion(p.x, p.y, '#39ff14', 18, 1.3);

                    if (boss.health <= 0) {
                        bossDefeated();
                    } else {
                        updateHUD();
                    }
                    projectiles.splice(i, 1);
                    continue;
                }
            }
        } else if (p.type === 'paper') {
            const dist = Math.hypot(player.x - p.x, player.y - p.y);
            if (dist < player.radius + p.radius) {
                damagePlayer(p.damage);
                spawnExplosion(p.x, p.y, '#ffffff', 8, 0.6);
                projectiles.splice(i, 1);
                continue;
            }
        } else if (p.type === 'laser') {
            // Projectile de Mickey Boss 3
            const dist = Math.hypot(player.x - p.x, player.y - p.y);
            if (dist < player.radius + p.radius) {
                damagePlayer(p.damage);
                spawnExplosion(p.x, p.y, '#ff0000', 16, 1.2);
                projectiles.splice(i, 1);
                continue;
            }
        }

        if (p.life <= 0 || p.x < 0 || p.x > MAP_SIZE || p.y < 0 || p.y > MAP_SIZE) {
            projectiles.splice(i, 1);
        }
    }

    // --- RAMASSAGE DES ITEMS SUR LE SOL ---

    // 1. Burgers
    for (let i = burgers.length - 1; i >= 0; i--) {
        const b = burgers[i];
        b.bounce += 0.05;
        const dist = Math.hypot(player.x - b.x, player.y - b.y);
        
        if (dist < player.radius + b.radius) {
            if (player.burgers < player.maxBurgers) {
                player.burgers++;
                sfx.playCollect();
                spawnExplosion(b.x, b.y, '#ffd700', 8, 0.5);
                burgers.splice(i, 1);
                updateHUD();
                setTimeout(spawnBurgers, 5000);
            }
        }
    }

    // 2. Coeurs
    for (let i = hearts.length - 1; i >= 0; i--) {
        const h = hearts[i];
        h.bounce += 0.05;
        const dist = Math.hypot(player.x - h.x, player.y - h.y);
        
        if (dist < player.radius + h.radius) {
            if (player.health < player.maxHealth) {
                healPlayer(25);
                hearts.splice(i, 1);
                setTimeout(spawnHearts, 10000);
            }
        }
    }

    // 3. Tacos (Niveau 2+)
    for (let i = tacos.length - 1; i >= 0; i--) {
        const t = tacos[i];
        t.bounce += 0.05;
        const dist = Math.hypot(player.x - t.x, player.y - t.y);

        if (dist < player.radius + t.radius) {
            if (player.tacos < player.maxTacos) {
                player.tacos++;
                sfx.playCollect();
                spawnExplosion(t.x, t.y, '#ffa500', 8, 0.6);
                tacos.splice(i, 1);
                updateHUD();
                setTimeout(spawnTacos, 6000);
                
                // Manger automatiquement le taco si on n'a pas déjà de boost en cours
                if (player.speedBoostTimer <= 0) {
                    eatTaco();
                }
            }
        }
    }

    // 4. Dinosaures (Niveau 2+)
    for (let i = dinosaurs.length - 1; i >= 0; i--) {
        const d = dinosaurs[i];
        d.bounce += 0.05;
        const dist = Math.hypot(player.x - d.x, player.y - d.y);

        if (dist < player.radius + d.radius) {
            if (player.dinosaurs < player.maxDinosaurs) {
                player.dinosaurs++;
                sfx.playCollect();
                spawnExplosion(d.x, d.y, '#39ff14', 12, 0.8);
                dinosaurs.splice(i, 1);
                updateHUD();
                setTimeout(spawnDinosaurs, 8000);
            }
        }
    }

    // 5. Armes
    for (let i = weapons.length - 1; i >= 0; i--) {
        const w = weapons[i];
        const dist = Math.hypot(player.x - w.x, player.y - w.y);
        
        if (dist < player.radius + w.radius) {
            player.weapon = w.type;
            sfx.playCollect();
            spawnExplosion(w.x, w.y, '#ffffff', 20, 1);
            weapons.splice(i, 1);
            
            if (w.type === 'stick') {
                showNotification("🪵 BATON EQUIPÉ ! Clic-Gauche pour tapper.");
            } else if (w.type === 'shovel') {
                showNotification("🥄 PELLE EQUIPÉE ! Fait plus de dégâts et de recul.");
            }
            updateHUD();
        }
    }

    // Particules update
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
            particles.splice(i, 1);
        }
    }

    // Caméra
    camera.x += (player.x - camera.width / 2 - camera.x) * camera.lerp;
    camera.y += (player.y - camera.height / 2 - camera.y) * camera.lerp;

    camera.x = Math.max(0, Math.min(MAP_SIZE - camera.width, camera.x));
    camera.y = Math.max(0, Math.min(MAP_SIZE - camera.height, camera.y));
}

// --- RENDU DESSIN ---
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    if (screenShake > 0.5) {
        const dx = (Math.random() - 0.5) * screenShake;
        const dy = (Math.random() - 0.5) * screenShake;
        ctx.translate(dx, dy);
    }
    
    ctx.translate(-camera.x, -camera.y);

    // Terrain
    ctx.fillStyle = '#1c281c';
    ctx.fillRect(0, 0, MAP_SIZE, MAP_SIZE);

    ctx.strokeStyle = '#253525';
    ctx.lineWidth = 1;
    const gridSize = 100;
    ctx.beginPath();
    for (let x = 0; x < MAP_SIZE; x += gridSize) {
        ctx.moveTo(x, 0); ctx.lineTo(x, MAP_SIZE);
    }
    for (let y = 0; y < MAP_SIZE; y += gridSize) {
        ctx.moveTo(0, y); ctx.lineTo(MAP_SIZE, y);
    }
    ctx.stroke();

    // Décors
    backgroundElements.forEach(el => {
        if (el.type === 'dirt') {
            ctx.fillStyle = '#2b2318';
            ctx.beginPath();
            ctx.arc(el.x, el.y, el.radius, 0, Math.PI * 2);
            ctx.fill();
        } else if (el.type === 'grass') {
            ctx.fillStyle = el.color;
            ctx.fillRect(el.x, el.y, el.size, el.size * 1.5);
        } else if (el.type === 'flower') {
            ctx.fillStyle = '#ffd700';
            ctx.beginPath();
            ctx.arc(el.x, el.y, el.size * 0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ff6b8b';
            ctx.fillRect(el.x - el.size * 0.8, el.y - 1, el.size * 1.6, 2);
            ctx.fillRect(el.x - 1, el.y - el.size * 0.8, 2, el.size * 1.6);
        }
    });

    // Limites de map
    ctx.strokeStyle = '#e04d70';
    ctx.lineWidth = 8;
    ctx.strokeRect(0, 0, MAP_SIZE, MAP_SIZE);

    // 1. Dessiner les Burgers
    burgers.forEach(b => {
        const bounceOffset = Math.sin(b.bounce) * 3;
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath();
        ctx.arc(b.x, b.y + 6, b.radius * 0.9, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(b.x, b.y + bounceOffset);
        ctx.fillStyle = '#e4a054';
        ctx.beginPath(); ctx.arc(0, 3, b.radius, 0, Math.PI); ctx.fill(); // pain bas
        ctx.fillStyle = '#5c2c16'; ctx.fillRect(-b.radius, 0, b.radius * 2, 3); // steak
        ctx.fillStyle = '#39ff14'; ctx.fillRect(-b.radius, -2, b.radius * 2, 2); // salade
        ctx.fillStyle = '#ffd700'; ctx.fillRect(-b.radius * 0.5, -1, b.radius, 2); // fromage
        ctx.fillStyle = '#e4a054'; ctx.beginPath(); ctx.arc(0, -2, b.radius, Math.PI, 0); ctx.fill(); // pain haut
        ctx.restore();
    });

    // 2. Dessiner les Cœurs
    hearts.forEach(h => {
        const bounceOffset = Math.sin(h.bounce) * 3;
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath(); ctx.arc(h.x, h.y + 8, h.radius * 0.8, 0, Math.PI * 2); ctx.fill();

        ctx.save();
        ctx.translate(h.x, h.y + bounceOffset);
        ctx.fillStyle = '#ff3366';
        ctx.beginPath();
        ctx.moveTo(0, -3);
        ctx.bezierCurveTo(-h.radius*0.7, -h.radius, -h.radius*1.2, -h.radius*0.2, 0, h.radius);
        ctx.bezierCurveTo(h.radius*1.2, -h.radius*0.2, h.radius*0.7, -h.radius, 0, -3);
        ctx.fill();
        ctx.restore();
    });

    // 3. Dessiner les Tacos (Level 2+)
    tacos.forEach(t => {
        const bounceOffset = Math.sin(t.bounce) * 3;
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath(); ctx.ellipse(t.x, t.y + 7, t.radius * 1.1, 5, 0, 0, Math.PI*2); ctx.fill();

        ctx.save();
        ctx.translate(t.x, t.y + bounceOffset);
        
        // Coque de taco jaune
        ctx.fillStyle = '#ffcc33';
        ctx.beginPath();
        ctx.arc(0, 0, t.radius, 0, Math.PI, true); // Demi-cercle inversé vers le bas
        ctx.closePath();
        ctx.fill();

        // Viande marron et salade verte sortant de la coque
        ctx.fillStyle = '#5c2c16';
        ctx.fillRect(-t.radius*0.6, -3, t.radius*1.2, 3);
        ctx.fillStyle = '#39ff14';
        ctx.fillRect(-t.radius*0.4, -4, t.radius*0.8, 2);
        ctx.fillStyle = '#ff3333';
        ctx.fillRect(-2, -5, 4, 2); // tomate

        ctx.restore();
    });

    // 4. Dessiner les Dinosaures au sol (Level 2+)
    dinosaurs.forEach(d => {
        const bounceOffset = Math.sin(d.bounce) * 3;
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath(); ctx.ellipse(d.x, d.y + 10, d.radius * 0.9, 6, 0, 0, Math.PI*2); ctx.fill();

        ctx.save();
        ctx.translate(d.x, d.y + bounceOffset);
        ctx.rotate(-0.2);
        
        // Dinosaure jouet vert
        ctx.fillStyle = '#39ff14';
        // Corps
        ctx.fillRect(-8, -4, 16, 10);
        // Tête
        ctx.fillRect(4, -11, 7, 8);
        // Queue
        ctx.fillRect(-12, 0, 5, 3);
        // Pattes
        ctx.fillRect(-6, 6, 3, 5);
        ctx.fillRect(2, 6, 3, 5);

        // Petit oeil noir
        ctx.fillStyle = '#000000';
        ctx.fillRect(8, -8, 1.5, 1.5);

        ctx.restore();
    });

    // 5. Dessiner les Armes au sol
    weapons.forEach(w => {
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.beginPath();
        ctx.ellipse(w.x, w.y + 8, w.radius * 0.8, w.radius * 0.4, 0, 0, Math.PI*2);
        ctx.fill();

        ctx.save();
        ctx.translate(w.x, w.y);
        ctx.rotate(-Math.PI / 4);

        if (w.type === 'stick') {
            ctx.fillStyle = '#8b5a2b'; ctx.fillRect(-15, -3, 30, 6);
            ctx.fillStyle = '#5c3a1a'; ctx.fillRect(8, -3, 4, 6);
        } else if (w.type === 'shovel') {
            ctx.fillStyle = '#8b5a2b'; ctx.fillRect(-20, -2, 40, 4);
            ctx.fillStyle = '#a9a9a9';
            ctx.beginPath();
            ctx.moveTo(15, -6); ctx.lineTo(26, -5); ctx.lineTo(26, 5); ctx.lineTo(15, 6); ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#777'; ctx.fillRect(15, -2, 3, 4);
        }
        ctx.restore();
    });

    // Dessiner l'allié George
    drawGeorge();

    // Dessiner le Boss
    if (boss) {
        boss.draw();
    }

    // Dessiner les Projectiles
    projectiles.forEach(p => {
        ctx.save();
        ctx.translate(p.x, p.y);

        if (p.type === 'burger') {
            ctx.fillStyle = '#e4a054';
            ctx.beginPath(); ctx.arc(0, 0, p.radius, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#5c2c16'; ctx.fillRect(-p.radius, -1, p.radius*2, 3);
        } else if (p.type === 'dinosaur') {
            // Dessiner un dinosaure vert lancé en rotation rapide
            ctx.rotate((gameTime * 15) % (Math.PI * 2));
            ctx.fillStyle = '#22cc0e';
            ctx.fillRect(-10, -5, 20, 10);
            ctx.fillRect(4, -12, 8, 8); // tête
            ctx.fillRect(-14, 0, 5, 4); // queue
        } else if (p.type === 'paper') {
            ctx.rotate(p.angle);
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 1;
            ctx.fillRect(-12, -7, 24, 14);
            ctx.strokeRect(-12, -7, 24, 14);
            ctx.strokeStyle = '#cc1111';
            ctx.beginPath();
            ctx.moveTo(-8, -3); ctx.lineTo(8, -3);
            ctx.moveTo(-8, 1); ctx.lineTo(4, 1);
            ctx.stroke();
        } else if (p.type === 'laser') {
            // Projectile de Mickey (laser noir cerclé de rouge néon)
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#ff0000';
            ctx.fillStyle = '#000000';
            ctx.beginPath();
            ctx.arc(0, 0, p.radius, 0, Math.PI*2);
            ctx.fill();
            ctx.strokeStyle = '#ff3333';
            ctx.lineWidth = 2.5;
            ctx.stroke();
        }

        ctx.restore();
    });

    // Dessiner Peach
    ctx.save();
    ctx.translate(player.x, player.y);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    ctx.beginPath(); ctx.ellipse(0, player.radius - 3, player.radius * 1.1, 7, 0, 0, Math.PI * 2); ctx.fill();

    const runBob = Math.sin(player.animTime) * 3.5;
    ctx.translate(0, runBob);

    if (player.damageFlash > 0 && Math.floor(player.damageFlash / 2) % 2 === 0) {
        ctx.fillStyle = '#ff3333';
    } else {
        ctx.fillStyle = '#ffb6c1';
    }

    // Robe Peach
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(-player.radius, player.radius - 2);
    ctx.lineTo(player.radius, player.radius - 2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'var(--primary-gold)';
    ctx.fillRect(-player.radius, player.radius - 4, player.radius * 2, 3);

    // Tête
    ctx.fillStyle = player.damageFlash > 0 && Math.floor(player.damageFlash / 2) % 2 === 0 ? '#ff3333' : '#ffdbac';
    ctx.beginPath(); ctx.arc(0, -14, player.radius * 0.65, 0, Math.PI * 2); ctx.fill();

    // Cheveux blonds
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.arc(-player.radius * 0.4, -12, player.radius * 0.35, 0, Math.PI * 2);
    ctx.arc(player.radius * 0.4, -12, player.radius * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-player.radius * 0.55, -12, player.radius * 1.1, 14);

    // Couronne
    ctx.fillStyle = 'var(--primary-gold)';
    ctx.beginPath();
    ctx.moveTo(-8, -23); ctx.lineTo(-11, -28); ctx.lineTo(-4, -25); ctx.lineTo(0, -31); ctx.lineTo(4, -25); ctx.lineTo(11, -28); ctx.lineTo(8, -23);
    ctx.closePath(); ctx.fill();
    
    ctx.fillStyle = '#00ffff';
    ctx.beginPath(); ctx.arc(0, -25, 2, 0, Math.PI * 2); ctx.fill();

    // Yeux
    ctx.fillStyle = '#4682b4';
    ctx.beginPath(); ctx.arc(-4, -15, 2, 0, Math.PI * 2); ctx.arc(4, -15, 2, 0, Math.PI * 2); ctx.fill();

    // Arme de Peach
    if (player.weapon) {
        ctx.save();
        let angleOffset = 0;
        if (player.isAttacking) {
            const progress = (player.weaponSwingDuration - player.weaponSwingTimer) / player.weaponSwingDuration;
            angleOffset = -Math.PI / 3 + progress * Math.PI;
        }
        const finalAngle = player.isAttacking ? (player.weaponAngle + angleOffset) : Math.atan2(mouse.worldY - player.y, mouse.worldX - player.x);
        ctx.rotate(finalAngle);

        if (player.weapon === 'stick') {
            ctx.fillStyle = '#8b5a2b'; ctx.fillRect(8, -3, 35, 6);
        } else if (player.weapon === 'shovel') {
            ctx.fillStyle = '#8b5a2b'; ctx.fillRect(10, -2, 50, 4);
            ctx.fillStyle = '#c0c0c0';
            ctx.beginPath();
            ctx.moveTo(60, -8); ctx.lineTo(74, -7); ctx.lineTo(74, 7); ctx.moveTo(60, 8); ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }

    ctx.restore(); // fin Peach

    // Particules
    particles.forEach(p => {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    });

    ctx.restore(); // fin screen shake et camera

    drawCompassIndicators();
}

function drawCompassIndicators() {
    const margin = 35;
    
    function drawPointer(targetX, targetY, color, label) {
        const dx = targetX - player.x;
        const dy = targetY - player.y;
        
        if (targetX >= camera.x && targetX <= camera.x + camera.width &&
            targetY >= camera.y && targetY <= camera.y + camera.height) {
            return;
        }

        const angle = Math.atan2(dy, dx);
        let x = canvas.width / 2 + Math.cos(angle) * (canvas.width / 2 - margin);
        let y = canvas.height / 2 + Math.sin(angle) * (canvas.height / 2 - margin);

        x = Math.max(margin, Math.min(canvas.width - margin, x));
        y = Math.max(margin, Math.min(canvas.height - margin, y));

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(-8, -10); ctx.lineTo(-3, 0); ctx.lineTo(-8, 10); ctx.closePath(); ctx.fill();

        ctx.fillStyle = color;
        ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-10, -8); ctx.lineTo(-5, 0); ctx.lineTo(-10, 8); ctx.closePath(); ctx.fill();

        ctx.rotate(-angle);
        ctx.font = 'bold 12px Outfit';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(label, 0, -18);

        ctx.restore();
    }

    if (boss) {
        const bossIcon = boss.type === 'shrek' ? '🧌' : (boss.type === 'lawyer' ? '⚖️' : '👹');
        drawPointer(boss.x, boss.y, '#cc1111', bossIcon + ' ' + Math.round(boss.health) + ' HP');
    }

    weapons.forEach(w => {
        const weaponLabel = w.type === 'stick' ? '🪵 Bâton' : '🥄 Pelle';
        drawPointer(w.x, w.y, 'var(--primary-gold)', weaponLabel);
    });

    if (player.burgers === 0 && burgers.length > 0) {
        let closestBurger = null;
        let minDist = Infinity;
        burgers.forEach(b => {
            const dist = Math.hypot(b.x - player.x, b.y - player.y);
            if (dist < minDist) { minDist = dist; closestBurger = b; }
        });
        if (closestBurger) drawPointer(closestBurger.x, closestBurger.y, '#e4a054', '🍔 Burger');
    }

    // Boussole pour les Tacos si le joueur n'en a pas
    if (currentLevel >= 2 && player.tacos === 0 && tacos.length > 0) {
        let closestTaco = null;
        let minDist = Infinity;
        tacos.forEach(t => {
            const dist = Math.hypot(t.x - player.x, t.y - player.y);
            if (dist < minDist) { minDist = dist; closestTaco = t; }
        });
        if (closestTaco) drawPointer(closestTaco.x, closestTaco.y, '#ffd700', '🌮 Taco');
    }

    // Boussole pour les Dinosaures si le joueur n'en a pas
    if (currentLevel >= 2 && player.dinosaurs === 0 && dinosaurs.length > 0) {
        let closestDino = null;
        let minDist = Infinity;
        dinosaurs.forEach(d => {
            const dist = Math.hypot(d.x - player.x, d.y - player.y);
            if (dist < minDist) { minDist = dist; closestDino = d; }
        });
        if (closestDino) drawPointer(closestDino.x, closestDino.y, '#39ff14', '🦖 Dinosaure');
    }
}

// --- GESTIONNAIRE D'ÉVÉNEMENTS ---

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    camera.width = canvas.width;
    camera.height = canvas.height;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('keydown', e => {
    const key = e.key.toLowerCase();
    keys[key] = true;

    if (e.key === ' ' && gameState === 'PLAYING') {
        throwBurger();
        e.preventDefault();
    }
    
    // Manger un Taco avec [E]
    if (key === 'e' && gameState === 'PLAYING') {
        eatTaco();
    }

    // Lancer un Dinosaure avec [F]
    if (key === 'f' && gameState === 'PLAYING') {
        throwDinosaur();
    }
});

window.addEventListener('keyup', e => {
    const key = e.key.toLowerCase();
    keys[key] = false;
});

window.addEventListener('contextmenu', e => {
    if (gameState === 'PLAYING') {
        throwBurger();
        e.preventDefault();
    }
});

window.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.worldX = mouse.x + camera.x;
    mouse.worldY = mouse.y + camera.y;
});

window.addEventListener('mousedown', e => {
    if (e.button === 0) {
        mouse.isDown = true;
        if (gameState === 'PLAYING') {
            swingWeapon();
        }
    }
});

window.addEventListener('mouseup', e => {
    if (e.button === 0) {
        mouse.isDown = false;
    }
});

btnStart.addEventListener('click', () => initGame());
btnRestart.addEventListener('click', () => initGame());
btnVictoryRestart.addEventListener('click', () => initGame());

function gameLoop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min((timestamp - lastTime) / 1000, 0.1);
    lastTime = timestamp;

    update(dt);
    draw();

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
