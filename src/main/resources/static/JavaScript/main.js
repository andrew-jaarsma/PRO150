import generateWorld from "./terrainGeneration.js";
import Enemy from "./Enemy.js";

//region Keyboard and Canvas Connection
var canvas = document.getElementById("canvas"), ctx = canvas.getContext("2d");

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
//endregion

var player = {
	x: 0,
	y: 0,
	textureX: 48,
	textureY: 0
};

var enemies = [];

for(let i = 0; i < 10; i++) enemies.push(new Enemy(2, 75, 75, 0, 0));

var terrain = [];

var spriteSheet = new Image();
spriteSheet.src = "../Image/spriteSheet.png";

//*****************************Map Array Initialization******************************


const N = 6;
const MATRIX_LENGTH = Math.pow(2, N) + 1;
console.log("Map size is " + MATRIX_LENGTH + "x" + MATRIX_LENGTH + ".");


terrain = new Array(MATRIX_LENGTH);

for(let i=0;i<terrain.length;i++) {
	terrain[i]=new Array(terrain.length).fill(0);
}

terrain = generateWorld(terrain, 5, 1);

function main() {
	if(window.innerHeight < window.innerWidth) {
		ctx.canvas.height = window.innerHeight;
		ctx.canvas.width = ctx.canvas.height;
	}
	else {
		ctx.canvas.width = window.innerWidth;
		ctx.canvas.height = ctx.canvas.width;
	}

	ctx.imageSmoothingEnabled = false;

	let block = ctx.canvas.width / 32;

	ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

	for (let y = 0; y < terrain.length; y++) {
		for (let x = 0; x < terrain.length; x++) {
			ctx.drawImage(spriteSheet, terrain[y][x] * 16, 0, 16, 16, y * block + player.x, x * block + player.y, block, block);

			/*ctx.globalCompositeOperation = "darken";
			ctx.fillStyle = "hsl(0, 0%, " + ((terrain[x][y] + 50)) + "%)";
			ctx.fillRect(y * block + player.x, x * block + player.y, block, block);

			ctx.globalCompositeOperation = "source-over";*/
		}
	}

	if(keys[37]) {
		player.x += 5;
		player.textureX = 80;
	}
	if(keys[38]) {
		player.y += 5;
		player.textureX = 64;
	}
	if(keys[39]) {
		player.x -= 5;
		player.textureX = 80;
	}
	if(keys[40]) {
		player.y -= 5;
		player.textureX = 48;
	}

	ctx.drawImage(spriteSheet, player.textureX, player.textureY, 16, 16, ctx.canvas.width / 2, ctx.canvas.height / 2, block, block);

	enemies.forEach(enemy => {
		enemy.momentumUpdate(player.x, player.y, 10);

		enemies.forEach(comp => {
			if(enemy != comp) {
				if(Math.abs(enemy.x - comp.x) < 16) {
					if(enemy.x < comp.x) enemy.x -= 2;
					else enemy.x += 2;
				}

				if(Math.abs(enemy.y - comp.y) < 16) {
					if(enemy.y < comp.y) enemy.y -= 2;
					else enemy.y += 2;
				}
			}
		});
	
		if(enemy.textureX == 16) enemy.textureX = 32;
		else enemy.textureX = 16;
	
		ctx.drawImage(spriteSheet, enemy.textureX, 64, 16, 16, player.x - enemy.x + ctx.canvas.width / 2, player.y - enemy.y + ctx.canvas.height / 2, block, block);
	});
	
	/*
	// move to x + img's width
    ctx.translate(x+img.width,y);

    // scaleX by -1; this "trick" flips horizontally
    ctx.scale(-1,1);
    
    // draw the img
    // no need for x,y since we've already translated
    ctx.drawImage(img,0,0);
    
    // always clean up -- reset transformations to default
    ctx.setTransform(1,0,0,1,0,0);
	*/
}
var frame=setInterval(main, 10);