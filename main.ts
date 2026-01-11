input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Sad)
})
input.onGesture(Gesture.TiltRight, function () {
    basic.showNumber(randint(1, 6))
})
basic.showIcon(IconNames.Heart)
