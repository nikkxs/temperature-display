let FAREN = 0
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.temperature())
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(FAREN)
})
basic.forever(function () {
    FAREN = input.temperature() * 1.8 + 32
})
