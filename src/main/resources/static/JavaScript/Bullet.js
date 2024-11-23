class Bullet {
    //#region [Constructors]
    constructor(type, x, y, movX, movY) {
        this.type = type; // Defines the bullet type (0 : Dead, 1 : Player, 2 : Enemy).

        this.x = x; // Bullet X coordinate. Independent from canvas position.
        this.y = y; // Bullet Y coordinate. Independent from canvas position.

        this.movX = movX; // Enemy X velocity; controls bullet speed.
        this.movY = movY; // Enemy Y velocity; controls bullet speed.
    }
    //#endregion

    //#region [Methods]
    momentumUpdate() {
        // Relatively simple stuff.
        this.x += this.movX;
        this.y += this.movY;
    }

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

    playerCollide(player) {
        // Bullet collisions for the player are rather wonky. They check based on the player's canvas position.
        if(Math.abs(256 - (player.x + this.x)) < 16 && Math.abs(256 - (player.y + this.y)) < 16 && this.type == 2) {
            player.health--;
        }
    }
    //#endregion
}

export default Bullet;