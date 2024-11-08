import generateWorld from "./terrainGeneration.js";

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
};

var terrain = [];

var spriteSheet = new Image();
spriteSheet.src = "../textures.jpg";

var playerText = new Image();
playerText.src = "../player.png";

//*****************************Map Array Initialization******************************

const N = 5;
const MATRIX_LENGTH = Math.pow(2, N) + 1;
console.log("Map size is " + MATRIX_LENGTH + "x" + MATRIX_LENGTH + ".");


terrain = new Array(MATRIX_LENGTH);

for(let i=0;i<terrain.length;i++){
	terrain[i]=new Array(terrain.length).fill(0);
}

terrain = generateWorld(terrain, 1, 3);

function main() {
	if(keys[37]) player.x += 40;
	if(keys[38]) player.y += 40;
	if(keys[39]) player.x -= 40;
	if(keys[40]) player.y -= 40;

	if(window.innerHeight < window.innerWidth) {
		ctx.canvas.height = window.innerHeight;
		ctx.canvas.width = ctx.canvas.height;
	}
	else {
		ctx.canvas.width = window.innerWidth;
		ctx.canvas.height = ctx.canvas.width;
	}

	let block = ctx.canvas.width / 15;

	ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

	for (let y = 0; y < terrain.length; y++) {
		for (let x = 0; x < terrain.length; x++) {
			ctx.drawImage(spriteSheet, terrain[y][x] * 40, 0, 39, 39, y * block + player.x, x * block + player.y, block, block);

			/*ctx.globalCompositeOperation = "darken";
			ctx.fillStyle = "hsl(0, 0%, " + ((terrain[x][y] + 50)) + "%)";
			ctx.fillRect(y * block + player.x, x * block + player.y, block, block);

			ctx.globalCompositeOperation = "source-over";*/
		}
	}

	ctx.drawImage(playerText,ctx.canvas.width/2, ctx.canvas.height/2,block,block);
}
var frame=setInterval(main, 100);