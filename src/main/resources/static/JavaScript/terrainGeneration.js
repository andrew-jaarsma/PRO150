//#region [Imports]
import randomInRange from "./RandomInRange.js";
//#endregion

//#region [Methods]
function calculateSquare(matrix, chunkSize, randomFactor) {
    // Iterates through all the chunks in the matrix.
    for(let i = 0; i < matrix.length - 1; i += chunkSize) {
        for(let j = 0; j < matrix.length - 1; j += chunkSize) {
            // Calculates the corners of the chunk. The bottom ones may be null so it has to account for that.
            let BOTTOM_RIGHT = matrix[j + chunkSize] ? matrix[j + chunkSize][i + chunkSize] : null;
            let BOTTOM_LEFT  = matrix[j + chunkSize] ? matrix[j + chunkSize][i] : null;
            let TOP_LEFT     = matrix[j][i];
            let TOP_RIGHT    = matrix[j][i + chunkSize];

            // Calculates the values directly between the corners.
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

            // Sets the values to the matrix indexes. Includes noise to avoid simplistic terrain.
            matrix[j + chunkSize / 2][i + chunkSize / 2] = Math.round(sum / count + randomInRange(-randomFactor, randomFactor));
        }
    }
}

function calculateDiamond(matrix, chunkSize, randomFactor) {
    let half = chunkSize / 2;

    // Iterates through all the chunks in the matrix.
    for(let y = 0; y < matrix.length; y += half) {
        for(let x = (y + half) % chunkSize; x < matrix.length; x += chunkSize) {
            // Calculates the corners of the chunk. The bottom ones may be null so it has to account for that.
            let BOTTOM   = matrix[y + half] ? matrix[y + half][x] : null;
            let LEFT     = matrix[y][x - half];
            let TOP      = matrix[y - half] ? matrix[y - half][x] : null;
            let RIGHT    = matrix[y][x + half];

            // Calculates the value directly in the center of all the corners.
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

            // Sets the values to the matrix indexes. Includes noise to avoid simplistic terrain.
            matrix[y][x] = Math.round(sum / count + randomInRange(-randomFactor, randomFactor));
        }
    }

    return matrix;
}

const generateWorld = (size, randomFactor, cornerValue) => {
    //#region Matrix Setup [ rgba(40, 20, 20, 0.3) ]
    let matrix = new Array(size);
    for(let i = 0; i < matrix.length; i++) matrix[i] = new Array(matrix.length).fill(0);

    let end = matrix.length - 1;

    matrix[0][0]     = cornerValue;
    matrix[0][end]   = cornerValue;
    matrix[end][0]   = cornerValue;
    matrix[end][end] = cornerValue;
    //#endregion

    // Loops through the calculations, slowly shrinking the chunk size.
    // Basically, it generates large sections of the map, then adds greater and greater detail.
    while(end > 1) {
        calculateSquare(matrix, end, randomFactor);
        calculateDiamond(matrix, end, randomFactor);

        end /= 2;
        randomFactor /= 2;
    }

    // Values need to be between 0 and 2 because there are only 3 textures for the terrain.
    for(let y = 0; y < matrix.length; y ++) {
        for(let x = 0; x < matrix.length; x++) {
            if(matrix[y][x] < 0) matrix[y][x] = 0;
            else if(matrix[y][x] > 2) matrix[y][x] = 2;
        }
    }

    return matrix;
}
//#endregion

export default generateWorld;