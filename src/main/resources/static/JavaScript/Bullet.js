class Bullet {
    //#region [Constructors]
    constructor(type, x, y, movX, movY) {
        this.type = type; // Defines the bullet type (0 : Dead, 1 : Active).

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
    //#endregion
}

export default Bullet;