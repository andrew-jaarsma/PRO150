//#region Imports [ #11112244 ]
import randomInRange from "./RandomInRange.js";
//#endregion
class Enemy {
    //#region Constructor [ #AA880022 ]
    constructor(type, x, y) {
        this.type = type; // Defines the enemy type (1 : Grub, 2 : Infantry, 3 : Tank).

        this.x = x; // Enemy X coordinate. Independent from canvas position.
        this.y = y; // Enemy Y coordinate. Independent from canvas position.
        this.movX = 0; // Enemy X velocity. Controls enemy speed and gives weight to changes in direction.
        this.movY = 0; // Enemy Y velocity. Controls enemy speed and gives weight to changes in direction.

        //#region Enemy Health [ #AA880033 ]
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

        this.spriteX = 0; // All enemy sprites are along the same Y coordinates. Only X coordinates have to be considered.
        this.flip = false; // Enemy sprites only face one direction. This keeps track of if the image needs to be flipped.
    }
    //#endregion

    //#region Methods [ #00AA5522 ]
    //#region Ally Collision [ #00AA5533 ]
    allyCollide(compEnemy) {
        if(this != compEnemy) {
            if(Math.abs(this.x - compEnemy.x) < 16 && Math.abs(this.y - compEnemy.y) < 16) {
                //TODO:Make these position updates happen after all the comparisons are made between the enemies.
                if(this.x < compEnemy.x) this.x -= 2;
                else this.x += 2;

                if(this.y < compEnemy.y) this.y -= 2;
                else this.y += 2;
            }
        }
    }
    //#endregion

    //#region Ally Collision [ #00AA5533 ]
    momentumUpdate(playerX, playerY, speedDivisor) {
        //#region Flip Conditionals [ #00AA5544 ]
        if(playerX > this.x) {
            if(this.movX < 1) this.movX++;
            this.flip = false;
        }
		if(playerX < this.x) {
            if(this.movX > -1) this.movX--;
            this.flip = true;
        }
        //#endregion

        //TODO:Replace with distance-based movement which modifies maximum velocity.
        if(playerY > this.y) if(this.movY < 1) this.movY++;
		if(playerY < this.y) if(this.movY > -1) this.movY--;

        // Normal velocity is far too fast, so it is divided (8-12 is a good speedDivisor, currently 10).
        this.x += this.movX / speedDivisor;
		this.y += this.movY / speedDivisor;

        // Adds random changes in velocity to make the enemies more jittery and insect-like.
        this.movX += randomInRange(-1, 1);
		this.movY += randomInRange(-1, 1);

        //TODO:Add specialized AI depending on enemy type.
    }
    //#endregion

    //#region Ally Collision [ #00AA5533 ]
    textureUpdate(ctx, spriteSheet, player, block) {
        //#region Sprite Updates [ #00AA5544 ]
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
        //#endregion
    }
    //#endregion
    //#endregion
}

export default Enemy;