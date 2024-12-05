//#region [Imports]
import randomInRange from "./RandomInRange.js";
import generateWorld from "./TerrainGeneration.js";
import Player from "./Player.js";
import Enemy from "./Enemy.js";
import Bullet from "./Bullet.js";
//#endregion

//#region [Global Variables]
var username, password, key;
var checkCredentials = true;

var pageHue = 60;

var mousePos = {
	x: 0,
	y: 0
};
var canClick = false;

var pDown = false, enterDown = false;

var gameState = 0;

var spriteSheet = new Image();
spriteSheet.src = "../Image/spriteSheet.png";

var terrain;
var player;
var enemies;

var spawnCooldown = 0;
var enemyAttackCooldown = 180;

var playerBullets;
var enemyBullets;

var particles = []; // Particles don't really need to be updated beyond page load.
for(let i = 0; i < 100; i++) particles.push(new Array(randomInRange(0, 511), randomInRange(0, 511)));
//#endregion

//#region Keyboard, Mouse, and Canvas Connection
var canvas = document.getElementById("canvas"), ctx = canvas.getContext("2d");
canvas.addEventListener('mousemove', function(event) { mousePos = getMousePos(canvas, event); }, false);
canvas.addEventListener('click', function() {
	if(canClick) {
		switch(gameState) {
			case 0:
				gameState = 1;
				break;
			case 1:
				terrain = generateWorld(257, 5, 1);
				if(mousePos.x >= 38 && mousePos.x <= 183) player = new Player(1, -4096, -4096);
				if(mousePos.x >= 184 && mousePos.x <= 328) player = new Player(2, -4096, -4096);
				if(mousePos.x >= 329 && mousePos.x <= 474) player = new Player(3, -4096, -4096);
				enemies = [];

				playerBullets = [];
				enemyBullets = [];

				gameState = 2;
				break;
			case 4:
				location.reload();
				break;
			default:
				break;
		}
	}
}, false);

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

function drawMenu() {
	ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
	ctx.imageSmoothingEnabled = false;

	// Draws/Updates particles in the background.
	ctx.fillStyle = "grey";
	for(let i = 0; i < particles.length; i++) {
		ctx.fillRect(particles[i][0], particles[i][1], 1, 1);
		particles[i][1] = particles[i][1] + 1;
		if(particles[i][1] > 511) particles[i][1] = 0;
	}

	ctx.fillStyle = "cyan";
	ctx.font = "64px Jersey20";
	ctx.fillText("PLANET CLEARERS", 52, 256);

	ctx.fillStyle = "grey";
	ctx.font = "20px Jersey20";
	ctx.fillText("--PRESS ENTER TO START--", 162, 300);
}

function drawSelection() {
	ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
	ctx.imageSmoothingEnabled = false;

	// Draws/Updates particles in the background.
	ctx.fillStyle = "#555";
	for(let i = 0; i < particles.length; i++) {
		ctx.fillRect(particles[i][0], particles[i][1], 1, 1);
		particles[i][1] = particles[i][1] + 1;
		if(particles[i][1] > 511) particles[i][1] = 0;
	}

	// Shows which character the mouse is hovering over.
	if(mousePos.x >= 38 && mousePos.x <= 183) ctx.fillRect(38, 0, 145, 512);
	if(mousePos.x >= 184 && mousePos.x <= 328) ctx.fillRect(184, 0, 145, 512);
	if(mousePos.x >= 329 && mousePos.x <= 474) ctx.fillRect(329, 0, 145, 512);

	//#region Selection Table
	ctx.strokeStyle = "orange";

	ctx.beginPath();
	ctx.moveTo(38, 0);
	ctx.lineTo(38, 512);

	ctx.moveTo(184, 0);
	ctx.lineTo(184, 512);

	ctx.moveTo(329, 0);
	ctx.lineTo(329, 512);

	ctx.moveTo(474, 0);
	ctx.lineTo(474, 512);

	ctx.moveTo(39, 241);
	ctx.lineTo(473, 241);

	ctx.moveTo(39, 271);
	ctx.lineTo(473, 271);

	ctx.moveTo(39, 301);
	ctx.lineTo(473, 301);

	ctx.moveTo(39, 331);
	ctx.lineTo(473, 331);
	ctx.stroke();
	//#endregion

	//#region Alien
	ctx.drawImage(spriteSheet, 48, 0, 16, 16, 39, 64, 144, 144);

	ctx.fillStyle = "cyan";
	ctx.font = "32px Jersey20";
	ctx.fillText("ALIEN", 78, 236);
	ctx.fillText("SPEED: 0.5", 50, 266);
	ctx.fillText("DAMAGE: 1.0", 42, 296);
	ctx.fillText("SCORE: x1.5", 43, 326);

	ctx.font = "20px Jersey20";
	ctx.fillText("Shoots a circle of", 40, 356);
	ctx.fillText("low power bullets", 40, 376);
	ctx.fillText("in all directions.", 40, 396);
	//#endregion

	//#region Marine
	ctx.drawImage(spriteSheet, 0, 16, 16, 16, 185, 64, 144, 144);

	ctx.fillStyle = "white";
	ctx.font = "32px Jersey20";
	ctx.fillText("MARINE", 215, 236);
	ctx.fillText("SPEED: 1.0", 196, 266);
	ctx.fillText("DAMAGE: 2.0", 185, 296);
	ctx.fillText("SCORE: x1.0", 189, 326);

	ctx.font = "20px Jersey20";
	ctx.fillText("Shoots a powerful", 186, 356);
	ctx.fillText("bullet that pierces", 186, 376);
	ctx.fillText("multiple enemies.", 186, 396);
	//#endregion

	//#region Rabbit
	ctx.drawImage(spriteSheet, 0, 32, 16, 16, 330, 64, 144, 144);

	ctx.fillStyle = "yellow";
	ctx.font = "32px Jersey20";
	ctx.fillText("RABBIT", 362, 236);
	ctx.fillText("SPEED: 1.5", 341, 266);
	ctx.fillText("DAMAGE: 2.0", 330, 296);
	ctx.fillText("SCORE: x2.0", 334, 326);

	ctx.font = "20px Jersey20";
	ctx.fillText("Uses a low range", 331, 356);
	ctx.fillText("melee attack.", 331, 376);
	//#endregion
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

function drawScoreLevel() {
	ctx.fillStyle = "black";
	ctx.font = "32px Jersey20";
	ctx.fillText("Score: " + player.score + " Level: " + player.level, 12, 82);

	ctx.fillStyle = "white";
	ctx.font = "32px Jersey20";
	ctx.fillText("Score: " + player.score + " Level: " + player.level, 10, 80);
}

function drawPause() {
	ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
	ctx.imageSmoothingEnabled = false;

	ctx.fillStyle = "white";
	ctx.fillRect(128, 128, 64, 256);
	ctx.fillRect(320, 128, 64, 256);
}

function drawGameOver() {
	ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
	ctx.imageSmoothingEnabled = false;

	ctx.fillStyle = "red";
	ctx.font = "64px Jersey20";
	ctx.fillText("GAME OVER", 126, 256);

	ctx.fillStyle = "grey";
	ctx.font = "20px Jersey20";
	ctx.fillText("--PRESS ENTER TO THE MENU--", 140, 300);
}

function newInstance(authorization) {
	var user = {
		"id": 0,
		"username": document.getElementById("username").value,
		"password": document.getElementById("password").value,
		"alien_score": 0,
		"marine_score": 0,
		"rabbit_score": 0
	}
	var xmlHttp = new XMLHttpRequest();
	xmlHttp.open("POST", "http://localhost:8080/game/createInstance", true);
	xmlHttp.setRequestHeader("Authorization", "Basic " + btoa(authorization));
	xmlHttp.setRequestHeader("Content-Type", "application/json");
	xmlHttp.send(JSON.stringify(user));
	xmlHttp.onreadystatechange = function () {
		if (this.readyState === XMLHttpRequest.DONE && this.status === 200) {
			//Also gets the game started.
			key = this.responseText;
			setInterval(main, 17);
		}
	}
}

function canSpawn() {
	var response;

	var xmlHttp = new XMLHttpRequest();
	xmlHttp.open("GET", "http://localhost:8080/game/newEnemy/" + key, true);
	xmlHttp.setRequestHeader("Authorization", "Basic " + btoa(username + ":" + password));
	xmlHttp.setRequestHeader("Content-Type", "application/json");
	xmlHttp.send();
	xmlHttp.onreadystatechange = function () {
		if (this.readyState === XMLHttpRequest.DONE && this.status === 200) {
			response = this.responseText;
			console.log(response);
			
			if(this.responseText == "true") {
				console.log("Spawned");
				var num = 0;
				enemies.forEach(enemy => { if(enemy.type == 3) num++; });
				
				if(enemies.length < 10) {
					var max = (num > 1) ? 2 : 3;
					//Enemies spawn distantly in a circle around the player's current position, making their appearance seem more natural.
					enemies.push(new Enemy(randomInRange(1, max), player.x + 600 * Math.sin(randomInRange(1, 360)), player.y + 600 * Math.cos(randomInRange(1, 360))));
				}
			}
		}
	}
}

function killedEnemy(enemyType) {
	var xmlHttp = new XMLHttpRequest();
	xmlHttp.open("GET", "http://localhost:8080/game/killedEnemy/" + key + "/" + enemyType + "/" + player.type, true);
	xmlHttp.setRequestHeader("Authorization", "Basic " + btoa(username + ":" + password));
	xmlHttp.setRequestHeader("Content-Type", "application/json");
	xmlHttp.send();
	xmlHttp.onreadystatechange = function () {
		if (this.readyState === XMLHttpRequest.DONE && this.status === 200) {
			var updatedInfo = JSON.parse(this.responseText);

			player.score = updatedInfo[0];
			player.exp = updatedInfo[1];
			player.level = updatedInfo[2];
		}
	}
}

function gameOver() {
	var xmlHttp = new XMLHttpRequest();
	xmlHttp.open("GET", "http://localhost:8080/game/gameOver/" + key + "/" + player.type, true);
	xmlHttp.setRequestHeader("Authorization", "Basic " + btoa(username + ":" + password));
	xmlHttp.setRequestHeader("Content-Type", "application/json");
	xmlHttp.send();
	xmlHttp.onreadystatechange = function () {
		if (this.readyState === XMLHttpRequest.DONE && this.status === 200) gameState = 4;
	}
}
//#endregion

//#region Main
function main() {
	if(checkCredentials) {
		username = document.getElementById("username").value;
		password = document.getElementById("password").value;
		checkCredentials = false;
	}

	switch(gameState) {
		case 0: // Main menu
			canClick = true;
			drawMenu();
			if(!keys[13]) enterDown = false;
			if(keys[13] && !enterDown) {
				enterDown = true;
				gameState = 1;
			}
			break;
		case 1: // Selection screen
			drawSelection();
			break;
		case 2: // Game
			ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
			ctx.imageSmoothingEnabled = false;

			let block = ctx.canvas.width / 16;

			//#region Terrain Draw Calls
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

			//#region Player Manager
			player.update(keys, ctx, spriteSheet, block);

			player.currentCooldown--;

			if(player.currentCooldown <= 0) {
				// Calculates distance between the player and mouse.
				let xDist = 256 - mousePos.x;
				let yDist = 256 - mousePos.y;
				let dist = Math.sqrt(Math.pow(xDist, 2) + Math.pow(yDist, 2));

				// Creates a new bullet, using the before mentioned distance calculation to determine velocity.
				playerBullets.push(new Bullet(1, -player.x + 256, -player.y + 256, 10 * (-xDist / dist), 10 * (-yDist / dist)));
				if(playerBullets.length > 100) playerBullets.shift(); // Ensures the bullet count doesn't become absurd.

				player.currentCooldown = player.cooldown;
			}

			playerBullets.forEach(bullet => {
				if(bullet.type != 0) {
					bullet.momentumUpdate();

					enemies.forEach(enemy => {
						if(Math.abs((player.x + bullet.x) - (player.x - enemy.x + 256)) < 16 &&
						   Math.abs((player.y + bullet.y) - (player.y - enemy.y + 256)) < 16) {
							if(player.type != 2) bullet.type = 0;
							enemy.health--;
						}
					});

					ctx.drawImage(spriteSheet, 0, 48, 16, 16, player.x + bullet.x, player.y + bullet.y, block, block);
				}
			});
			//endregion

			//#region Enemy Manager
			// Site returns to default hue right before the check to ensure the site doesn't flicker.
			document.documentElement.style.setProperty("--hue", pageHue);

			// Checks to see if any enemies are dead.
			for(let i = 0; i < enemies.length; i++) {
				if(enemies[i].health <= 0) {
					killedEnemy(enemies[i].type);
					enemies.splice(i, 1);
				}
			}

			spawnCooldown++;

			if(spawnCooldown >= 10) {
				canSpawn();
				spawnCooldown = 0;
			}

			// Check for collisions between different enemies before anything else to avoid lopsided calculations.
			enemies.forEach(enemy => { enemies.forEach(compEnemy => { enemy.allyCollide(compEnemy); }); });

			enemyAttackCooldown--;
			enemies.forEach(enemy => {
				enemy.momentumUpdate(player.x, player.y);

				// Enemy will only be rendered and checked if it is on screen.
				if(Math.abs(player.x - enemy.x) < 512 && Math.abs(player.y - enemy.y) < 512) {
					enemy.textureUpdate(ctx, spriteSheet, player, block);

					if(enemy.type == 3 && enemyAttackCooldown <= 0) {
						var x = -enemy.x + 248;
						var y = -enemy.y + 248;

						enemyBullets.push(new Bullet(1, x, y,  1,  1));
						enemyBullets.push(new Bullet(1, x, y, -1,  1));
						enemyBullets.push(new Bullet(1, x, y,  1, -1));
						enemyBullets.push(new Bullet(1, x, y, -1, -1));

						if(enemyBullets.length > 100) enemyBullets.shift(); // Ensures the bullet count doesn't become absurd.
						enemyAttackCooldown = 180;
					}

					if(Math.abs(player.x - enemy.x) < 16 && Math.abs(player.y - enemy.y) < 16) {
						document.documentElement.style.setProperty("--hue", 0); // Site turns red when player is hurt.
						player.health--;
					}
				}
			});

			enemyBullets.forEach(bullet => {
				if(bullet.type != 0) {
					bullet.momentumUpdate();

					// Bullet collisions for the player are rather wonky. They check based on the player's canvas position.
					if(Math.abs(256 - (player.x + bullet.x)) < 16 && Math.abs(256 - (player.y + bullet.y)) < 16) {
						bullet.type = 0;
						player.health-= 100;
					}

					ctx.drawImage(spriteSheet, 16, 48, 16, 16, player.x + bullet.x, player.y + bullet.y, block, block);
				}
			});
			//#endregion

			if(player.health <= 0) gameOver();
			if(!keys[80]) enterDown = false;
			if(keys[80] && !enterDown) {
				enterDown = true;
				gameState = 3;
			}

			drawHealthBar();
			drawExpBar();
			drawScoreLevel();
			break;
		case 3: // Pause
			drawPause();
			if(!keys[80]) pDown = false;
			if(keys[80] && !pDown) {
				pDown = true;
				gameState = 2;
			}
			break;
		case 4: // Game over
			drawGameOver();
			if(!keys[13]) enterDown = false;
			if(keys[13] && !enterDown) {
				enterDown = true;
				location.reload();
			}
			break;
	}
}

export default newInstance;
//#endregion