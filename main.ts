controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
	
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let jump: Sprite = null
    controller.moveSprite(jump)
})
scene.setBackgroundImage(assets.image`myImage`)
info.setLife(3)
