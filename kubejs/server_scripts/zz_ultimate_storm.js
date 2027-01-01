// GTL-Ultimate-EN v5.5: storm recipes, a use for the Time-Phase Solidification Weather Anchor. See NOTE.md.
// Same ingredients and time as the normal recipe of the Lightning Processor, 4 times the output, only while it thunders.
// At least ZPM power, the tier of the Weather Anchor: a natural storm must not skip a tier (the normal Nether Star needs zero gravity).
// Circuit 24 keeps them apart from the normal recipes.
ServerEvents.recipes(event => {
    const ZPM = 122880
    const storm = (name, items, fluids, output, EUt, duration) => {
        const recipe = event.recipes.gtceu.lightning_processor('gtl_ultimate:storm_' + name)
            .circuit(24).itemInputs(items).itemOutputs(output).EUt(EUt).duration(duration).thunder(0.5)
        if (fluids.length) recipe.inputFluids(fluids)
    }
    storm('rare_earth_fluoride', ['gtceu:alunite_dust'], ['gtceu:rare_earth_chlorides 60000', 'gtceu:hydrofluoric_acid 2000'],
        '4x gtceu:naquadah_contain_rare_earth_fluoride_dust', 491520, 80)
    storm('thaumium', ['8x gtceu:infused_gold_dust', '8x gtceu:iron_dust', '16x gtceu:lapis_dust'], ['gtceu:distilled_water 1000'],
        '64x gtceu:thaumium_dust', ZPM, 96)
    storm('reinforced_deepslate', ['minecraft:deepslate', 'gtceu:echo_shard_block', '4x kubejs:echobone'], ['gtceu:echo_shard 1440'],
        '4x minecraft:reinforced_deepslate', ZPM, 40)
    storm('echo_bone', ['minecraft:bone'], ['gtceu:echo_shard 144'], '4x kubejs:echobone', ZPM, 80)
    storm('nether_star', ['4x minecraft:soul_sand', '3x minecraft:wither_skeleton_skull'], [], '4x minecraft:nether_star', ZPM, 20)
})
