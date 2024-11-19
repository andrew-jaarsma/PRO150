class Player {
    constructor(type, x, y, textureX, textureY, flip, health, damage, cooldown) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.textureX = textureX;
        this.textureY = textureY;
        this.flip = flip;
        this.health = health;
        this.damage = damage;
        this.cooldown = cooldown;
        this.currentCooldown = cooldown;
        this.score = 0;
    }
}

export default Player;