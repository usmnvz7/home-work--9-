
const input    = document.querySelector('.input')
const button   = document.querySelector('.btn')
const gameTime = document.querySelector('.time')
const gameBox  = document.querySelector('.game__box')



let score = 0
let time  = 0
let interval = 0;

button.addEventListener('click', () => {
    if(input.value > 4) {
        time = input.value
        input.value = ''
        gameBox.innerHTML = ''
        score = 0
        startGame()
    }else {
        alert('Для старта минимум 5 секунд')
    }
})

gameBox.addEventListener('click', (event) => {
    if(event.target.classList.contains('ball')) {
        score++
        event.target.remove()
        createBall()
    }
})

function startGame() {
    button.disabled = true
    gameTime.innerHTML = time
    interval =  setInterval(() => decreaseTime(), 1000);
    createBall()
}



function decreaseTime() {
    if(time == 1) {
        gameTime.innerHTML = 0
        endGame()
    }else {
        gameTime.innerHTML = --time
    }
}

function endGame() {
    gameBox.innerHTML = `<h2 class="result">Вы набрали ${score}</h2>`
    button.disabled = false
    clearInterval(interval)
}

function createBall() {
    let ball = document.createElement('div')
    ball.classList.add('ball')
    
    let size = random(20, 100)
    
    ball.style.width = size + 'px'
    ball.style.height = size + 'px'

    let colors = ['red','blue','green','purple','cyan','yellow','grey','white']
    ball.style.background = colors[random(0, 7)]

    //gameBox.style.background = colors[random(0, 7)] для фона если что

    let shapes = ['triangle','circle','square','star','message','pentagon','heptagon']
    let shape = {
        triangle : 'polygon(50% 0%, 0% 100%, 100% 100%)',
        circle : 'circle(50% at 50% 50%)',
        square : 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
        star : 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
        message : 'polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)',
        pentagon : 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
        heptagon : 'polygon(50% 0%, 90% 20%, 100% 60%, 75% 100%, 25% 100%, 0% 60%, 10% 20%)'
    }
    //console.log(shape[shapes[random(0, 3)]]); чисто проверка
    
    
    ball.style.clipPath = shape[shapes[random(0, 6)]]
    
    let params = gameBox.getBoundingClientRect()
    
    let topValue = random(0,params.height - size)
    let leftValue = random(0,params.width - size)
    
    ball.style.top = topValue + 'px'
    ball.style.left = leftValue + 'px'
    
    gameBox.append(ball)
}

function random(min,max) {
    return Math.floor(Math.random() * (max + 1 - min ) + min)
}