// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  mountain2: {
    imgaeUrl: "images/backgrounds/mountain2.png",
    loopwidth: 0,
    instances: [{ x: 0, y: 400, width: 1400, height: 500 }],
  },
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      { x: 200, width: 100, height: 350, speedX: -3 },
      { x: 400, width: 100, height: 240, speedX: -3 },
      { x: 600, width: 100, height: 300, speedX: -3 },
      { x: 800, width: 100, height: 250, speedX: -3 },
      { x: 1000, width: 100, height: 180, speedX: -3 },
      { x: 1200, width: 100, height: 350, speedX: -3 },
      { x: 1450, width: 100, height: 250, speedX: -3 },
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
      { x: 200, width: 50, height: 130, speedX: -4 },
      { x: 500, width: 56, height: 169, speedX: -4 },
      { x: 850, width: 61, height: 130, speedX: -4 },
      { x: 1200, width: 68, height: 180, speedX: -4 },
    ],
  },
};
