import randomInRange from "./RandomInRange.js";

class Enemy {
    constructor(type, x, y, movX, movY, flip) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.movX = movX;
        this.movY = movY;
        this.textureX = 0;
        this.flip = flip;

        switch(type) {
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
    }

    allyCollide(compEnemy) {
        if(this != compEnemy) {
            if(Math.abs(this.x - compEnemy.x) < 16 && Math.abs(this.y - compEnemy.y) < 16) {
                if(this.x < compEnemy.x) this.x -= 2;
                else this.x += 2;

                if(this.y < compEnemy.y) this.y -= 2;
                else this.y += 2;
            }
        }
    }

    momentumUpdate(playerX, playerY, speedDivisor) {
        if(playerX > this.x) {
            if(this.movX < 1) this.movX++;
            this.flip = false;
        }
		if(playerX < this.x) {
            if(this.movX > -1) this.movX--;
            this.flip = true;
        }

        if(playerY > this.y) if(this.movY < 1) this.movY++;
		if(playerY < this.y) if(this.movY > -1) this.movY--;

        this.x += this.movX / speedDivisor;
		this.y += this.movY / speedDivisor;

        this.movX += randomInRange(-1, 1);
		this.movY += randomInRange(-1, 1);
    }

    textureUpdate(ctx, spriteSheet, player, block) {
        switch(this.type) {
            case 1:
                this.textureX = 0;
                break;
            case 2:
                if(this.textureX == 16) this.textureX = 32;
		        else this.textureX = 16;
                break;
            case 3:
                if(this.textureX == 48) this.textureX = 64;
                else this.textureX = 48;
                break;
        }

        if(this.flip) {
			ctx.translate(player.x - this.x + 256 + 16, player.y - this.y + 256);
			ctx.scale(-1,1);
			ctx.drawImage(spriteSheet, this.textureX, 64, 16, 16, 0, 0, block, block);
			ctx.setTransform(1,0,0,1,0,0);
		}
		else ctx.drawImage(spriteSheet, this.textureX, 64, 16, 16, player.x - this.x + 256, player.y - this.y + 256, block, block);
    }
}

export default Enemy;