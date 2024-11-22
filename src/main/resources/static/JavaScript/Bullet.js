class Bullet {
    //#region Constructor [ #AA880022 ]
    constructor(type, x, y, movX, movY) {
        this.type = type; // Defines the bullet type (0 : Dead, 1 : Player, 2 : Enemy).

        this.x = x; // Bullet X coordinate. Independent from canvas position.
        this.y = y; // Bullet Y coordinate. Independent from canvas position.

        this.movX = movX; // Enemy X velocity; controls bullet speed.
        this.movY = movY; // Enemy Y velocity; controls bullet speed.
    }
    //#endregion

    //#region Methods [ #00AA5522 ]
    //#region Momentum Update [ #00AA5533 ]
    momentumUpdate() {
        // Relatively simple stuff.
        this.x += this.movX;
		this.y += this.movY;
    }
    //#endregion

    //#region Enemy Collision Check [ #00AA5533 ]
    enemyCollide(player, enemies) {
        var indexHit = 0; // Keeps track of the current enemy index.

		for(let i = 0; i < enemies.length; i++) {
            // Checks to see if the bullet is from a player and close enough to hit the enemy.
			if(Math.abs((player.x + this.x) - (player.x - enemies[i].x + 256)) < 16 &&
               Math.abs((player.y + this.y) - (player.y - enemies[i].y + 256)) < 16 &&
               this.type == 1) {
                this.type = 0;
				break; // Current index value will be the enemy hit.
            }

			indexHit++;
		}

        return indexHit;
    }
    //#endregion

    //TODO:Add logic for enemy projectiles.
    //#endregion
}

export default Bullet;