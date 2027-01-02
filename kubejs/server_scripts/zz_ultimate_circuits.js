// GTL-Ultimate-EN v5.8: with a Matter Module, one circuit turned into 16 to 96 circuits of the tier below. See NOTE.md.
// A circuit is made of 2 circuits of the tier below, and gives 2 back when it is taken apart: 4 is still a good deal.
// From UEV to MAX it is 8: no circuit up there is made of any circuit, so nothing can loop.
// The two lowest tiers give no more than what is needed to make the circuit again, or it would be an endless loop:
// 2 LV circuits (any of them) make 1 MV circuit, and 2 ULV circuits make 2 LV circuits.
ServerEvents.recipes(function (event) {
    var AMOUNT = 4
    var OTHERS = {
        'gt_shanhai:assembler/material_manipulation/assembler_lv_universal_circuit': 2,
        'gt_shanhai:assembler/material_manipulation/assembler_ulv_universal_circuit_2': 1,
        'gt_shanhai:assembler/circuit_conversion/uev_to_uhv': 8,
        'gt_shanhai:assembler/circuit_conversion/uiv_to_uev': 8,
        'gt_shanhai:assembler/circuit_conversion/uxv_to_uiv': 8,
        'gt_shanhai:assembler/circuit_conversion/opv_to_uxv': 8,
        'gt_shanhai:assembler/circuit_conversion/max_to_opv': 8
    }
    var changed = 0
    event.forEachRecipe({ id: /^gt_shanhai:assembler\/(circuit_conversion|material_manipulation)\/.+$/ }, function (recipe) {
        // A mistake here must never keep the world from opening
        try {
            var id = String(recipe.getId())
            var content = recipe.json.get('outputs').get('item').get(0).getAsJsonObject().get('content').getAsJsonObject()
            if (String(content).indexOf('_universal_circuit') < 0 || content.get('count').getAsInt() < 16) return
            // parseRaw: addProperty would write the number as a text, and the recipe would be lost
            content.add('count', JsonIO.parseRaw(String(OTHERS[id] || AMOUNT)))
            recipe.save()
            changed++
        } catch (error) {
            console.error('zz_ultimate_circuits.js: ' + recipe.id + ': ' + error)
        }
    })
    if (changed != 14) console.error('zz_ultimate_circuits.js: ' + changed + ' recipes changed instead of 14')

    // Shanhai circuits: with the Universe Circuit Reassembly Unit, 4 Universal Circuits made 16 boards, and the Packer turns
    // every board back into a Universal Circuit. 8 boards: the unit is still useful, and a turn gives 4 circuits, not 12.
    var boards = 0
    event.forEachRecipe({ id: /^gt_shanhai:primordial_matter_recombination\/(primordial_matter_recombination_wl_board_[a-z]+_x16|ulv\/wl_board_ulv_4x)$/ }, function (recipe) {
        try {
            var content = recipe.json.get('outputs').get('item').get(0).getAsJsonObject().get('content').getAsJsonObject()
            var amount = content.has('count') ? 'count' : 'actualAmount' // the MV one
            if (content.get(amount).getAsInt() != 16) return
            content.add(amount, JsonIO.parseRaw('8'))
            recipe.save()
            boards++
        } catch (error) {
            console.error('zz_ultimate_circuits.js: ' + recipe.id + ': ' + error)
        }
    })
    if (boards != 15) console.error('zz_ultimate_circuits.js: ' + boards + ' board recipes changed instead of 15')
})
