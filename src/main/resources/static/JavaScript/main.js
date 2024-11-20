//#region Import [ rgba(255, 255, 100, 0.1) ]
import randomInRange from "./RandomInRange.js";
import generateWorld from "./terrainGeneration.js";
import Player from "./Player.js";
import Enemy from "./Enemy.js";
import Bullet from "./Bullet.js";
//#endregion

//#region Variables [ rgba(255, 100, 100, 0.1) ]
var pageHue = 260;

var mousePos = {
	x: 0,
	y: 0
};

var spriteSheet = new Image();
spriteSheet.src = "../Image/spriteSheet.png";

var terrain = generateWorld(257, 5, 1);

var player = new Player(1, 0, 0, 48, 0, false, 512, 1, 120);
var enemies = [];
var spawnCooldown = 300;
var currentSpawnCooldown = spawnCooldown;

var bullets = [];
//#endregion

//#region Keyboard and Canvas Connection
var canvas = document.getElementById("canvas"), ctx = canvas.getContext("2d");

canvas.addEventListener('mousemove',
	function(event) { mousePos = getMousePos(canvas, event); }, false
);

var keys = [];
document.body.addEventListener("keydown",
	function(e) {
		keys[e.keyCode] = true;
	}
);
document.body.addEventListener("keyup",
	function(e) {
		keys[e.keyCode] = false;
	}
);
//#endregion

//#region Functions
function getMousePos(canvas, evt) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: evt.clientX - rect.left,
      y: evt.clientY - rect.top
    };
}

function drawHealthBar() {
	// Background
	ctx.fillStyle = "#300";
	ctx.fillRect(0, 0, 512, 10);

	ctx.fillStyle = "#500";
	ctx.fillRect(0, 10, 512, 12);

	ctx.fillStyle = "#700";
	ctx.fillRect(0, 22, 512, 10);

	// Foreground
	ctx.fillStyle = "#F00";
	ctx.fillRect(0, 0, player.health, 10);

	ctx.fillStyle = "#D00";
	ctx.fillRect(0, 10, player.health, 12);

	ctx.fillStyle = "#B00";
	ctx.fillRect(0, 22, player.health, 10);

	// Border
	ctx.fillStyle = "black";
	ctx.fillRect(0, 0, 512, 2);
	ctx.fillRect(0, 30, 512, 2);

	ctx.fillRect(0, 0, 2, 32);
	ctx.fillRect(510, 0, 2, 32);
}
//#endregion

//#region Main
function main() {
	//#region Enemy Spawn Manager
	if(currentSpawnCooldown <= 0) {
		if(enemies.length < 100) {
			enemies.push(new Enemy(randomInRange(1, 3), 600 * Math.sin(randomInRange(1, 360)), 600 * Math.cos(randomInRange(1, 360)), 0, 0, false));
		}

		currentSpawnCooldown = spawnCooldown;
	}
	currentSpawnCooldown--;
	//#endregion

	//#region Player Bullet Manager
	if(player.currentCooldown <= 0) {
		let xDist = 256 - mousePos.x;
		let yDist = 256 - mousePos.y;

		let dist = Math.sqrt(Math.pow(xDist, 2) + Math.pow(yDist, 2));

		bullets.push(new Bullet(0, -player.x + 256, -player.y + 256, 10 * (-xDist / dist), 10 * (-yDist / dist)));

		player.currentCooldown = player.cooldown;
	}
	player.currentCooldown--;
	//#endregion

	//#region Draw Calls
	ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

	let block = ctx.canvas.width / 16;

	ctx.imageSmoothingEnabled = false;

	for (let x = 0; x < terrain.length; x++) {
		for (let y = 0; y < terrain.length; y++) {
			let xPos = x * block + player.x;
			let yPos = y * block + player.y;

			// Reduces draw calls by only rendering tiles near the player.
			if(xPos > -32 && xPos < 1024 && yPos > -32 && yPos < 1024) {
				ctx.drawImage(spriteSheet, terrain[y][x] * 16, 0, 16, 16, xPos, yPos, block, block);
			}
		}
	}
	//#endregion

	//#region Player Updates
	if(keys[65]) {
		player.x += 5;
		player.textureX = 80;
	}
	if(keys[87]) {
		player.y += 5;
		player.textureX = 64;
	}
	if(keys[68]) {
		player.x -= 5;
		player.textureX = 80;
	}
	if(keys[83]) {
		player.y -= 5;
		player.textureX = 48;
	}

	ctx.drawImage(spriteSheet, player.textureX, player.textureY, 16, 16, 256, 256, block, block);
	//#endregion

	//#region Enemy Updates & Site Reactions
	document.documentElement.style.setProperty("--hue", pageHue);

	enemies.forEach(enemy => {
		enemy.momentumUpdate(player.x, player.y, 10);
		enemies.forEach(compEnemy => { enemy.allyCollide(compEnemy); });

		enemy.textureUpdate(ctx, spriteSheet, player, block);

		if(Math.abs(player.x - enemy.x) < 16 && Math.abs(player.y - enemy.y) < 16) {
			document.documentElement.style.setProperty("--hue", 0);
			player.health--;
		}
	});
	//#endregion

	//#region Bullet Updates
	bullets.forEach(bullet => {
		bullet.x += bullet.movX;
		bullet.y += bullet.movY;
		ctx.drawImage(spriteSheet, 0, 48, 16, 16, player.x + bullet.x, player.y + bullet.y, block, block);

		var indexHit = 0;
		var isDead = false;

		for(let i = 0; i < enemies.length; i++) {
			if(Math.abs((player.x + bullet.x) - (player.x - enemies[i].x + 256)) < 16 && Math.abs((player.y + bullet.y) - (player.y - enemies[i].y + 256)) < 16) {

				enemies[i].health--;
				if(enemies[i].health <= 0) isDead = true;
				break;
            }

			indexHit++;
		}

		if(isDead) {
			player.score += 10;
			enemies.splice(indexHit, 1);
		}
	});
	//#endregion

	//#region Misc
	if(bullets.length > 100) {
		bullets.shift();
	}

	drawHealthBar();

	ctx.fillStyle = "black";
	ctx.font = "50px Jersey20";
	ctx.fontSize 
	ctx.fillText("Score: " + player.score, 12, 82);

	ctx.fillStyle = "white";
	ctx.font = "50px Jersey20";
	ctx.fillText("Score: " + player.score, 10, 80);
	//#endregion
}

setInterval(main, 17);
//#endregion