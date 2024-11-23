//#region [Imports]
import randomInRange from "./RandomInRange.js";
import generateWorld from "./TerrainGeneration.js";
import Player from "./Player.js";
import Enemy from "./Enemy.js";
import Bullet from "./Bullet.js";
//#endregion

//#region [Global Variables]
var pageHue = 60;

var mousePos = {
	x: 0,
	y: 0
};

var spriteSheet = new Image();
spriteSheet.src = "../Image/spriteSheet.png";

var terrain = generateWorld(257, 5, 1);

var player = new Player(1, 0, 0);
player.level = 0;
player.exp = 0;

var enemies = [];
var spawnCooldown = 60;
var currentSpawnCooldown = spawnCooldown;

var bullets = [];
//#endregion

//#region Keyboard and Canvas Connection
var canvas = document.getElementById("canvas"), ctx = canvas.getContext("2d");
canvas.addEventListener('mousemove', function(event) { mousePos = getMousePos(canvas, event); }, false);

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

//#region [Functions]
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

	ctx.fillStyle = "black";
	ctx.font = "32px Jersey20";
	ctx.fillText(player.health, 6, 27);

	ctx.fillStyle = "white";
	ctx.font = "32px Jersey20";
	ctx.fillText(player.health, 4, 25);
}

function drawExpBar() {
	// Background
	ctx.fillStyle = "#003";
	ctx.fillRect(0, 32, 512, 6);

	ctx.fillStyle = "#005";
	ctx.fillRect(0, 38, 512, 8);

	ctx.fillStyle = "#007";
	ctx.fillRect(0, 46, 512, 6);

	// Foreground
	ctx.fillStyle = "#00F";
	ctx.fillRect(0, 32, player.exp, 8);

	ctx.fillStyle = "#00D";
	ctx.fillRect(0, 38, player.exp, 8);

	ctx.fillStyle = "#00B";
	ctx.fillRect(0, 46, player.exp, 6);

	// Border
	ctx.fillStyle = "black";
	ctx.fillRect(0, 32, 512, 2);
	ctx.fillRect(0, 52, 512, 2);

	ctx.fillRect(0, 32, 2, 20);
	ctx.fillRect(510, 32, 2, 20);

	// EXP
	ctx.fillStyle = "black";
	ctx.font = "20px Jersey20";
	ctx.fillText(player.exp, 6, 50);

	ctx.fillStyle = "white";
	ctx.font = "20px Jersey20";
	ctx.fillText(player.exp, 4, 48);
}
//#endregion

//#region Main
function main() {
	//#region Enemy Spawn Manager
	if(currentSpawnCooldown <= 0) {
		var num = 0;

		enemies.forEach(enemy => {
			if(enemy.type == 3) {
				if(Math.abs(player.x - enemy.x) < 512 && Math.abs(player.y - enemy.y) < 512) {
					var x = -enemy.x + 248;
					var y = -enemy.y + 248;
					bullets.push(new Bullet(2, x, y,  1,  1));
					bullets.push(new Bullet(2, x, y, -1,  1));
					bullets.push(new Bullet(2, x, y,  1, -1));
					bullets.push(new Bullet(2, x, y, -1, -1));
				}
				num++;
			}
		});
		
		if(enemies.length < 10) {
			var max = 3;
			if(num > 1) max = 2;
			enemies.push(new Enemy(randomInRange(1, max), 600 * Math.sin(randomInRange(1, 360)), 600 * Math.cos(randomInRange(1, 360))));
			console.log(enemies[enemies.length - 1]);
		}

		if(spawnCooldown >= 120) spawnCooldown -= 30;
		currentSpawnCooldown = spawnCooldown;
	}
	currentSpawnCooldown--;
	//#endregion

	//#region Player Bullet Manager
	if(player.currentCooldown <= 0) {
		let xDist = 256 - mousePos.x;
		let yDist = 256 - mousePos.y;

		let dist = Math.sqrt(Math.pow(xDist, 2) + Math.pow(yDist, 2));

		bullets.push(new Bullet(1, -player.x + 256, -player.y + 256, 10 * (-xDist / dist), 10 * (-yDist / dist)));

		if(bullets.length > 200) {
			bullets.shift();
		}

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
			if(xPos > -32 && xPos < 1024 && yPos > 0 && yPos < 1024) {
				ctx.drawImage(spriteSheet, terrain[y][x] * 16, 0, 16, 16, xPos, yPos, block, block);
			}
		}
	}
	//#endregion

	//#region Player Updates
	player.update(keys, ctx, spriteSheet, block);
	//#endregion

	//#region Enemy Updates & Site Reactions

	// Site returns to default hue right before the check to ensure the site doesn't flicker.
	document.documentElement.style.setProperty("--hue", pageHue);

	enemies.forEach(enemy => {
		enemies.forEach(compEnemy => { enemy.allyCollide(compEnemy); });
	});

	enemies.forEach(enemy => {
		enemy.momentumUpdate(player.x, player.y);

		// Enemy will only be rendered and checked for attacks if it is on screen.
		if(Math.abs(player.x - enemy.x) < 512 && Math.abs(player.y - enemy.y) < 512) {
			enemy.textureUpdate(ctx, spriteSheet, player, block);

			if(Math.abs(player.x - enemy.x) < 16 && Math.abs(player.y - enemy.y) < 16) {
				// Site turns red when player is hurt.
				document.documentElement.style.setProperty("--hue", 0);
				player.health--;
			}
		}
	});
	//#endregion

	//#region Bullet Updates
	bullets.forEach(bullet => {
		if(bullet.type != 0) {
			bullet.momentumUpdate();
			bullet.playerCollide(player);
			var indexHit = bullet.enemyCollide(player, enemies);

			if(enemies[indexHit] != null) {
				enemies[indexHit].health--;
				if(enemies[indexHit].health <= 0) {
					enemies.splice(indexHit, 1);

					player.score += 10;
					player.exp += spawnCooldown;
					console.log(player.exp);
					if(player.exp >= 512) {
						player.level++;
						player.exp -= 512;
					}
					
				}
			}
			
			if(bullet.type == 1) ctx.drawImage(spriteSheet, 0, 48, 16, 16, player.x + bullet.x, player.y + bullet.y, block, block);
			if(bullet.type == 2) ctx.drawImage(spriteSheet, 16, 48, 16, 16, player.x + bullet.x, player.y + bullet.y, block, block);
		}
	});
	//#endregion

	//#region Misc
	drawHealthBar();
	drawExpBar();

	ctx.fillStyle = "black";
	ctx.font = "32px Jersey20";
	ctx.fillText("Score: " + player.score + " Level: " + player.level, 12, 82);

	ctx.fillStyle = "white";
	ctx.font = "32px Jersey20";
	ctx.fillText("Score: " + player.score + " Level: " + player.level, 10, 80);
	//#endregion
}

export default main;
//#endregion