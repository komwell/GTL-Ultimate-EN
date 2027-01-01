// GTL-Ultimate-EN v4: hides what the pack disables and explains the changes in the tooltips. See NOTE.md.
JEIEvents.hideItems(function (event) {
    event.hide([
        // v5.5. No recipe makes it, and nothing needs it
        'gt_shanhai:worldline_cracking_hub',
        // v5.5. They break ores placed in the world: nothing to find on an island, and no craft needs them
        'gtceu:steam_miner',
        'gtmthings:lv_digital_miner',
        'gtmthings:mv_digital_miner',
        'gtmthings:hv_digital_miner',
        'gt_shanhai:guixu_penrose_containment_field',
        'gt_shanhai:tianjie_navigation_tower',
        'gt_shanhai:black_hole_containment',
        // v5.5. Its 6 catalysts are not in the game: it could be built but never ran
        'gt_shanhai:absolute_quantum_perfect_purification_unit',
        'gt_shanhai:guixu_kerr_singularity_engine',
        'gt_shanhai:kerr_orbit_blank',
        'gt_shanhai:kerr_orbit_preform',
        'gt_shanhai:kerr_oriented_core',
        'gt_shanhai:kerr_spacetime_laminate',
        'gt_shanhai:kerr_fractured_core',
        'gt_shanhai:primordial_world_fragments_collector',
        'gt_shanhai:box_system_central_controller',
        'gt_shanhai:advanced_mass_fabricator',
        'gt_shanhai:primordial_chaotic_ephemeral_deconstruction_crystallization_furnace',
        'gt_shanhai:primordial_assembly_line_module',
        'gt_shanhai:primordial_myriad_proliferation_core',
        'gt_shanhai:primordial_void_induction_armature',
        'gt_shanhai:proxy_executor',
        'gt_shanhai:matter_copier',
        'dishanhai:proxy_resonance_core_mk1',
        'dishanhai:proxy_resonance_core_mk1a',
        'dishanhai:proxy_resonance_core_mk1b',
        'dishanhai:proxy_resonance_core_mk2',
        'dishanhai:proxy_resonance_core_mk2a',
        'dishanhai:proxy_resonance_core_mk2b',
        'dishanhai:proxy_resonance_core_mk3',
        'dishanhai:proxy_resonance_core_mk3a',
        'dishanhai:proxy_resonance_core_mk3b',
        'dishanhai:proxy_resonance_core_mk4',
        'dishanhai:proxy_resonance_core_mk4a',
        'dishanhai:proxy_resonance_core_mk4b',
        'dishanhai:proxy_resonance_core_mk5',
        'dishanhai:proxy_resonance_core_mk5a',
        'dishanhai:proxy_resonance_core_mk5b',
        'dishanhai:proxy_resonance_core_mk6',
        'dishanhai:proxy_resonance_core_mk6a',
        'dishanhai:proxy_resonance_core_mk6b',
        'gt_shanhai:world_line_stripping_oscillation_generator'
    ])
})

// v5.5. The Infinity Cells and the Super Disk Arrays full of them filled the search. They keep working, and they come back here
// with the switch of kubejs/config/infinity_cells.json. The storage cells of GTLCore stay: they have a craft.
JEIEvents.hideItems(function (event) {
    var config = JsonIO.read('kubejs/config/infinity_cells.json')
    if (config && String(config.enabled) === 'true') return
    var allow = {}
    if (config && config.allow) config.allow.forEach(function (line) { allow[String(line).trim().split(/\s+/)[0]] = true })
    var full = []
    event.allIngredients.forEach(function (stack) {
        var id = String(stack.id)
        var nbt = stack.nbt
        if (id === 'expatternprovider:infinity_cell' || id === 'sh_common_lib:infinity_cell') {
            if (!(nbt && nbt.record && allow[String(nbt.record.id)])) full.push(stack.strongNBT())
        } else if (id === 'gt_shanhai:super_disk_array') {
            // An empty one only has its charge
            if (nbt && nbt.getAllKeys().stream().anyMatch(function (key) { return String(key) !== 'internalCurrentPower' })) full.push(stack.strongNBT())
        }
    })
    if (full.length) event.hide(full)
    console.info('Infinity Cells hidden in JEI: ' + full.length)
})

// Recipe pages that only belonged to disabled machines
JEIEvents.removeCategories(function (event) {
    event.remove([
        // v5.5. The Disassembler has no recipe: its page was only noise
        'gtceu:disassembly',
        'gtceu:primordial_matter_deconstruction',
        'gtceu:primordial_myriad_ascension_tier_1',
        'gtceu:primordial_myriad_ascension_tier_2',
        'gtceu:primordial_power_generator'
    ])
})

ItemEvents.tooltip(function (event) {
    event.add([
        'gt_shanhai:primordial_world_fragments_collector',
        'gt_shanhai:box_system_central_controller',
        'gt_shanhai:advanced_mass_fabricator',
        'gt_shanhai:primordial_chaotic_ephemeral_deconstruction_crystallization_furnace',
        'gt_shanhai:primordial_assembly_line_module',
        'gt_shanhai:primordial_myriad_proliferation_core',
        'gt_shanhai:primordial_void_induction_armature',
        'gt_shanhai:proxy_executor',
        'gt_shanhai:matter_copier',
        'dishanhai:proxy_resonance_core_mk1',
        'dishanhai:proxy_resonance_core_mk1a',
        'dishanhai:proxy_resonance_core_mk1b',
        'dishanhai:proxy_resonance_core_mk2',
        'dishanhai:proxy_resonance_core_mk2a',
        'dishanhai:proxy_resonance_core_mk2b',
        'dishanhai:proxy_resonance_core_mk3',
        'dishanhai:proxy_resonance_core_mk3a',
        'dishanhai:proxy_resonance_core_mk3b',
        'dishanhai:proxy_resonance_core_mk4',
        'dishanhai:proxy_resonance_core_mk4a',
        'dishanhai:proxy_resonance_core_mk4b',
        'dishanhai:proxy_resonance_core_mk5',
        'dishanhai:proxy_resonance_core_mk5a',
        'dishanhai:proxy_resonance_core_mk5b',
        'dishanhai:proxy_resonance_core_mk6',
        'dishanhai:proxy_resonance_core_mk6a',
        'dishanhai:proxy_resonance_core_mk6b',
        'gt_shanhai:world_line_stripping_oscillation_generator'
    ], '§cDisabled in this pack')
    event.add(['wzrm', 'wzjc', 'wzcz1', 'wzxc', 'wzsb', 'wzax', 'wzcz2', 'wzqs', 'wzgl', 'wzhy', 'wzsw', 'wzcx', 'wzdf', 'wzyh', 'wzcz3'].map(function (id) { return 'dishanhai:' + id }),
        '§7Several in the parallel slot: 16 give x2 parallel, 32 give x3, 48 give x4, 64 give x5')
    event.add('gt_shanhai:primordial_mass_energy_core', '§7Makes 67,108,864 EU/t with an empty slot, and 268,435,456 EU/t at most with a Matter Module')
    event.add(['gt_shanhai:divergence_engine', 'gtladditions:thread_modifier_hatch'], '§7Its threads divide the EU of the recipes by 4 at most')
    event.add('gt_shanhai:divergence_engine', '§7Its threads let a machine run several recipes at once. They share the parallel')
    event.add('gt_shanhai:maintenance_hatch', '§cIts bypass is disabled in this pack: §7machines keep all their normal requirements')
    event.add('gt_shanhai:eternal_gregtech_workshop_eye_of_harmony_module', '§7Every parallel costs what the real Eye of Harmony costs: 5.28 P EU, 1,024,000 B of Hydrogen and 1,024,000 B of Helium')
    event.add([
        'gt_shanhai:eternal_gregtech_workshop_fusion_module',
        'gt_shanhai:eternal_gregtech_workshop_extra_module'
    ], '§7Its recipes use their normal EU, reduced by the Workshop discount')
})
