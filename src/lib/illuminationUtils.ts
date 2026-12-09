// @ts-ignore
import makerjs from 'makerjs';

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

export type ParticlePath = makerjs.paths.Line
    | makerjs.paths.Circle
export type ParticleModel =
    | makerjs.models.Square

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

    const primaryGridUnitsX = Math.trunc(width / unitSize) + 1
    const primaryGridPaddingX = width % unitSize / 2

    const primaryGridUnitsY = Math.trunc(height / unitSize) + 1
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
 * @param mode - grid mode ('none' | 'loose' | 'tight')
 * @returns makerjs model paths
 */
export const drawIlluminationGrid = (
    width: number,
    height: number,
    gridData: IlluminationGridData,
    mode = 'loose'
) => {
    const iGridPaths: Record<string, makerjs.paths.Line> = {}

    if (mode != 'none') {

        gridData.primaryGridXCoords.forEach((pgxCoord, pgxCoordIdx) => {
            const startPt = [pgxCoord, 0]
            const endPt = [pgxCoord, height]
            iGridPaths[`illum_grid_line_pgx${pgxCoordIdx}`] = new makerjs.paths.Line(startPt, endPt)
        })
        gridData.primaryGridYCoords.forEach((pgyCoord, pgyCoordIdx) => {
            const startPt = [0, pgyCoord]
            const endPt = [width, pgyCoord]
            iGridPaths[`illum_grid_line_pgy${pgyCoordIdx}`] = new makerjs.paths.Line(startPt, endPt)
        })

        if (mode === 'tight') {
            gridData.secondaryGridXCoords.forEach((sgxCoord, sgxCoordIdx) => {
                const startPt = [sgxCoord, 0]
                const endPt = [sgxCoord, height]
                iGridPaths[`illum_grid_line_sgx${sgxCoordIdx}`] = new makerjs.paths.Line(startPt, endPt)
            })
            gridData.secondaryGridYCoords.forEach((sgyCoord, sgyCoordIdx) => {
                const startPt = [0, sgyCoord]
                const endPt = [width, sgyCoord]
                iGridPaths[`illum_grid_line_sgy${sgyCoordIdx}`] = new makerjs.paths.Line(startPt, endPt)
            })
        }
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
) => {
    const iParticlePaths: Record<string, ParticlePath> = {}
    const iParticleModels: Record<string, ParticleModel> = {}
    const diametre = radius * 2
    const unitSize = (radius / Math.sqrt(2)) * 2

    switch (particleType) {
        case 'cross':
            const crossLine1 = new makerjs.paths.Line([diametre / -2, 0], [diametre / 2, 0])
            const crossLine2 = new makerjs.paths.Line([0, diametre / -2], [0, diametre / 2])
            iParticlePaths['illum_particle_0'] = crossLine1
            iParticlePaths['illum_particle_1'] = crossLine2
            break;
        case 'x':
            const xLine1 = new makerjs.paths.Line([unitSize / -2, unitSize / -2], [unitSize / 2, unitSize / 2])
            const xLine2 = new makerjs.paths.Line([unitSize / -2, unitSize / 2], [unitSize / 2, unitSize / -2])
            iParticlePaths['illum_particle_0'] = xLine1
            iParticlePaths['illum_particle_1'] = xLine2
            break;
        case 'square':
            const sq = new makerjs.models.Square(unitSize)
            makerjs.model.center(sq)
            iParticleModels['illum_particle_0'] = sq
            break;
        case 'diamond':
            const diam = new makerjs.models.Square(unitSize)
            makerjs.model.center(diam)
            makerjs.model.rotate(diam, 45)
            iParticleModels['illum_particle_0'] = diam
            break;
        case 'star':
            // more like asterisk, but hey
            const starLine1 = new makerjs.paths.Line([diametre / -2, 0], [diametre / 2, 0])
            const starLine2 = new makerjs.paths.Line([diametre / -2, 0], [diametre / 2, 0])
            makerjs.path.rotate(starLine2, 60)
            const starLine3 = new makerjs.paths.Line([diametre / -2, 0], [diametre / 2, 0])
            makerjs.path.rotate(starLine3, -60)
            iParticlePaths['illum_particle_0'] = starLine1
            iParticlePaths['illum_particle_1'] = starLine2
            iParticlePaths['illum_particle_2'] = starLine3
            break;
        case 'circle':
        default:
            iParticlePaths['illum_particle_0'] = {
                type: 'circle',
                origin: [0, 0],
                radius
            }
            break;
    }

    const particleModel: makerjs.IModel = {
        paths: iParticlePaths,
        models: iParticleModels,
    }

    return particleModel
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
 * @param particleType
 * @param particleRadius
 * @param gridType
 * @param gridUnitSize
 * @returns various model layers of the illuminated capital
 */
export const renderIlluminatedCapital = (
    width: number,
    height: number,
    capitalChar: makerjs.models.Text,
    capitalPadding: number,
    particleType = 'cross',
    particleRadius = 4,
    gridType = 'loose',
    gridUnitSize = 20,
    capitalOutlineSize = 3,
    borderThickness = 8,
) => {
    const capitalCharMeasurements = makerjs.measure.modelExtents(capitalChar)
    const capitalCharWidth = capitalCharMeasurements?.width || 0
    const capitalCharHeight = capitalCharMeasurements?.height || 0
    const capitalBaselineAdjust = (height - capitalCharHeight) / 2
    const borderAdj = borderThickness / 2

    // Positioning capital background
    const capitalBackgroundAdjust = [
        0,
        -capitalBaselineAdjust
    ]

    // Setting up background
    const background = new makerjs.models.Rectangle(
        width,
        height,
    )
    makerjs.model.move(background, capitalBackgroundAdjust);

    const borderInner = new makerjs.models.Rectangle(
        width - borderThickness,
        height - borderThickness,
    )
    borderInner.origin = [
        borderThickness,
        borderThickness,
    ]
    const border = {
        models: {
            inner: borderInner,
            outer: new makerjs.models.Rectangle(
                width + borderThickness,
                height + borderThickness,
            ),
        }
    }

    const borderBackgroundAdjust = [
        capitalBackgroundAdjust[0] - borderAdj,
        capitalBackgroundAdjust[1] - borderAdj
    ]
    makerjs.model.move(border, borderBackgroundAdjust);

    // Setting up pattern
    const illuminationGridData = setupIlluminationGrid(width, height, gridUnitSize)
    const illuminationGrid = drawIlluminationGrid(width, height, illuminationGridData, gridType)

    let illuminationParticleModels: Record<string, makerjs.IModel> = {}
    if (particleType != 'none') {
        const illuminationParticle = drawIlluminationParticle(particleType, particleRadius)
        const illuminationParticles = drawIlluminationParticleGrid(illuminationGridData, illuminationParticle)
        illuminationParticles.forEach((iPart, idx) => {
            illuminationParticleModels[`illum_particle_${idx}`] = iPart
        })
    }

    const patternA = {
        paths: {
            ...illuminationGrid.paths,
        },
    }
    makerjs.model.move(patternA, capitalBackgroundAdjust);

    const patternB = {
        paths: {
        },
        models: illuminationParticleModels
    }
    makerjs.model.move(patternB, capitalBackgroundAdjust);

    // Positioning capital letter
    const capitalCharAdjust = [
        width / 2,
        height / 2 - capitalPadding
    ]
    makerjs.model.center(capitalChar)
    makerjs.model.moveRelative(capitalChar, capitalCharAdjust);

    const outlineJoints = 1
    const charBorder = makerjs.model.outline(capitalChar, capitalOutlineSize, outlineJoints)

    return {
        background: background,
        patternA: patternA,
        patternB: patternB,
        border,
        characterBorder: charBorder,
        character: capitalChar,
    }
}
