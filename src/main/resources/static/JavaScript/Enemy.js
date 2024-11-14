import randomInRange from "./RandomInRange.js";

class Enemy {
    constructor(type, x, y, movX, movY) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.movX = movX;
        this.movY = movY;
    }

    momentumUpdate(playerX, playerY, speedDivisor) {
        if(playerX > this.x) if(this.movX < 1) this.movX++;
		if(playerX < this.x) if(this.movX > -1) this.movX--;
        if(playerY > this.y) if(this.movY < 1) this.movY++;
		if(playerY < this.y) if(this.movY > -1) this.movY--;

        this.x += this.movX / speedDivisor;
		this.y += this.movY / speedDivisor;

        this.movX += randomInRange(-1, 1);
		this.movY += randomInRange(-1, 1);
    }


}

export default Enemy;