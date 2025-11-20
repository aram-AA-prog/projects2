let canvas = document.querySelector("canvas")
let context = canvas.getContext("2d")
let bacimg = new Image()
bacimg.src = "./img/2151771074.png"
let gameOverBac = new Image()
gameOverBac.src = "https://i.vimeocdn.com/video/419817596-230c0b38f7427e36a97f45c69a13ac69775029bf9f9ef8f5f30d1873d3fc5a87-d?f=webp"
let score = 0
let btn = document.createElement("button")
btn.style.width = "100px"
btn.style.height = "30px"

document.body.appendChild(btn)



let hero = new Image()
hero.src = "./img/car.png"

let moreCar = new Image()
moreCar.src = "./img/moreCar.png"

let data = {
    speed: 5,
    gameOver: false,
    car: {
        x: 10,
        y: 0,
        width: 80,
        height: 50
    },

    moreCar: {
        x: 300,
        y: 0,
        width: 80,
        height: 50
    }
}

btn.style.display = "none"
btn.textContent = "Start"

function drow() {
    context.drawImage(bacimg, 0, 0, canvas.width, canvas.height)
    context.drawImage(hero, data.car.x, data.car.y, data.car.width, data.car.height)
    context.drawImage(moreCar, data.moreCar.x, data.moreCar.y, data.moreCar.width, data.moreCar.height)
    if (data.gameOver) {
        setInterval(() => {
            context.drawImage(gameOverBac, 0, 0, canvas.width, canvas.height)
            context.fillStyle = "white"
            context.font = "bold 30px Arial"
            context.fillText("Game over", 10, 100)
            context.fillText(`Your score is ${score}`, 10, 60)
            btn.style.display = "block"
        }, 1000)
    }
}

btn.addEventListener("click", function(){
    window.location.reload
})

function update(evnt) {
    if (data.gameOver) return;

    if (evnt.key === "ArrowUp") {
        if (data.car.y > 0) {
            data.car.y -= data.speed
        }
    } else if (evnt.key === "ArrowDown") {
        if (data.car.y + data.car.height < canvas.height) {
            data.car.y += data.speed
        }
    }
}

function ifCheck(a, b) {
    return !(a.x + a.width < b.x || a.x > b.x + b.width || a.y + a.height < b.y || a.y > b.y + b.height)


}

function start() {
    data.moreCar.x -= data.speed - 4
    if (data.moreCar.x < 0) {
        if (!(data.gameOver)) {
            score++
        }
        data.moreCar.x = 300
        data.moreCar.y = Math.random() * (canvas.height - data.moreCar.height)
    }

}

function loop() {
    if (!(data.gameOver)) {
        requestAnimationFrame(loop)
    }
    if (ifCheck(data.car, data.moreCar)) {
        data.gameOver = true

    }
    start()
    drow()
}
loop()


document.addEventListener("keydown", update)