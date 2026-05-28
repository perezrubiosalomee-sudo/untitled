namespace SpriteKind {
    export const jugador = SpriteKind.create()
}
let puerta: Sprite = null
let cuaderno: Sprite = null
let profesor: Sprite = null
let jugador: Sprite = null
info.setLife(3)
info.setScore(0)
scene.setBackgroundColor(15)
forever(function () {
    jugador = sprites.create(img`
        . . . . . . 5 . 5 . . . . . . . 
        . . . . . f 5 5 5 f f . . . . . 
        . . . . f 1 5 2 5 1 6 f . . . . 
        . . . f 1 6 6 6 6 6 1 6 f . . . 
        . . . f 6 6 f f f f 6 1 f . . . 
        . . . f 6 f f d d f f 6 f . . . 
        . . f 6 f d f d d f d f 6 f . . 
        . . f 6 f d 3 d d 3 d f 6 f . . 
        . . f 6 6 f d d d d f 6 6 f . . 
        . f 6 6 f 3 f f f f 3 f 6 6 f . 
        . . f f d 3 5 3 3 5 3 d f f . . 
        . . f d d f 3 5 5 3 f d d f . . 
        . . . f f 3 3 3 3 3 3 f f . . . 
        . . . f 3 3 5 3 3 5 3 3 f . . . 
        . . . f f f f f f f f f f . . . 
        . . . . . f f . . f f . . . . . 
        `, SpriteKind.jugador)
    profesor = sprites.create(img`
        ........................
        .......ffff.............
        .....fff22fff...........
        ....fff2222fff..........
        ...fffeeeeeefff.........
        ...ffe222222eef.........
        ...fe2ffffff2ef.........
        ...ffffeeeeffff......cc.
        ..ffefbf44fbf3ff....cdd.
        ..ffefbf44fbfeff...cddc.
        ..fee4dddddd4eef.ccddc..
        .fdfeeddddd4eeffecddc...
        .fbffee4444ee4fddccc....
        .fbf4f222222f1edde......
        .fcf.f222222f44ee.......
        ..ff.f445544f...........
        .....ffffffff...........
        ......ff..ff............
        ........................
        ........................
        ........................
        ........................
        ........................
        ........................
        `, SpriteKind.Player)
    cuaderno = sprites.create(img`
        b b b b b b b b b b b b b b b b 
        b c b a 3 3 3 3 3 3 3 3 a b c b 
        b b a 3 3 3 3 3 3 3 3 3 3 a b b 
        b b 3 3 3 3 3 3 3 3 3 3 3 3 b b 
        b b 3 3 3 3 3 3 3 3 3 3 3 3 b b 
        b b 3 3 3 3 3 3 3 3 3 3 3 3 b b 
        b b 3 3 3 3 3 3 3 3 3 3 3 3 b b 
        b b 3 3 3 3 3 3 3 3 3 3 3 3 b b 
        b b 1 3 3 3 3 3 3 3 3 3 3 1 b b 
        b b 1 3 3 3 3 3 3 3 3 3 3 1 b b 
        b b 3 1 3 3 3 3 3 3 3 3 1 3 b b 
        b b 3 3 1 1 1 1 1 1 1 1 3 3 b b 
        b b c 3 3 3 3 3 3 3 3 3 3 c b b 
        b b b c c c c c c c c c c b b b 
        b c b b b b b b b b b b b b c b 
        b b b b b b b b b b b b b b b b 
        `, SpriteKind.Player)
    puerta = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Player)
})
