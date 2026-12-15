
let painter = document.getElementById("c1").getContext("2d")
let score = 0
let y = 120
let ground = 340
let x = 50
let dy = 0
let isJump = false
let started = false
let gameOver = false
const g = 0.8
let jumpImpact = -10
let pipeX = 400
let pipeWidth = 50
let pipeHeight = 200
let pipeGap = 120
let pipeSpeed = 1
let birdImg = new Image()
birdImg.src = "bird.png"
setInterval(drawFrame, 10)
document.addEventListener("keydown", onkeydown)
document.addEventListener("keyup", onkeyup)

function onkeydown (event_object) {
    if (event_object.key === " " || event_object.key === "w") {
        isJump = true
    }
    if (event_object.key === "Enter") {
        if (gameOver) {
            restartGame()
        }
        started = true
    }
}
function onkeyup (event_object) {
    if (event_object.key === " " || event_object.key === "w") {
        isJump = false
    }
}

//draw gameover screen
function drawGameOver() {
    painter.fillStyle = "#000000"
    painter.font = "30px Arial"
    painter.fillText("Game Over", 120, 200)
    painter.font = "18px Arial"
    painter.fillText("Press Enter to Restart", 100, 220)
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

//pipe
function drawPipes () {
    painter.fillStyle = "#153915"
    painter.fillRect(pipeX, 0, pipeWidth, pipeHeight)
    painter.fillRect(pipeX, pipeHeight + pipeGap, pipeWidth, ground - (pipeHeight + pipeGap))
}

//moves the pipes
function movePipes () {
    pipeX = pipeX - pipeSpeed
    if (pipeX < -pipeWidth) {
        pipeX = 400
        pipeHeight = Math.random() * (ground - pipeGap - 50) + 50
        score = score + 1
    }
}

function collision() {
    if (y + 20 >= ground) {
        gameOver = true
    }
    if (y <= 0) {
        gameOver = true
    }
     if (x + 20 > pipeX && x < pipeX + pipeWidth) {
        if (y < pipeHeight || y + 20 > pipeHeight + pipeGap) {
             gameOver = true
        }
    }
}

//draw a red dot
function drawPlayer () {
    painter.drawImage(birdImg, x, y, 20, 20)
}


//restart the game
function restartGame() {
    y = 120
    dy = 0
    pipeX = 400
    pipeHeight = 100
    score = 0
    gameOver = false
    isJump = false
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

    //Gameover screen
    if (gameOver) {
        drawGameOver()
        return
    }


    dy = dy + g
    y = y + dy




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
    movePipes()
    collision()
    drawPipes()
    drawPlayer()
    drawGround()
    

    //draw score
    painter.fillStyle = "#000000"
    painter.font = "20px Arial"
    painter.fillText("Score: " + score, 10, 30)
}


