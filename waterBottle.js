function waterBottle(centerX, centerY, scaleFactor, rotationAngle) {
	push();
	translate(centerX, centerY);
	rotate(rotationAngle);
	scale(scaleFactor);
	translate(-150, -362.5);
	noStroke();
	fill(0);
    
	rect(75, 0, 150, 75); //Cap

	rect(100, 75, 25, 50); //neck-L

	rect(175, 75, 25, 50); //neck-R

	rect(50, 700, 200, 25); //bottom

	rect(50, 125, 50, 25); //topL

	rect(25, 150, 25, 25); //top-left

	rect(200, 125, 50, 25); //topR

	rect(250, 150, 25, 25); //top-right

	rect(275, 175, 25, 500); //right

	rect(250, 675, 25, 25); //bot-right corner

	rect(0, 175, 25, 500); //left

	rect(25, 675, 25, 25); //bot-left corner

	noStroke();
	fill(60, 140, 255);
	rect(25, 175, 250, 500); //Detail1
	rect(50, 675, 200, 25); //Detail2
	rect(50, 150, 200, 25); //Detail3
	rect(100, 125, 100, 25); //Detail4
	rect(125, 75, 50, 50); //Detail5

	pop();

    // Register click for sound
    if (typeof _bottleClicks !== 'undefined') {
        _bottleClicks.push({x: centerX, y: centerY, scale: scaleFactor, rot: rotationAngle});
    }
}
