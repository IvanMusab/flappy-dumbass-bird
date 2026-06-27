def on_button_pressed_a():
    global selectedIndex
    if gameState == 0:
        selectedIndex += -1
        if selectedIndex < 0:
            selectedIndex = 4
        drawMenu()
    else:
        Bird.change(LedSpriteProperty.Y, 1)
input.on_button_pressed(Button.A, on_button_pressed_a)

def gameOver(finalScore: number):
    global gameOverLine
    gameOverLine = randint(0, 10)
    if gameOverLine == 1:
        basic.show_string("IT WONT FLAP AGAIN")
    elif gameOverLine == 2:
        basic.show_string("GIT GUD")
    elif gameOverLine == 3:
        basic.show_string("YOU WON'T BE REMEMBERED")
    else:
        basic.show_string("GAME OVER")
    basic.show_string("FINAL SCORE:")
    basic.show_string("" + str((finalScore)))
def _set(newScore: number, newObstacleFrequency: number, newGamePauseFrequency: number, newGameSpeedChange: number):
    global score, obstacleFrequency, gameSpeed, gameSpeedChange
    score = newScore
    obstacleFrequency = newObstacleFrequency
    gameSpeed = newGamePauseFrequency
    gameSpeedChange = newGameSpeedChange

def on_button_pressed_ab():
    global pauseMenu, gameState
    if gameState == 0:
        basic.clear_screen()
        pauseMenu = True
        basic.pause(1000)
        if selectedIndex == 0:
            _set(1, 4, 1500, 1)
            basic.show_string("lol", 120)
        elif selectedIndex == 1:
            _set(2, 3, 1300, 25)
            basic.show_string("EASY", 120)
        elif selectedIndex == 2:
            _set(3, 3, 1000, 50)
            basic.show_string("MEDIUM", 120)
        elif selectedIndex == 3:
            _set(4, 2, 800, 75)
            basic.show_string("HARD", 120)
        else:
            _set(5, 2, 500, 100)
            basic.show_string("why", 120)
        basic.pause(1000)
        gameState = 1
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def on_button_pressed_b():
    global selectedIndex
    if gameState == 0:
        selectedIndex += 1
        if selectedIndex > 4:
            selectedIndex = 0
        drawMenu()
    else:
        Bird.change(LedSpriteProperty.Y, -1)
input.on_button_pressed(Button.B, on_button_pressed_b)

def drawMenu():
    global previousIndex
    if previousIndex != selectedIndex:
        x = 0
        while x <= previousIndex:
            led.plot(x, previousIndex)
            x += 1
    for x2 in range(5):
        led.unplot(x2, selectedIndex)
    if blinkOn:
        x3 = 0
        while x3 <= selectedIndex:
            led.plot(x3, selectedIndex)
            x3 += 1
    previousIndex = selectedIndex
emptyObstacleY = 0
ticks = 0
birdSpawn = False
previousIndex = 0
pauseMenu = False
gameSpeedChange = 0
gameSpeed = 0
obstacleFrequency = 0
score = 0
gameOverLine = 0
Bird: game.LedSprite = None
selectedIndex = 0
gameState = 0
blinkOn = False
obstacle: List[game.LedSprite] = []
index = 0
blinkOn = True
basic.show_leds("""
    # . . . .
    # # . . .
    # # # . .
    # # # # .
    # # # # #
    """)

def on_forever():
    global blinkOn, Bird, birdSpawn, emptyObstacleY, ticks, score
    if gameState == 0:
        if pauseMenu == False:
            drawMenu()
            blinkOn = not (blinkOn)
            basic.pause(200)
    else:
        if birdSpawn != True:
            Bird = game.create_sprite(0, 2)
            Bird.set(LedSpriteProperty.BLINK, 150)
            birdSpawn = True
        while len(obstacle) > 0 and obstacle[0].get(LedSpriteProperty.X) == 0:
            obstacle.remove_at(0).delete()
        for obstacleValue in obstacle:
            obstacleValue.change(LedSpriteProperty.X, -1)
        if ticks % obstacleFrequency == 0:
            emptyObstacleY = randint(0, 4)
            for index2 in range(5):
                if index2 != emptyObstacleY:
                    obstacle.append(game.create_sprite(4, index2))
        for obstacle3 in obstacle:
            if obstacle3.get(LedSpriteProperty.X) == Bird.get(LedSpriteProperty.X) and obstacle3.get(LedSpriteProperty.Y) == Bird.get(LedSpriteProperty.Y):
                game.game_over()
        ticks += 1
        basic.pause(gameSpeed)
        score += score
basic.forever(on_forever)
