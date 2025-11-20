let canvas = document.querySelector("canvas")
let context = canvas.getContext('2d')



function Hero(x, y, width, height) {
    let hero = new Image()
    let bacgImg = new Image()
    hero.src = "./img/hero.png"
    bacgImg.src = "img/bacground.png"

    this.x = x
    this.y = y
    this.width = width
    this.height = height

    let delta = 5

    this.render = () => {
        context.drawImage(bacgImg, 0, 0, canvas.width, canvas.height)
        context.drawImage(hero, this.x, this.y, this.width, this.height)
    }
    this.goRight = () => {
        if (this.x + this.width < canvas.width) {
            this.x += delta
        }
    }
    this.goLeft = () => {
        if (this.x > 0) {
            this.x -= delta
        }
    }
    this.goDown = () => {
        if (this.y + this.height < canvas.height) {
            this.y += delta
        }
    }
    this.goUp = () => {
        if (this.y > 0) {
            this.y -= delta
        }
    }

}




let data = new Hero(20, 20, 40, 40)


function render() {
    context.clearRect(0, 0, canvas.width, canvas.height)
    data.render()
}

function loop() {
    requestAnimationFrame(loop)
    render()
}
loop()

function start(evnt) {
    if (evnt.key == "ArrowRight") {
        data.goRight()
    } else if (evnt.key == "ArrowLeft") {
        data.goLeft()
    } else if (evnt.key == "ArrowDown") {
        data.goDown()
    } else if (evnt.key == "ArrowUp") {
        data.goUp()
    }
}

function Faire(x, y, w, h) {

    this.x = x
    this.y = y
    this.width = w
    this.height = h


    this.faire = () => {
        let knife = new Image()
        knife.src = "img/klipartz.png"
        context.drawImage(knife, this.x, this.y, this.width, this.height)
    }
}

let knife = new Faire(data.x, data.y, 20, 20);

function foo() {
  requestAnimationFrame(foo);
  knife.faire();
  knife.x += 10;
}

document.addEventListener("keydown", function (el) {
  if (el.code === "KeyF") { 
    foo();
  }
});



document.addEventListener("keydown", start)
