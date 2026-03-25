function leaf(centerX = 680, centerY = 340, scaleFactor = 1, rotationAngle = 0) {
    push();
    translate(centerX, centerY);
    rotate(rotationAngle);
    scale(scaleFactor);
    translate(-680, -340);
    noStroke();

    fill(0, 200, 0);
    rect(600, 325, 100, 75);
    rect(625, 300, 125, 100);
    rect(625, 280, 125, 25);
    rect(655, 265, 100, 100);
    rect(705, 265, 75, 100);
    rect(745, 250, 25, 80);
    rect(745, 300, 20, 80);
    rect(750, 250, 40, 80);

    fill(0);
    rect(600, 400, 100, 15);
    rect(600, 385, 25, 15);
    rect(700, 385, 50, 15);
    rect(750, 375, 15, 15);
    rect(765, 350, 15, 25);
    rect(780, 250, 15, 100);
    rect(725, 235, 70, 15);
    rect(670, 250, 75, 15);
    rect(640, 265, 30, 15);
    rect(625, 280, 15, 15);
    rect(610, 295, 15, 30);
    rect(595, 325, 15, 80);
    rect(595, 400, 15, 15);
    rect(595, 415, 15, 15);
    rect(580, 415, 15, 15);
    rect(580, 415, 15, 35);
    rect(625, 370, 15, 15);
    rect(640, 355, 15, 15);
    rect(655, 345, 10, 10);
    rect(665, 335, 10, 10);

    pop();

    // Register click for sound
    if (typeof _leafClicks !== 'undefined') {
        _leafClicks.push({x: centerX, y: centerY, scale: scaleFactor, rot: rotationAngle});
    }
}
