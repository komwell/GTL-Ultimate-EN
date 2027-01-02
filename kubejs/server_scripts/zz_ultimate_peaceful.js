// GTL-Ultimate-EN v5.9: new worlds start in Peaceful. See NOTE.md.
// Only the Slime Ball came much too late without slimes: the ME Packing Tape and the Pattern Tape need it early.
ServerEvents.recipes(function (event) {
    event.recipes.gtceu.mixer('gtl_ultimate:slime_ball')
        .itemInputs('gtceu:sticky_resin', 'minecraft:clay_ball')
        .itemOutputs('minecraft:slime_ball')
        .duration(100)
        .EUt(16)
})
