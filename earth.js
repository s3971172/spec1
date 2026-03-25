function earth(centerX = 700, centerY = 400, scaleFactor = 1) {
	push();
	translate(centerX, centerY);
	scale(scaleFactor);
	translate(-700, -400);
    noStroke();

	push();
	fill(0, 170, 400);
	rect(675, 200, 50, 400);
	rect(550, 500, 300, 75);
	rect(550, 225, 300, 75);
	rect(500, 300, 400, 200);
	pop();

	push();
	fill(125, 100, 300, 120);
	rect(500, 300, 50, 200);
	rect(550, 350, 50, 200);
	rect(600, 500, 50, 100);
	rect(550, 250, 25, 50);
	rect(650, 550, 150, 50);
	pop();

	push();
	fill(190, 220, 60);
	rect(700, 300, 200, 50);
	rect(750, 350, 150, 50);
	rect(800, 400, 100, 50);
	rect(750, 275, 100, 25);
	rect(500, 400, 100, 25);
	rect(500, 425, 150, 25);
	rect(500, 450, 125, 25);
	rect(700, 475, 25, 125);
	rect(675, 525, 25, 75);
	rect(675, 525, -75, 75);
	pop();

	push();
	fill(0, 0, 0, 150);
	rect(775, 350, 50, 200);
	pop();

	earthPart(600, 200, 0);
	earthPart(500, 500, -90);
	earthPart(900, 300, 90);
	earthPart(800, 600, 180);

	pop();
}

function earthPart(x, y, rotationAngle) {
	push();
	translate(x, y);
	rotate(rotationAngle);
	scale(1);
	fill(0);
	rect(75, -25, 50, 25);
	rect(125, 0, 75, 25);
	rect(0, 0, 75, 25);
	rect(200, 25, 50, 25);
	rect(-50, 25, 50, 25);
	pop();
}