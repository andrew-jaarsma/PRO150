import randomInRange from "./RandomInRange.js";

function calculateSquare(matrix,chunkSize,randomFactor) {
	for(let i = 0; i < matrix.length - 1; i += chunkSize) {
		for(let j = 0; j < matrix.length - 1; j += chunkSize) {
			let BOTTOM_RIGHT = matrix[j + chunkSize] ? matrix[j + chunkSize][i + chunkSize] : null;
			let BOTTOM_LEFT  = matrix[j + chunkSize] ? matrix[j + chunkSize][i] : null;
			let TOP_LEFT     = matrix[j][i];
			let TOP_RIGHT    = matrix[j][i + chunkSize];

			let {count, sum} = [BOTTOM_RIGHT, BOTTOM_LEFT, TOP_LEFT, TOP_RIGHT].reduce(
				(result, value) => {
					if(isFinite(value) && value != null) {
						result.sum += value;
						result.count += 1;
					}
					return result;
				},
				{sum: 0, count: 0}
			);

		  	matrix[j + chunkSize / 2][i + chunkSize / 2] = Math.round(sum / count + randomInRange(-randomFactor, randomFactor));
		}
	}
}

function calculateDiamond(matrix, chunkSize, randomFactor) {
	let half = chunkSize / 2;

	for(let y = 0; y < matrix.length; y += half) {
		for(let x = (y + half) % chunkSize; x < matrix.length; x += chunkSize) {
			let BOTTOM = matrix[y + half] ? matrix[y + half][x] : null;
			let LEFT	 = matrix[y][x - half];
			let TOP	 = matrix[y - half] ? matrix[y - half][x] : null;
			let RIGHT	 = matrix[y][x + half];

			let {count, sum} = [BOTTOM, LEFT, TOP, RIGHT].reduce(
				(result, value) => {
					if(isFinite(value) && value != null) {
						result.sum += value;
						result.count += 1;
					}
					return result;
				},
				{sum: 0, count: 0}
			);

			matrix[y][x] = Math.round(sum / count + randomInRange(-randomFactor, randomFactor));
		}
	}
	return matrix;
}

const generateWorld = (size, randomFactor, cornerValue) => {
	let matrix = new Array(size);
	for(let i = 0; i < matrix.length; i++) matrix[i] = new Array(matrix.length).fill(0);

	let end = matrix.length - 1;

	matrix[0][0]     = cornerValue;
	matrix[0][end]   = cornerValue;
	matrix[end][0]   = cornerValue;
	matrix[end][end] = cornerValue;

	while(end > 1) {
		calculateSquare(matrix, end, randomFactor);
		calculateDiamond(matrix, end, randomFactor);

		end /= 2;
		randomFactor /= 2;
	}

	for(let y = 0; y < matrix.length; y ++) {
		for(let x = 0; x < matrix.length; x++) {
			if(matrix[y][x] < 0) matrix[y][x] = 0;
			else if(matrix[y][x] > 2) matrix[y][x] = 2;
		}
	}

	return matrix;
}

export default generateWorld;