class Player {
    //#region Constructor [ #AA880022 ]
    constructor(type, x, y) {
        this.type = type; // Which character the user is playing as (1 : Alien, 2 : Marine, 3 : Rabbit).
        this.score = 0;   // Player score always starts at 0. Calculated on server to prevent cheating.

        this.exp = 0;   // Player EXP count. 512 EXP = 1 Level. EXP gather multiplier decreases with each kill.
        this.level = 0; // Player level. Allows user to customize stat modifiers.

        this.x = x; // Player X coordinate. Independent from player canvas position.
        this.y = y; // Player X coordinate. Independent from player canvas position.

        this.health = 512;    // Player will always have 512 health. Characters have different damage multipliers.
        this.attack = type;   // Player attack. Changes based on character and upgrades.

        //#region Attack Cooldown [ #AA880033 ]
        var cooldown;
        switch(this.type) {
            case 1:
                cooldown = 60;
                break;
            case 2:
                cooldown = 120;
                break;
            case 3:
                cooldown = 30;
                break;
        }

        this.cooldown = cooldown;        // Cooldown determined by character as seen above.
        this.currentCooldown = cooldown; // Current Cooldown makes resetting the cooldown easier.
        //#endregion

        //#region Player Sprite Coordinates [ #AA880033 ]
        // Different character sprites are stored on different Y coordinates.
        // Since there are multiple sprites along the X axis for each character, a list of their positions is created.
        switch(this.type) {
            case 1:
                this.spriteX = [ 48, 64, 80 ];
                this.spriteY = 0;
                break;
            case 2:
                this.spriteX = [ 0, 32, 64 ];
                this.spriteY = 16;
                break;
            case 3:
                this.spriteX = [ 0, 32, 64 ];
                this.spriteY = 32;
                break;
        }

        this.spriteIndex = 0; // Keeps track of the current sprite being used.

        this.flip = false; // Character sprites only face one direction. This keeps track of if the image needs to be flipped.
        //#endregion
    }
    //#endregion

    //#region Methods [ #00AA5522 ]
    //#region Methods [ #00AA5533 ]
    update(keys, ctx, spriteSheet, block) {
        //#region Directional Inputs [ #00AA5544 ]
        // These inputs only effect position and sprite values.
        // First it modifies the position, then sets the new sprite index, and finally updates the flip value.
        if(keys[65]) {
            this.x += 5;
            this.spriteIndex = 2;
            this.flip = false;
        }
        if(keys[87]) {
            this.y += 5;
            this.spriteIndex = 1;
            this.flip = false;
        }
        if(keys[68]) {
            this.x -= 5;
            this.spriteIndex = 2;
            this.flip = true;
        }
        if(keys[83]) {
            this.y -= 5;
            this.spriteIndex = 0;
            this.flip = false;
        }
        //#endregion

        //#region Sprite Updates [ #00AA5544 ]
        if(this.flip) {
            ctx.translate(256 + 16, 256); // Changes the player position slightly to prepare for the flip.
			ctx.scale(-1,1); // Flips the sprite. Should be centered in the screen.

            // Since the sprite has already been moved, the xy coordinates are 0.
            ctx.drawImage(spriteSheet, this.spriteX[this.spriteIndex], this.spriteY, 16, 16, 0, 0, block, block);
            ctx.setTransform(1,0,0,1,0,0); // Resets the transform to keep the operation contained.
        }
        else ctx.drawImage(spriteSheet, this.spriteX[this.spriteIndex], this.spriteY, 16, 16, 256, 256, block, block);
        //#endregion
    }
    //#endregion
    //#endregion
}

export default Player;