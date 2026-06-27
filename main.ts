enum RadioMessage {
    a = 18289,
    SetMain = 41740,
    message1 = 49434
}
function MusicAnimation () {
	
}
function GameMusicLoop4 () {
    music.play(music.tonePlayable(523, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(587, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(587, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(659, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(587, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(523, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(440, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(587, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
}
function GameMusicLoop1 () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(294, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(294, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(440, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(311, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
}
function GameMusic () {
    music.setVolume(255)
    music.setTempo(musicSpeed)
    GameMusicLoop1()
    GameMusicLoop2()
    GameMusicLoop1()
    GameMusicLoop1()
    GameMusicLoop2()
    GameMusicLoop1()
    GameMusicLoop1()
    GameMusicLoop2()
    GameMusicLoop3()
    GameMusicLoop4()
    GameMusicLoop3()
    GameMusicLoop3()
    GameMusicLoop4()
    GameMusicLoop3()
    GameMusicLoop3()
    GameMusicLoop4()
}
input.onButtonPressed(Button.A, function () {
    if (gameState == 0) {
        selectedIndex += -1
        if (selectedIndex < 0) {
            selectedIndex = 4
        }
        drawMenu()
    } else if (gameState == 1) {
        Bird.change(LedSpriteProperty.Y, 1)
    }
})
function setDifficulty (newScoreChange: number, newObstacleFrequency: number, newGamePauseFrequency: number, newGameSpeedChange: number, newMinGameSpeed: number) {
    scoreChange = newScoreChange
    obstacleFrequency = newObstacleFrequency
    gameSpeed = newGamePauseFrequency
    gameSpeedChange = newGameSpeedChange
    minGameSpeed = newMinGameSpeed
}
function gameOver (finalScore: number) {
    Bird.delete()
    obstacle3 = 0
    obstacle = []
    radio.sendString("GameOver")
    gameState = 2
    basic.clearScreen()
    for (let index2 = 0; index2 < 2; index2++) {
        basic.showLeds(`
            . # # # .
            # . # . #
            # # . # #
            . # # # .
            . # . # .
            `)
        basic.showLeds(`
            . # # # .
            # . # . #
            # # . # #
            . # # # .
            . # . # .
            `)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
    gameOverLine = randint(0, 10)
    if (gameOverLine == 1) {
        basic.showString("IT WON'T FLAP AGAIN", 70)
    } else if (gameOverLine == 2) {
        basic.showString("GIT GUD")
    } else if (gameOverLine == 3) {
        basic.showString("YOU WON'T BE REMEMBERED", 70)
    } else {
        basic.showString("GAME OVER", 80)
    }
    basic.showString("FINAL SCORE:", 100)
basic.showString("" + (finalScore))
}
input.onButtonPressed(Button.AB, function () {
    radio.sendMessage(RadioMessage.message1)
    if (gameState == 0) {
        basic.clearScreen()
        pauseMenu = true
        basic.pause(1000)
        if (selectedIndex == 0) {
            setDifficulty(1, 4, 1500, 3, 750)
            basic.showString("LOL", 120)
radio.sendValue("musicSpeed", 100)
        } else if (selectedIndex == 1) {
            setDifficulty(2, 3, 1250, 4, 600)
            basic.showString("EASY", 120)
radio.sendValue("musicSpeed", 115)
        } else if (selectedIndex == 2) {
            setDifficulty(3, 3, 1000, 5, 500)
            basic.showString("MEDIUM", 120)
radio.sendValue("musicSpeed", 120)
        } else if (selectedIndex == 3) {
            setDifficulty(4, 2, 800, 6, 400)
            basic.showString("HARD", 120)
radio.sendValue("musicSpeed", 135)
        } else {
            setDifficulty(5, 2, 500, 7, 250)
            basic.showString("why", 120)
radio.sendValue("musicSpeed", 150)
        }
        basic.pause(1000)
        gameState = 1
    } else if (gameState == 2) {
        radio.sendString("Reset")
        control.reset()
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "Menu") {
        MenuMusic()
    } else if (receivedString == "Game") {
        GameMusic()
    } else if (receivedString == "Stop") {
        music.stopAllSounds()
    } else if (receivedString == "GameOver") {
        music.stopAllSounds()
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Funeral), music.PlaybackMode.InBackground)
    } else if (receivedString == "Reset") {
        control.reset()
    }
})
input.onButtonPressed(Button.B, function () {
    if (gameState == 0) {
        selectedIndex += 1
        if (selectedIndex > 4) {
            selectedIndex = 0
        }
        drawMenu()
    } else if (gameState == 1) {
        Bird.change(LedSpriteProperty.Y, -1)
    }
})
function GameMusicLoop3 () {
    music.play(music.tonePlayable(523, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(587, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(587, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(659, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(622, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(659, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
}
radio.onReceivedValue(function (name, value) {
    if (name == "musicSpeed") {
        musicSpeed = value
    }
})
function MenuMusic () {
	
}
radio.onReceivedMessage(RadioMessage.message1, function () {
    MAINMICROSTATE += 1
})
function GameMusicLoop2 () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(294, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(294, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(294, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(220, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(294, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
}
function drawMenu () {
    if (previousIndex != selectedIndex) {
        for (let x = 0; x <= previousIndex; x++) {
            led.plot(x, previousIndex)
        }
    }
    for (let x2 = 0; x2 <= 4; x2++) {
        led.unplot(x2, selectedIndex)
    }
    if (blinkOn) {
        for (let x3 = 0; x3 <= selectedIndex; x3++) {
            led.plot(x3, selectedIndex)
        }
    }
    previousIndex = selectedIndex
}
let score = 0
let emptyObstacleY = 0
let ticks = 0
let birdSpawn = false
let musicCheckGame = false
let previousIndex = 0
let MAINMICROSTATE = 0
let pauseMenu = false
let gameOverLine = 0
let obstacle3 = 0
let minGameSpeed = 0
let gameSpeedChange = 0
let gameSpeed = 0
let obstacleFrequency = 0
let scoreChange = 0
let Bird: game.LedSprite = null
let selectedIndex = 0
let gameState = 0
let musicSpeed = 0
let blinkOn = false
let obstacle: game.LedSprite[] = []
obstacle = []
let index = 0
radio.setGroup(67)
radio.sendMessage(RadioMessage.a)
blinkOn = true
basic.showLeds(`
    # . . . .
    # # . . .
    # # # . .
    # # # # .
    # # # # #
    `)
basic.forever(function () {
    if (MAINMICROSTATE == 0) {
        if (gameState == 0) {
            if (pauseMenu == false) {
                drawMenu()
                blinkOn = !(blinkOn)
                basic.pause(200)
            }
        } else if (gameState == 1) {
            if (musicCheckGame != true) {
                radio.sendString("Game")
                musicCheckGame = true
            }
            if (birdSpawn != true) {
                Bird = game.createSprite(0, 2)
                Bird.set(LedSpriteProperty.Blink, 150)
                birdSpawn = true
            }
            while (obstacle.length > 0 && obstacle[0].get(LedSpriteProperty.X) == 0) {
                obstacle.removeAt(0).delete()
            }
            for (let obstacleValue of obstacle) {
                obstacleValue.change(LedSpriteProperty.X, -1)
            }
            if (ticks % obstacleFrequency == 0) {
                emptyObstacleY = randint(0, 4)
                for (let index22 = 0; index22 <= 4; index22++) {
                    if (index22 != emptyObstacleY) {
                        obstacle.push(game.createSprite(4, index22))
                    }
                }
                score += scoreChange
                gameSpeed += 0 - gameSpeedChange * 1500 / gameSpeed
            }
            for (let obstacle3 of obstacle) {
                if (obstacle3.get(LedSpriteProperty.X) == Bird.get(LedSpriteProperty.X) && obstacle3.get(LedSpriteProperty.Y) == Bird.get(LedSpriteProperty.Y)) {
                    gameOver(score)
                }
            }
            if (gameSpeed < minGameSpeed) {
                gameSpeed = minGameSpeed
            }
            ticks += 1
            basic.pause(gameSpeed)
        } else {
            basic.showString("A+B Reset")
        }
    } else if (MAINMICROSTATE == 1) {
        basic.showLeds(`
            . . # . .
            . # # # .
            . # # # .
            # . . . #
            . . # . .
            `)
        basic.showLeds(`
            . . # . .
            . # # . .
            # # # . .
            . . # . .
            # . . . .
            `)
        basic.showLeds(`
            . . # . .
            . # # # .
            . # # # .
            # . . . #
            . . # . .
            `)
        basic.showLeds(`
            . . # . .
            . . # # .
            . . # # #
            . . # . .
            . . . . #
            `)
    }
})
