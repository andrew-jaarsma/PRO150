//#region [Imports]
import randomInRange from "./RandomInRange.js";
//#endregion

class Enemy {
    //#region [Constructors]
    constructor(type, x, y) {
        this.type = type; // Defines the enemy type (1 : Grub, 2 : Infantry, 3 : Tank).

        this.x = x; // Enemy X coordinate. Independent from canvas position.
        this.y = y; // Enemy Y coordinate. Independent from canvas position.

        // Used to calculate the effects of all ally interactions without getting rid of the initial position.
        this.futureX = x;
        this.futureY = y;

        this.movX = 0; // Enemy X velocity. Controls enemy speed and gives weight to changes in direction.
        this.movY = 0; // Enemy Y velocity. Controls enemy speed and gives weight to changes in direction.

        //#region Enemy Health [ rgba(20, 40, 20, 0.3) ]
        // Base enemy health is determined by enemy type. Will increase over time due to modifiers.
        switch(this.type) {
            case 1:
                this.health = 1;
                break;
            case 2:
                this.health = 3;
                break;
            case 3:
                this.health = 5;
                break;
        }
        //#endregion

        this.spriteX = 0;  // All enemy sprites are along the same Y coordinates. Only X coordinates have to be considered.
        this.flip = false; // Enemy sprites only face one direction. This keeps track of if the image needs to be flipped.
    }
    //#endregion

    //#region [Methods]
    allyCollide(compEnemy) {
        if(this != compEnemy) {
            if(Math.abs(this.x - compEnemy.x) < 32 && Math.abs(this.y - compEnemy.y) < 32) {
                // Only future coordinates are changed by this function.
                // This ensures that ally collisions are all using the initial x,y coordinates.
                if(this.x < compEnemy.x) this.futureX -= 2;
                else this.futureX += 2;

                if(this.y < compEnemy.y) this.futureY -= 2;
                else this.futureY += 2;
            }
        }
    }

    momentumUpdate(playerX, playerY) {
        // Updates x,y coordinates with the new calculated position based on ally positions.
        this.x = this.futureX;
        this.y = this.futureY;

        // Calculates the distance between the enemy and the player.
        let xDist = playerX - this.x;
        let yDist = playerY - this.y;
        let dist = Math.sqrt(Math.pow(xDist, 2) + Math.pow(yDist, 2));

        let speedMultiplier = 2;

        // Changes enemy behavior based on type.
        switch(this.type) {
            case 1:
                speedMultiplier /= 4;
                break;
            case 2:
                if(randomInRange(1, 10) == 1) {
                    // Adds random changes in velocity to make the enemies more jittery and insect-like.
                    this.movX += randomInRange(-1, 1);
                    this.movY += randomInRange(-1, 1);
                }
                break;
            case 3:
                speedMultiplier /= 2;
                break;
        }

        // Updates velocity slowly to give weight to the enemies.
        if(this.movX < speedMultiplier * (xDist / dist)) this.movX += 0.1;
        else this.movX -= 0.1;

        if(this.movY < speedMultiplier * (yDist / dist)) this.movY += 0.1;
        else this.movY -= 0.1;

        // Checks to see if the images needs to be flipped.
        if(playerX > this.x) this.flip = false;
        if(playerX < this.x) this.flip = true;

        this.x += this.movX;
        this.y += this.movY;

        this.futureX = this.x;
        this.futureY = this.y;
    }

    textureUpdate(ctx, spriteSheet, player, block) {
        // Changes between 2 sprites with different wing positions to make it appear like it's rapidly flapping.
        if(this.type == 2) {
            if(this.spriteX == 16) this.spriteX = 32;
            else this.spriteX = 16;
        }
        else if(this.type == 3) {
            if(this.spriteX == 48) this.spriteX = 64;
            else this.spriteX = 48;
        }

        if(this.flip) {
            // Changes the player position slightly to prepare for the flip.
            ctx.translate(player.x - this.x + 256 + 16, player.y - this.y + 256);
            ctx.scale(-1,1); // Flips the sprite. Should be centered in the screen.
            // Since the sprite has already been moved, the xy coordinates are 0.
            ctx.drawImage(spriteSheet, this.spriteX, 64, 16, 16, 0, 0, block, block);
            ctx.setTransform(1,0,0,1,0,0); // Resets the transform to keep the operation contained.
        }
        else ctx.drawImage(spriteSheet, this.spriteX, 64, 16, 16, player.x - this.x + 256, player.y - this.y + 256, block, block);
    }
    //#endregion
}

export default Enemy;