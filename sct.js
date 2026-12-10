let painter = document.getElementById("c1").getContext("2d")
let y = 120
let ground = 340
let x = 50
let dy = 0
let isJump = false
let started = false
const g = 0.8
let jumpImpact = -10
setInterval(drawFrame, 10)
document.addEventListener("keydown", onkeydown)
document.addEventListener("keyup", onkeyup)

function onkeydown (event_object) {
    if (event_object.key === " " || event_object.key === "w") {
        isJump = true
    }
    if (event_object.key === "Enter") {
        started = true
    }
}
function onkeyup (event_object) {
    if (event_object.key === " " || event_object.key === "w") {
        isJump = false
    }
}

//draw start screen
function drawStartScreen () {
    painter.fillStyle = "#988787"
    painter.fillRect(0, 0, 400, 400)
    painter.fillStyle = "#000000"
    painter.font = "20px Arial"
    painter.fillText("Press Enter to Start", 100, 200)
}

//draw ground surface, thin blackline at the top of the ground
function drawGround () {
    painter.fillStyle = "#ecc310"
    painter.fillRect(0, ground, 400, 60)
    painter.fillStyle = "#000000"
    painter.fillRect(0, ground, 400, 5)
}

//draw a red dot
function drawPlayer () {
    painter.fillStyle = "#FF0000"
    painter.fillRect(x, y , 20, 20)
}


// Draw black background
function drawBackground () {
    painter.fillStyle = "#0ceaea"
    painter.fillRect(0, 0, 400, 400)
}


// Call the functions and make it run
function drawFrame() {

    if (!started) {
        drawStartScreen()
        return
    }

    dy = dy + g
    y = y + dy

    // 

    //slow falling speed
    if ( dy > 0.5 ) {
        dy = 0.5
    }

    //landing on the ground
    if ( y > ground - 20 ) {
        y = ground - 20
        dy = 0
    }

    //jumping
    if (isJump) {
        dy = dy + jumpImpact
        isJump = false
    }

    //call the functions to draw the background, player, and ground4
    drawBackground()
    drawPlayer()
    drawGround()
}


