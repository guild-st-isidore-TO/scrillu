// @ts-ignore
import makerjs from 'makerjs';
import * as opentype from 'opentype.js';
import { scrilluLayerOptions } from '../store/appStore';

/**
 * Collection of all possible ordered pairs (a, b) such that the first element a belongs to set A and the second element b belongs to set B.
 * @memberof calcs.math
 * @param {number[]} a - first set
 * @param {number[]} b - second set
 * @returns {number[][]} Set of coordinates, pairing all members of the first set and the second set
 */
const arrayCartesianProduct = (a: number[], b: number[]) => {
    return a.reduce((acc: number[][], x) => {
        return [...acc, ...b.map(y => [x, y])]
    }, [])
};

export interface IlluminationGridData {
    primaryGridXCoords: number[];
    primaryGridYCoords: number[];
    secondaryGridXCoords: number[];
    secondaryGridYCoords: number[];
    primaryGridPoints: number[][];
    secondaryGridPoints: number[][];
}

/**
 * Sets up a grid for the illumination ornaments
 * @param width - width of the area to be decorated
 * @param height - height of the area to be decorated
 * @param unitSize - size of grid unit
 * @returns grid data
 */
export const setupIlluminationGrid = (
    width: number,
    height: number,
    unitSize: number
): IlluminationGridData => {
    const primaryGridXCoords: number[] = []
    const primaryGridYCoords: number[] = []
    const secondaryGridXCoords: number[] = []
    const secondaryGridYCoords: number[] = []

    //------------------------------
    // Base calculations

    const primaryGridUnitsX = Math.trunc(width / unitSize)
    const primaryGridPaddingX = width % unitSize / 2

    const primaryGridUnitsY = Math.trunc(height / unitSize)
    const primaryGridPaddingY = height % unitSize / 2

    const secondaryGridUnitsX = primaryGridUnitsX - 1
    const secondaryGridPaddingX = primaryGridPaddingX + (unitSize / 2)

    const secondaryGridUnitsY = primaryGridUnitsY - 1
    const secondaryGridPaddingY = primaryGridPaddingY + (unitSize / 2)

    //------------------------------
    // Building data structures

    for (let pguXIdx = 0; pguXIdx < primaryGridUnitsX; pguXIdx++) {
        const currentPrimaryGridXCoords = unitSize * pguXIdx + primaryGridPaddingX
        primaryGridXCoords.push(currentPrimaryGridXCoords)
    }

    for (let pguYIdx = 0; pguYIdx < primaryGridUnitsY; pguYIdx++) {
        const currentPrimaryGridYCoords = unitSize * pguYIdx + primaryGridPaddingY
        primaryGridYCoords.push(currentPrimaryGridYCoords)
    }

    for (let sguXIdx = 0; sguXIdx < secondaryGridUnitsX; sguXIdx++) {
        const currentSecondaryGridXCoords = unitSize * sguXIdx + secondaryGridPaddingX
        secondaryGridXCoords.push(currentSecondaryGridXCoords)
    }

    for (let sguYIdx = 0; sguYIdx < secondaryGridUnitsY; sguYIdx++) {
        const currentSecondaryGridYCoords = unitSize * sguYIdx + secondaryGridPaddingY
        secondaryGridYCoords.push(currentSecondaryGridYCoords)
    }

    const primaryGridPoints = arrayCartesianProduct(
        primaryGridXCoords,
        primaryGridYCoords,
    )
    const secondaryGridPoints = arrayCartesianProduct(
        secondaryGridXCoords,
        secondaryGridYCoords,
    )

    //------------------------------
    // Building up data

    return {
        primaryGridXCoords,
        primaryGridYCoords,
        secondaryGridXCoords,
        secondaryGridYCoords,
        primaryGridPoints,
        secondaryGridPoints,
    }
}


/**
 * Creates paths for an illumination grid 
 * @param width - width of the area to be decorated
 * @param height - height of the area to be decorated
 * @param gridData - illumination grid data
 * @param mode - grid mode ('loose' | 'tight')
 * @returns makerjs model paths
 */
export const drawIlluminationGrid = (
    width: number,
    height: number,
    gridData: IlluminationGridData,
    mode = 'loose'
) => {
    const iGridPaths: Record<string, makerjs.paths.Line> = {}

    gridData.primaryGridXCoords.forEach((pgxCoord, pgxCoordIdx) => {
        const startPt = [pgxCoord, 0]
        const endPt = [pgxCoord, height]
        iGridPaths[`illum_grid_line_${pgxCoordIdx}`] = new makerjs.paths.Line(startPt, endPt)
    })
    gridData.primaryGridYCoords.forEach((pgyCoord, pgyCoordIdx) => {
        const startPt = [0, pgyCoord]
        const endPt = [width, pgyCoord]
        iGridPaths[`illum_grid_line_${pgyCoordIdx}`] = new makerjs.paths.Line(startPt, endPt)
    })

    if (mode === 'tight') {
        gridData.secondaryGridXCoords.forEach((sgxCoord, sgxCoordIdx) => {
            const startPt = [sgxCoord, 0]
            const endPt = [sgxCoord, height]
            iGridPaths[`illum_grid_line_${sgxCoordIdx}`] = new makerjs.paths.Line(startPt, endPt)
        })
        gridData.secondaryGridYCoords.forEach((sgyCoord, sgyCoordIdx) => {
            const startPt = [0, sgyCoord]
            const endPt = [width, sgyCoord]
            iGridPaths[`illum_grid_line_${sgyCoordIdx}`] = new makerjs.paths.Line(startPt, endPt)
        })
    }

    const illuminationGrid: makerjs.IModel = {
        paths: iGridPaths
    }

    return illuminationGrid
}


/**
 * Creates paths for a given particle type
 * @param particleType - type of particle to draw
 * @returns makerjs model paths
 */
export const drawIlluminationParticle = (
    particleType: string,
    radius = 3,
    unitSize = 3,
) => {
    let particlePaths: makerjs.IModel = {
        paths: {}
    }

    switch (particleType) {
        case 'cross':
            break;
        case 'x':
            break;
        case 'square':
            break;
        case 'diamond':
            break;
        case 'star':
            break;
        case 'circle':
        default:
            break;
    }

    return particlePaths
}


/**
 * Creates paths for a given particle type
 * @param particleType - type of particle to draw
 * @returns makerjs model paths
 */
export const drawIlluminationParticleGrid = (
    gridData: IlluminationGridData,
    illuminationParticle: makerjs.IModel
) => {
    const particlePaths: makerjs.IModel[] = []

    gridData.secondaryGridPoints.forEach(sgp => {
        const iParticle = { ...illuminationParticle }
        makerjs.model.move(iParticle, sgp);
        particlePaths.push(iParticle)
    })

    return particlePaths
}


/**
 * Renders an illuminated capital letter
 * @param width - width of illumination background
 * @param height - height of illumination background
 * @param capitalChar - makerjs model of capital letter
 * @param capitalPadding - padding between capital letter and background edge
 * @returns various model layers of the illuminated capital
 */
export const renderIlluminatedCapital = (width: number, height: number, capitalChar: makerjs.models.Text, capitalPadding: number) => {
    const capitalCharMeasurements = makerjs.measure.modelExtents(capitalChar)
    const capitalCharWidth = capitalCharMeasurements?.width || 0
    const capitalCharHeight = capitalCharMeasurements?.height || 0
    const capitalBaselineAdjust = (height - capitalCharHeight) / 2

    // Setting up background
    const border = new makerjs.models.Rectangle(
        width,
        height,
    )

    // Positioning capital background
    const capitalBackgroundAdjust = [
        0,
        -capitalBaselineAdjust
    ]
    makerjs.model.move(border, capitalBackgroundAdjust);

    // Setting up pattern
    const pattern = {
        paths: {
            '0': new makerjs.paths.Line([0, 0], [width, height]),
            '1': new makerjs.paths.Line([0, height], [width, 0]),
        }
    }
    makerjs.model.move(pattern, capitalBackgroundAdjust);

    // Positioning capital letter
    const capitalCharAdjust = [
        width / 2,
        height / 2 - capitalPadding
    ]
    makerjs.model.center(capitalChar)
    makerjs.model.moveRelative(capitalChar, capitalCharAdjust);

    return {
        background: border,
        pattern: pattern,
        character: capitalChar,
    }
}
