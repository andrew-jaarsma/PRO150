//#region Methods [ #00AA5522 ]
//#region Random Number Generation [ #00AA5533 ]
function randomInRange(min, max) {
	return Math.floor(Math.random() * (max - min + 1) + min);
}
//#endregion
//#endregion

export default randomInRange;