function randomInRange(min, max) {
	return Math.floor(Math.random() * (max - min + 1) + min);
}

function calculateSquare(matrix,chunkSize,randomFactor) {
	for(let i = 0; i < matrix.length - 1; i += chunkSize) {
		for(let j = 0; j < matrix.length - 1; j += chunkSize) {
			const BOTTOM_RIGHT = matrix[j + chunkSize] ? matrix[j + chunkSize][i + chunkSize] : null;
			const BOTTOM_LEFT  = matrix[j + chunkSize] ? matrix[j + chunkSize][i] : null;
			const TOP_LEFT     = matrix[j][i];
			const TOP_RIGHT    = matrix[j][i + chunkSize];

			const {count, sum} = [BOTTOM_RIGHT, BOTTOM_LEFT, TOP_LEFT, TOP_RIGHT].reduce(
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
	const half = chunkSize / 2;

	for(let y = 0; y < matrix.length; y += half) {
		for(let x = (y + half) % chunkSize; x < matrix.length; x += chunkSize) {
			const BOTTOM = matrix[y + half] ? matrix[y + half][x] : null;
			const LEFT	 = matrix[y][x - half];
			const TOP	 = matrix[y - half] ? matrix[y - half][x] : null;
			const RIGHT	 = matrix[y][x + half];

			const {count, sum} = [BOTTOM, LEFT, TOP, RIGHT].reduce(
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

const generateWorld = (matrix, randomFactor, cornerValue) => {
	var end = matrix.length - 1;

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
			else if(matrix[y][x] > 6) matrix[y][x] = 6;
		}
	}

	return matrix;
}

export default generateWorld;