//#region [Methods]
function randomInRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}
//#endregion

export default randomInRange;