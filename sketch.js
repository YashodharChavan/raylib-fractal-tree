const r = require("raylib");
const g = require("./geometry");

const windowWidth = 800;
const windowHeight = 600;

const setup = () => {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(windowWidth, windowHeight, "FRACTRAL TREE");
    r.SetTargetFPS(60);
};

const isRunning = () => {
    return !r.WindowShouldClose();
};

const drawFractralTree = (
    depth,
    thickness,
    degrees,
    length,
    degreeDifference,
    startX,
    startY,
) => {
    if (depth < 0) return;

    const endXLeft = g.getEndX(startX, degrees, length);
    const endYLeft = g.getEndY(startY, degrees, length);
    const leftDegrees = degrees + degreeDifference;

    r.DrawLineEx(
        { x: startX, y: startY },
        { x: endXLeft, y: endYLeft },
        thickness,
        r.WHITE,
    );

    drawFractralTree(
        depth - 1,
        thickness * 0.7,
        leftDegrees,
        length * 0.7,
        degreeDifference,
        endXLeft,
        endYLeft,
    );

    const rightDegrees = degrees - degreeDifference;
    const endXRight = g.getEndX(startX, degrees, length);
    const endYRight = g.getEndY(startY, degrees, length);

    r.DrawLineEx(
        { x: startX, y: startY },
        { x: endXRight, y: endYRight },
        thickness,
        r.WHITE,
    );

    drawFractralTree(
        depth - 1,
        thickness * 0.7,
        rightDegrees,
        length * 0.7,
        degreeDifference,
        endXRight,
        endYRight,
    );
};

const draw = () => {
    r.BeginDrawing();

    const details = {
        depth: 15,
        thickness: 10,
        length: 150,
        degreeDifference: 30,
    };

    const startX = windowWidth / 2;
    const startY = (9 * windowHeight) / 10;

    drawFractralTree(
        details.depth,
        details.thickness,
        0,
        details.length,
        details.degreeDifference,
        startX,
        startY,
    );

    r.EndDrawing();
};

const update = () => {};

const tearDown = () => {
    r.CloseWindow();
};

module.exports = {
    setup,
    isRunning,
    draw,
    update,
    tearDown,
};
