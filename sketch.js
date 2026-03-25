let sceneIndex = 0;

let circularGen = {
	cols: 6,
	rows: 4,
	mainScale: 0.9,
	gapScale: 0.55,
	outerCountA: 12,
	innerCountA: 8,
	outerCountB: 10,
	innerCountB: 10,
	outerRadius: 0.1,
	innerRadius: 0.055,
	bottleScaleA: 0.033,
	leafScaleA: 0.06,
	bottleScaleB: 0.03,
	leafScaleB: 0.065,
	earthScale: 0.085,
	phaseA: 0,
	phaseB: 0
};

let floorGen = {
	tileSizeFactor: 0.22,
	earthDivisor: 620,
	leafDivisor: 1200,
	bottleDivisor: 2400,
	offsetBase: 0.28,
	strokeShade: 210
};

let assetBloomGen = {
	hubsX: 4,
	hubsY: 3,
	petalCount: 10,
	innerCount: 6,
	outerRadiusFactor: 0.16,
	innerRadiusFactor: 0.085,
	earthScale: 0.07,
	leafScale: 0.055,
	bottleScale: 0.028,
	phaseA: 0,
	phaseB: 0
};

let floorTileVariants = [];
let floorTileCols = 0;
let floorTileRows = 0;
let manualFilterMode = -1;

let screenFilterGen = {
	mode: 0,
	tint: [20, 34, 52],
	alpha: 14,
	lineStep: 6,
	lineAlpha: 18,
	grainCount: 220,
	grainAlpha: 18,
	vignetteAlpha: 36
};

let leafSound;
let _leafClicks = [];

let bottleSound;
let _bottleClicks = [];

let ambienceSound;

function preload() {
    leafSound = loadSound('leaf.wav');
    bottleSound = loadSound('bottle.wav');
    ambienceSound = loadSound('ambience.wav');
}

function isPointInLeaf(px, py, centerX, centerY, scaleFactor = 1, rotationAngle = 0) {
    // Simple bounding box for the leaf
    let w = 150 * scaleFactor;
    let h = 120 * scaleFactor;
    let dx = px - centerX;
    let dy = py - centerY;
    // Ignore rotation for simplicity
    return Math.abs(dx) < w/2 && Math.abs(dy) < h/2;
}

function isPointInBottle(px, py, centerX, centerY, scaleFactor = 1, rotationAngle = 0) {
    // Simple bounding box for the bottle
    let w = 250 * scaleFactor;
    let h = 700 * scaleFactor;
    let dx = px - centerX;
    let dy = py - centerY;
    // Ignore rotation for simplicity
    return Math.abs(dx) < w/2 && Math.abs(dy) < h/2;
}

function setup() {
	createCanvas(windowWidth, windowHeight);
	background(240);
	angleMode(DEGREES);
	randomizeGenerativeState(true);
	if (ambienceSound && ambienceSound.isLoaded()) {
        ambienceSound.loop();
    }
    // Volume slider event
    const slider = document.getElementById('ambience-volume');
    if (slider) {
        slider.addEventListener('input', function() {
            if (ambienceSound) {
                ambienceSound.setVolume(parseFloat(this.value));
            }
        });
        // Set initial volume
        ambienceSound && ambienceSound.setVolume(parseFloat(slider.value));
    }
}

function draw() {
	background(240);
	_leafClicks = [];
	//drawCoordinateGrid(25, 100);
	if (sceneIndex === 0) {
		drawFullScreenCircularPatterns();
		drawAdjacentRightPattern();
	} else if (sceneIndex === 1) {
		drawFloorTileScene();
	} else if (sceneIndex === 2) {
		drawAssetBloomScene();
	} else {
		drawDiagonalWavePatternScene();
	}

	applyScreenFilter();
}

function mousePressed() {
	// Check leaf clicks
	for (let i = 0; i < _leafClicks.length; i++) {
		let l = _leafClicks[i];
		if (isPointInLeaf(mouseX, mouseY, l.x, l.y, l.scale, l.rot)) {
			if (leafSound && leafSound.isLoaded()) leafSound.play();
			return;
		}
	}
	// Check bottle clicks
	for (let i = 0; i < _bottleClicks.length; i++) {
		let b = _bottleClicks[i];
		if (isPointInBottle(mouseX, mouseY, b.x, b.y, b.scale, b.rot)) {
			if (bottleSound && bottleSound.isLoaded()) bottleSound.play();
			return;
		}
	}
}

// New diagonal wave pattern scene (moved to global scope)
function drawDiagonalWavePatternScene() {
	let cols = 10;
	let rows = 8;
	let spacingX = width / (cols + 1);
	let spacingY = height / (rows + 1);
	let assetList = [earth, leaf, waterBottle];
	let scaleList = [0.09, 0.08, 0.07];
	for (let row = 1; row <= rows; row++) {
		for (let col = 1; col <= cols; col++) {
			let x = col * spacingX;
			let y = row * spacingY;
			let idx = (row + col) % 3;
			let assetFn = assetList[idx];
			let scale = scaleList[idx];
			assetFn(x, y, scale);
		}
	}
}

function keyPressed() {
	// Switch scene on spacebar
	if (key === ' ') {
		sceneIndex = (sceneIndex + 1) % 4;
		randomizeGenerativeState(true);
		return;
	}
	activateFilterByNumber(key);
}

//scenes arrangement from 0-3 
function activateFilterByNumber(filterKey) {
	if (filterKey === "0") {
		manualFilterMode = -1;
		return;
	}

	if (filterKey === "1" || filterKey === "2" || filterKey === "3") {
		manualFilterMode = int(filterKey) - 1;
		screenFilterGen.mode = manualFilterMode;
	}

	
}


//Generative floor tile pattern
function randomizeGenerativeState(forceFloorRebuild) {
	circularGen.cols = floor(random(5, 8));
	circularGen.rows = floor(random(3, 6));
	circularGen.mainScale = random(0.8, 1.02);
	circularGen.gapScale = random(0.45, 0.65);
	circularGen.outerCountA = floor(random(10, 15));
	circularGen.innerCountA = floor(random(7, 11));
	circularGen.outerCountB = floor(random(8, 13));
	circularGen.innerCountB = floor(random(8, 13));
	circularGen.outerRadius = random(0.09, 0.12);
	circularGen.innerRadius = random(0.048, 0.065);
	circularGen.bottleScaleA = random(0.028, 0.038);
	circularGen.leafScaleA = random(0.052, 0.07);
	circularGen.bottleScaleB = random(0.026, 0.036);
	circularGen.leafScaleB = random(0.055, 0.075);
	circularGen.earthScale = random(0.075, 0.095);
	circularGen.phaseA = random(0, 360);
	circularGen.phaseB = random(0, 360);

	floorGen.tileSizeFactor = random(0.18, 0.26);
	floorGen.earthDivisor = random(560, 700);
	floorGen.leafDivisor = random(1000, 1400);
	floorGen.bottleDivisor = random(2100, 2800);
	floorGen.offsetBase = random(0.22, 0.33);
	floorGen.strokeShade = random(190, 225);

	assetBloomGen.hubsX = floor(random(3, 6));
	assetBloomGen.hubsY = floor(random(2, 5));
	assetBloomGen.petalCount = floor(random(8, 14));
	assetBloomGen.innerCount = floor(random(5, 9));
	assetBloomGen.outerRadiusFactor = random(0.13, 0.2);
	assetBloomGen.innerRadiusFactor = random(0.06, 0.11);
	assetBloomGen.earthScale = random(0.055, 0.085);
	assetBloomGen.leafScale = random(0.045, 0.07);
	assetBloomGen.bottleScale = random(0.02, 0.035);
	assetBloomGen.phaseA = random(0, 360);
	assetBloomGen.phaseB = random(0, 360);

	screenFilterGen.mode = floor(random(3));
	screenFilterGen.tint = [
		random(8, 38),
		random(18, 56),
		random(28, 74)
	];
	screenFilterGen.alpha = random(10, 22);
	screenFilterGen.lineStep = floor(random(4, 9));
	screenFilterGen.lineAlpha = random(10, 24);
	screenFilterGen.grainCount = floor(random(140, 320));
	screenFilterGen.grainAlpha = random(10, 24);
	screenFilterGen.vignetteAlpha = random(22, 52);

	if (manualFilterMode >= 0) {
		screenFilterGen.mode = manualFilterMode;
	}

	if (forceFloorRebuild || sceneIndex === 1) {
		floorTileVariants = [];
	}
}

function drawAssetBloomScene() {
    let hubsX = assetBloomGen.hubsX;
    let hubsY = assetBloomGen.hubsY;
    let stepX = width / (hubsX + 1);
    let stepY = height / (hubsY + 1);

    for (let row = 1; row <= hubsY; row++) {
        for (let col = 1; col <= hubsX; col++) {
            let cx = col * stepX;
            let cy = row * stepY;
            drawAssetBloomAt(cx, cy, row, col, min(stepX, stepY));
        }
    }
}

function drawAssetBloomAt(centerX, centerY, row, col, localStep) {
	let outerCount = assetBloomGen.petalCount;
	let innerCount = assetBloomGen.innerCount;
	let outerRadius = localStep * assetBloomGen.outerRadiusFactor;
	let innerRadius = localStep * assetBloomGen.innerRadiusFactor;

	earth(centerX, centerY, assetBloomGen.earthScale);

	for (let i = 0; i < innerCount; i++) {
		let angle = (360 / innerCount) * i + assetBloomGen.phaseA + row * 8;
		let x = centerX + cos(angle) * innerRadius;
		let y = centerY + sin(angle) * innerRadius;
		leaf(x, y, assetBloomGen.leafScale, angle + 90);
	}

	for (let i = 0; i < outerCount; i++) {
		let angle = (360 / outerCount) * i + assetBloomGen.phaseB + col * 10;
		let x = centerX + cos(angle) * outerRadius;
		let y = centerY + sin(angle) * outerRadius;
		waterBottle(x, y, assetBloomGen.bottleScale, angle + 90);
	}
}

function applyScreenFilter() {
	push();
	noStroke();

	fill(screenFilterGen.tint[0], screenFilterGen.tint[1], screenFilterGen.tint[2], screenFilterGen.alpha);
	rect(0, 0, width, height);

	if (screenFilterGen.mode === 1) {
		stroke(255, 255, 255, screenFilterGen.lineAlpha);
		strokeWeight(1);
		for (let y = 0; y <= height; y += screenFilterGen.lineStep) {
			line(0, y, width, y);
		}
	} else if (screenFilterGen.mode === 2) {
		noStroke();
		for (let i = 0; i < screenFilterGen.grainCount; i++) {
			let x = (i * 73 + frameCount * 3) % width;
			let y = (i * 97 + frameCount * 2) % height;
			fill(255, 255, 255, screenFilterGen.grainAlpha);
			rect(x, y, 1.4, 1.4);
		}
	}

	// Subtle vignette border
	noFill();
	stroke(0, 0, 0, screenFilterGen.vignetteAlpha);
	strokeWeight(28);
	rect(0, 0, width, height);

	pop();
}

function drawFloorTileScene() {
    let tileSize = min(width, height) * floorGen.tileSizeFactor;
    let cols = ceil(width / tileSize) + 2;
    let rows = ceil(height / tileSize) + 2;
    let startX = (width - cols * tileSize) * 0.5;
    let startY = (height - rows * tileSize) * 0.5;

    if (floorTileVariants.length === 0 || floorTileCols !== cols || floorTileRows !== rows) {
        rebuildFloorTileVariants(cols, rows);
    }

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            let x = startX + col * tileSize;
            let y = startY + row * tileSize;
            let parity = (row + col) % 2;
            let variant = floorTileVariants[row * cols + col];

            push();
            stroke(floorGen.strokeShade);
            strokeWeight(1);
            if (parity === 0) {
                fill(244, 244, 244);
            } else {
                fill(232, 236, 242);
            }
            rect(x, y, tileSize, tileSize);
            pop();

            drawFloorTileAssetTile(x, y, tileSize, parity, variant);
        }
    }
}

function rebuildFloorTileVariants(cols, rows) {
	floorTileVariants = [];
	floorTileCols = cols;
	floorTileRows = rows;

	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			// assetType: 0 = earth, 1 = leaf, 2 = waterBottle
			floorTileVariants.push({
				assetType: floor(random(3)),
				rotation: floor(random(4)) * 90,
				offsetMul: random(0.85, 1.2)
			});
		}
	}
}

function drawFloorTileAssetTile(x, y, tileSize, parity, variant) {
	let centerX = x + tileSize * 0.5;
	let centerY = y + tileSize * 0.5;
	let earthScale = (tileSize / floorGen.earthDivisor) * 0.5;
	let leafScale = (tileSize / floorGen.leafDivisor) * 1.25;
	let bottleScale = (tileSize / floorGen.bottleDivisor) * 1.25;

	// Only draw one asset per tile, based on assetType
	if (variant.assetType === 0) {
		earth(centerX, centerY, earthScale);
	} else if (variant.assetType === 1) {
		leaf(centerX, centerY, leafScale, variant.rotation);
	} else {
		waterBottle(centerX, centerY, bottleScale, variant.rotation);
	}
}

function drawAdjacentRightPattern() {
    let leafScale = 0.06;
    let bottleScale = 0.03;
    let earthScale = 0.06;
    let gap = 8;

    let leafWidth = 215 * leafScale;
    let bottleWidth = 275 * bottleScale;
    let earthWidth = 400 * earthScale;
    let patternWidth = leafWidth + gap + bottleWidth + gap + earthWidth;

    let marginRight = 16;
    let startX = width - marginRight - patternWidth;
    let startY = height * 0.12;
    let rowGap = min(width, height) * 0.18;

    for (let i = 0; i < 4; i++) {
        let y = startY + i * rowGap;

        let leafCenterX = startX + 100 * leafScale;
        let leafCenterY = y + 110 * leafScale;
        leaf(leafCenterX, leafCenterY, leafScale, 0);

        let bottleStartX = startX + leafWidth + gap;
        let bottleCenterX = bottleStartX + 137.5 * bottleScale;
        let bottleCenterY = y + 362.5 * bottleScale;
        waterBottle(bottleCenterX, bottleCenterY, bottleScale, 0);

        let earthStartX = bottleStartX + bottleWidth + gap;
        let earthCenterX = earthStartX + 200 * earthScale;
        let earthCenterY = y + 200 * earthScale;
        earth(earthCenterX, earthCenterY, earthScale);
    }
}

function drawFullScreenCircularPatterns() {
    let cols = circularGen.cols;
    let rows = circularGen.rows;
    let spacingX = width / (cols - 1);
    let spacingY = height / (rows - 1);

    // Draw thin line texture background
    push();
    stroke(180, 200, 220, 40);
    strokeWeight(1);
    for (let y = 0; y < height; y += 7) {
        line(0, y, width, y);
    }
    pop();

    for (let row = -1; row <= rows; row++) {
        for (let col = -1; col <= cols; col++) {
            let x = col * spacingX;
            let y = row * spacingY;
            if ((row + col) % 2 === 0) {
                drawCompositeCircularPattern(x, y, circularGen.mainScale);
            } else {
                drawCompositeCircularPatternSwapped(x, y, circularGen.mainScale);
            }
        }
    }

    // Fill gap centers with smaller motifs.
    for (let row = -1; row < rows; row++) {
        for (let col = -1; col < cols; col++) {
            let x = (col + 0.5) * spacingX;
            let y = (row + 0.5) * spacingY;
            if ((row + col) % 2 === 0) {
                drawCompositeCircularPatternSwapped(x, y, circularGen.gapScale);
            } else {
                drawCompositeCircularPattern(x, y, circularGen.gapScale);
            }
        }
    }
}

function drawCompositeCircularPattern(centerX, centerY, sizeMultiplier = 1) {
	let outerCount = circularGen.outerCountA;
	let innerCount = circularGen.innerCountA;
	let outerRadius = min(width, height) * circularGen.outerRadius * sizeMultiplier;
	let innerRadius = min(width, height) * circularGen.innerRadius * sizeMultiplier;
	let bottleScale = circularGen.bottleScaleA * sizeMultiplier;
	let leafScale = circularGen.leafScaleA * sizeMultiplier;
	let earthScale = circularGen.earthScale * sizeMultiplier;

	earth(centerX, centerY, earthScale);

	for (let i = 0; i < innerCount; i++) {
		let angle = (360 / innerCount) * i + circularGen.phaseA;
		let x = centerX + cos(angle) * innerRadius;
		let y = centerY + sin(angle) * innerRadius;
		leaf(x, y, leafScale, angle + 90);
	}

	for (let i = 0; i < outerCount; i++) {
		let angle = (360 / outerCount) * i + circularGen.phaseB;
		let x = centerX + cos(angle) * outerRadius;
		let y = centerY + sin(angle) * outerRadius;
		waterBottle(x, y, bottleScale, angle + 90);
	}
}

function drawCompositeCircularPatternSwapped(centerX, centerY, sizeMultiplier = 1) {
	let outerCount = circularGen.outerCountB;
	let innerCount = circularGen.innerCountB;
	let outerRadius = min(width, height) * circularGen.outerRadius * sizeMultiplier;
	let innerRadius = min(width, height) * circularGen.innerRadius * sizeMultiplier;
	let bottleScale = circularGen.bottleScaleB * sizeMultiplier;
	let leafScale = circularGen.leafScaleB * sizeMultiplier;
	let earthScale = circularGen.earthScale * sizeMultiplier;

	earth(centerX, centerY, earthScale);

	for (let i = 0; i < innerCount; i++) {
		let angle = (360 / innerCount) * i + circularGen.phaseB;
		let x = centerX + cos(angle) * innerRadius;
		let y = centerY + sin(angle) * innerRadius;
		waterBottle(x, y, bottleScale, angle + 90);
	}

	for (let i = 0; i < outerCount; i++) {
		let angle = (360 / outerCount) * i + circularGen.phaseA;
		let x = centerX + cos(angle) * outerRadius;
		let y = centerY + sin(angle) * outerRadius;
		leaf(x, y, leafScale, angle + 90);
	}
}

function drawLeafCircularPattern(centerX, centerY, sizeMultiplier = 1) {
	let count = 10;
	let radius = min(width, height) * 0.09 * sizeMultiplier;
	let leafScale = 0.1 * sizeMultiplier;
	let earthScale = 0.09 * sizeMultiplier;

	earth(centerX, centerY, earthScale);

	for (let i = 0; i < count; i++) {
		let angle = (360 / count) * i;
		let x = centerX + cos(angle) * radius;
		let y = centerY + sin(angle) * radius;
		leaf(x, y, leafScale, angle + 90);
	}
}

function drawWaterBottleCircularPattern(centerX, centerY, sizeMultiplier = 1) {
	let count = 12;
	let radius = min(width, height) * 0.09 * sizeMultiplier;
	let bottleScale = 0.04 * sizeMultiplier;
	let earthScale = 0.09 * sizeMultiplier;

	earth(centerX, centerY, earthScale);

	for (let i = 0; i < count; i++) {
		let angle = (360 / count) * i;
		let x = centerX + cos(angle) * radius;
		let y = centerY + sin(angle) * radius;
		waterBottle(x, y, bottleScale, angle + 90);
	}
}

function drawStaticPattern() {
	let cols = 4;
	let rows = 3;
	let spacingX = width / (cols + 1);
	let spacingY = height / (rows + 1);

	for (let row = 1; row <= rows; row++) {
		for (let col = 1; col <= cols; col++) {
			let x = col * spacingX;
			let y = row * spacingY;
			let useBottle = (row + col) % 2 === 0;

			if (useBottle) {
				waterBottle(x, y, 0.14, 0);
			} else {
				earth(x, y, 0.28);
			}
		}
	}
}

function drawAdjustableEarth() {
	let earthX = width * 0.62;
	let earthY = height * 0.52;
	let earthSize = 0.72;

	earth(earthX, earthY, earthSize);
}

function bottleWater() {
	let centerX = width * 0.1;
	let centerY = height * 0.52;
	let scaleFactor = 0.2;

	waterBottle(centerX, centerY, scaleFactor, 0);
}



function windowResized() {
	resizeCanvas(windowWidth, windowHeight);
	background(240);
	floorTileVariants = [];
}

//Grid and coordinate labels
function drawCoordinateGrid(minorStep, majorStep) {
	strokeWeight(1);

	for (let x = 0; x <= width; x += minorStep) {
		if (x % majorStep === 0) {
			stroke(180);
		} else {
			stroke(220);
		}
		line(x, 0, x, height);
	}

	for (let y = 0; y <= height; y += minorStep) {
		if (y % majorStep === 0) {
			stroke(180);
		} else {
			stroke(220);
		}
		line(0, y, width, y);
	}

	stroke(220, 70, 70);
	strokeWeight(2);
	line(0, 0, width, 0);

	stroke(70, 70, 220);
	line(0, 0, 0, height);

	noStroke();
	fill(90);
	textSize(11);
	textAlign(CENTER, TOP);
	for (let x = majorStep; x <= width; x += majorStep) {
		text(x, x, 4);
	}

	textAlign(LEFT, CENTER);
	for (let y = majorStep; y <= height; y += majorStep) {
		text(y, 4, y);
	}

	fill(220, 70, 70);
	textAlign(LEFT, TOP);
	text("X", 8, 8);

	fill(70, 70, 220);
	text("Y", 8, 24);

	fill(40);
	text(`(${mouseX}, ${mouseY})`, 8, 40);
}
