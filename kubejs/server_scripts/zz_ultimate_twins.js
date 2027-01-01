// GTL-Ultimate-EN v5.5: recipes that hide each other. See NOTE.md.
// A machine keeps only one recipe when several ask for the same ingredients: amounts do not count.
// It also loses a recipe whose ingredients are the start of the list of another one. Fluids come before items or after
// them, and that changes at each launch: some recipes only worked on some days.
// When both recipes stay and one holds the ingredients of the other, the small one may run instead of the big one.
// The others were shown in JEI but never ran. A different circuit number tells them apart.
ServerEvents.recipes(function (event) {
    var CIRCUITS = {
        // hk3gtl: these three controllers cost the same, only the first one could be made
        // 1 was also the circuit of the MAX Fluid Regulator, made of two of its ingredients
        'gtceu:assembler/industrial_honkai_fuel_concentration_controller': 24,
        'gtceu:assembler/industrial_core_crystallization_controller': 2,
        'gtceu:assembler/industrial_honkai_detector_calibration_controller': 3,
        // OpV 2,147,483,647A and MAX 67,108,864A laser hatches
        'gtmadvancedhatch:assembler/net_laser_input_hatch_opv_2147483647a': 1,
        'gtmadvancedhatch:assembler/net_laser_input_hatch_max_67108864a': 2,
        'gtmadvancedhatch:assembler/net_laser_output_hatch_opv_2147483647a': 1,
        'gtmadvancedhatch:assembler/net_laser_output_hatch_max_67108864a': 2,
        // Shanhai Pattern Generator and Pattern Generator Tool
        'gt_shanhai:assembler/pattern_generator': 1,
        'gtl_enhancedcore:assembler/equipment/pattern_generator': 2,
        // Actinium and Radium: the one with a UV Matter Module hid the one without it
        'gt_shanhai:centrifuge/actinium_radium_nitrate_solution': 24,
        // (the 8 MAX parts of the Suprachronal Assembly Line get circuit 1 in gtl-ultimate-fixes: GTLCore adds them after the scripts)
        // 4, 8 and 16 Honkai Fuel Rods: the 8x could never be made
        'hk3gtl:assembler/approved_hdv_p10': 4,
        'hk3gtl:assembler/approved_hdv_p11': 8,
        'hk3gtl:assembler/approved_hdv_p12': 16,
        // Trifluoroacetic Phosphate Ester: the small recipe ran and left two fluids in the machine
        'kubejs:chemical_reactor/trifluoroacetic_phosphate_ester_from_sodium_ethylate': 24,
        'kubejs:large_chemical_reactor/trifluoroacetic_phosphate_ester_from_sodium_ethylate': 24,
        // Same ingredients and same circuit as Platinum
        'gt_shanhai:distort/wzcz2_palladium_dust': 7,
        // The cheapest Honkai Lattice Circuit Substrate was lost
        'gtceu:assembler/hk3gtl_electronic_honkai_lattice_circuit_substrate': 10,
        // HBV Machine Casing: 8 is the circuit of the MAX Machine Casing
        'hk3gtl:assembler/approved_hbv_r25': 24,
        // Small recipes made of ingredients of a bigger one
        'gtceu:assembler/hk3gtl_research_point_computer': 10,
        'gtceu:assembler/hk3gtl_erosion_research_module': 10,
        'gtceu:assembler/hk3gtl_electronic_honkai_lattice_dielectric_film': 10,
        'gt_shanhai:millennium_engineering/millennium_miniature': 1,
        'gt_shanhai:suprachronal_assembly_line/dimensional_stability_casing_chaos_decomposer': 1,
        'gt_shanhai:suprachronal_assembly_line/dimensional_stability_casing_chaos_extractor': 2,
        'gt_shanhai:assembler/material_manipulation/assembler_annealed_copper_ingot': 24,
        'gt_shanhai:assembler/material_manipulation/assembler_tnt': 24,
        // Worldline Boards: 16 with the Universe Circuit Reassembly Unit, or 4 without it. It could give 4 with it too
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_lv_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_mv_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_hv_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_ev_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_iv_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_luv_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_zpm_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_uv_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_uhv_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_uev_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_uiv_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_uxv_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_opv_x16': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_max_x16': 32,
        'gt_shanhai:primordial_matter_recombination/ulv/wl_board_ulv_4x': 32,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_eternal': 31,
        'gt_shanhai:primordial_matter_recombination/primordial_matter_recombination_wl_board_eternal_8x': 32
    }
    Object.keys(CIRCUITS).forEach(function (id) {
        var found = false
        event.forEachRecipe({ id: id }, function (recipe) {
            found = true
            // A mistake here must never keep the world from opening
            try {
                // recipe.circuit() does not write the ingredients of an existing recipe back
                var items = recipe.json.get('inputs').get('item')
                // It replaces the circuit that the recipe already has
                for (var i = items.size() - 1; i >= 0; i--)
                    if (String(items.get(i)).indexOf('gtceu:circuit') >= 0) items.remove(i)
                items.addAll(JsonIO.parseRaw(
                    '[{"content":{"type":"gtceu:circuit","configuration":' + CIRCUITS[id] + '},"chance":0,"maxChance":10000,"tierChanceBoost":0}]'))
                recipe.save()
            } catch (error) {
                console.error('zz_ultimate_twins.js: ' + id + ': ' + error)
            }
        })
        if (!found) console.error('zz_ultimate_twins.js: missing recipe ' + id)
    })
    // Never ran either, and the recipe that hid them stays: Platinum Group Sludge into slag alone, 16 Essence with a module
    event.remove({ id: 'gt_shanhai:centrifuge/pgs_separation' })
    event.remove({ id: 'gt_shanhai:macerator/essence' })
    // Bio Chaff from 2 Plant Balls never ran: this one asks for 8
    event.remove({ id: 'gt_shanhai:macerator/bio_chaff' })
    // The research of the MAX Suprachronal Circuit took 5 times longer than the one that JEI also shows
    event.remove({ id: 'gt_shanhai:research_station/ultimate/1x_kubejs_suprachronal_max' })
    // It took the Sodium Hexafluoroaluminate of the recipe with Alumina
    event.remove({ id: 'gtceu:electrolyzer/decomposition_electrolyzing_sodium_hexafluoroaluminate' })
    // 178,000 K, and the best coil stops at 96,000 K. The ingot comes from the Plasma Condenser
    event.remove({ id: 'gtceu:electric_blast_furnace/blast_heavy_quark_degenerate_matter' })
    event.remove({ id: 'gtceu:electric_blast_furnace/blast_heavy_quark_degenerate_matter_gas' })
})
