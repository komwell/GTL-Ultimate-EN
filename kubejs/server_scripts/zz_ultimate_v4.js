// GTL-Ultimate-EN v4: recipes of the disabled Shanhai machines. See NOTE.md.
ServerEvents.recipes(function (event) {
    event.remove({ id: 'gt_shanhai:assembler/machine/primordial_world_fragments_collector' })
    // v5.2. Tier 2 to 7 Rockets: the previous rocket alone in a crafting table made each one.
    // Now the Tier 1 recipe with parts of their tier, in kubejs/data/gtl_ultimate/recipes
    event.remove({ id: /^kubejs:rocket_upgrade_t\d_to_t\d$/ })
    // Replaced by the recipes in kubejs/data/gtl_ultimate/recipes
    event.remove({ id: 'gt_shanhai:element_copying/replication/element_copying_astral_array' })
    event.remove({ id: 'gt_shanhai:spacetime_distortion/quantum_reality/compressed_astral_array_easy' })
    event.remove({ id: 'gt_shanhai:spacetime_distortion/quantum_reality/star_gate_crystal_slurry' })
    event.remove({ id: 'gt_shanhai:spacetime_distortion/quantum_reality/strange_annihilation_fuel_rod_easy' })
    // Platinum Refining Matrix and Lanthanide Refining Hub: same recipes with lower yields
    event.remove({ id: /^gtl_enhancedcore:platinum_refining\/.*/ })
    event.remove({ id: /^gtl_enhancedcore:lanthanide_refining\/.*/ })
    // Polyethylene from carbon and water: moved to HV
    event.remove({ id: 'gt_shanhai:chemical_reactor/fluid_processing/chemical_reactor_polyethylene_oxygen' })
    // Logical Compute Hatch: moved to UXV, with a Super Computer
    event.remove({ id: 'gt_shanhai:primordial_matter_recombination/machine/primordial_matter_recombination' })
    // Full maintenance hatch (cleanrooms and gravity) from 1 Maintenance Hatch and 2 dyes at MV: its normal craft is UXV
    event.remove({ id: 'gt_shanhai:assembler/wzcz/assembler_dye_law_cleaning_gravity_configuration_maintenance_hatch' })
    // Universe Simulation Core from a single Eye of Harmony at LV: only its shop price stays
    event.remove({ id: 'gt_shanhai:assembler/machine/primordial_universe_simulation_core' })
    event.remove({ id: 'gt_shanhai:primordial_myriad_ascension_tier/primordial_myriad_ascension_tier_1' })
    event.remove({ id: 'gt_shanhai:primordial_myriad_ascension_tier/primordial_myriad_ascension_tier_2' })
    event.remove({ id: 'gt_shanhai:primordial_power_generator/power_generation/zero_point_energy' })
    // Proxy -> Super Pattern Buffer in a crafting table: proxies are now given early, so it is an Assembler recipe
    // that needs a UIV Electric Motor (not consumed), in kubejs/data/gtl_ultimate/recipes
    event.remove({ id: 'gtl_enhancedcore:conversion/me_super_pattern_buffer' })
    // GTLAdditions dropped Heart Of The Universe and the Advanced Chemical Plant: same three recipes with their successors
    event.remove({ id: 'gt_shanhai:assembler_module/advanced/god_forge_mod' })
    event.remove({ id: 'gt_shanhai:assembler_module/guixu_vision_core' })
    event.remove({ id: 'gt_shanhai:suprachronal_assembly_line/creative/wzcz3' })
    // The Colored Lenses quest gives endless gem lenses: grinding them gave endless gem and nether star dust
    event.remove({ id: /^gtceu:macerator\/macerate_(diamond|emerald|ruby|sapphire|amethyst|nether_star)_lens$/ })
    // Titanium casings: the free Large Fragment Collector Kit gave 500 titanium in LV
    event.remove({ id: 'gtceu:arc_furnace/arc_stable_machine_casing' })
    event.remove({ id: 'gtceu:macerator/macerate_stable_machine_casing' })
    // v5.0. Cheat recipes left by the author, near-infinite resources from water
    event.remove({ id: 'gt_shanhai:cosmos_simulation/miracle_cosmos' })
    // v5.0. Generators that made 9,221,474,836,470,000,000 EU/t from a Dark Energy Multiplier that is never used up
    event.remove({ id: 'gt_shanhai:rocket_engine/power_generation/rocket_engine' })
    event.remove({ id: 'gt_shanhai:steam_turbine/power_generation/steam_turbine_dark_energy_multiplier' })
    event.remove({ id: 'gt_shanhai:genesis_engine/power_generation/genesis_engine_dark_energy_multiplier' })
    event.remove({ id: 'gt_shanhai:supercritical_steam_turbine/power_generation/supercritical_steam_turbine' })
    event.remove({ id: 'gt_shanhai:hyper_reactor/power_generation/hyper_excitation' })
    event.remove({ id: 'gt_shanhai:large_naquadah_reactor/power_generation/large_naquadah_reactor' })
    event.remove({ id: 'gt_shanhai:semi_fluid_generator/power_generation/semi_fluid_generator' })
    event.remove({ id: 'gt_shanhai:annihilate_generator/power_generation/annihilate_generator_dark_energy_multiplier' })
    event.remove({ id: 'gt_shanhai:naquadah_reactor/power_generation/naquadah_reactor' })
    event.remove({ id: 'gt_shanhai:dyson_sphere/power_generation/dyson_sphere' })
    event.remove({ id: 'gtceu:advanced_hyper_reactor/power_generation/concentration_mixing_hyper_fuel' })
    // v5.0. Crystal Matrix fluid (UXV) from a diamond and nether star ingot, at HV
    event.remove({ id: 'gt_shanhai:extractor/fluids/crystal_matrix_ingot' })
    // v5.0. Void Induction Armature: disabled machine, and no longer an ingredient of the Dark Energy Multiplier
    event.remove({ id: 'gt_shanhai:chemical_bath/ulv/primordial_void_induction_armature' })
    // v5.0. Proxy Executor: ran any recipe of any machine without EU. Its cores have no recipe left either
    event.remove({ id: 'gt_shanhai:assembler/proxy_executor/proxy_executor' })
    // v5.0. Molecular Assembler Matrix and its parts: ZPM and without research, in kubejs/data/gtl_ultimate/recipes. Its casing: gtl-ultimate-fixes
    event.remove({ id: 'gtceu:assembly_line/molecular_assembler_matrix' })
    event.remove({ id: 'gtceu:assembly_line/me_molecular_assembler_io' })
    event.remove({ id: 'gtceu:assembly_line/me_craft_pattern_container' })
    event.remove({ id: 'gtceu:assembly_line/me_craft_parallel_core' })
    event.remove({ id: 'gtceu:assembly_line/me_craft_speed_core' })
    // v5.0. Machines without any use: disabled in config/gt_shanhai/machine/multiblock_registry.json
    event.remove({ id: 'gt_shanhai:crafting_shaped/me_system/box_system_central_controller' })
    event.remove({ id: 'gt_shanhai:crafting_shaped/me_system/advanced_mass_fabricator' })
    // v5.0. Primordial modules made from one of each machine in an Assembler: only the Matter Recombinator recipes stay
    event.remove({ id: 'gt_shanhai:assembler/machine/primordial_molecular_rift_core' })
    event.remove({ id: 'gt_shanhai:assembler/machine/primordial_tianqiong_assembly_core' })
    event.remove({ id: 'gt_shanhai:assembler/machine/primordial_supercritical_matter_generation_core' })
    event.remove({ id: 'gt_shanhai:assembler/machine/primordial_multidimensional_implosion_core' })
    event.remove({ id: 'gt_shanhai:assembler/machine/primordial_worldline_traversal_matrix' })
    // v5.0. Certificate of Not Being a Noob Anymore: the trophy of the last HK3 quest, it cannot be crafted any more
    event.remove({ id: 'gtladditions:nightmare_crafting/nan_certificate' })
    event.remove({ id: 'greythings:precision_assembler/nan_certificate' })
    event.remove({ id: 'gt_shanhai:assembler/machine/primordial_flame_cracking_kiln' })
    // v5.0. Same recipe as dishanhai:matter_module_casting_genesis_embryo, which is easier now (UEV Matter Module loop)
    event.remove({ id: 'gt_shanhai:matter_module_casting/matter_module_casting_genesis_embryo' })
    // v5.0. Millennium Joint: its 8 Central Graviton Flow Regulators were 95% of the price of the Millennium Stars.
    // Same recipe with 32 Chaotic Energy Cores, in kubejs/data/gtl_ultimate/recipes
    event.remove({ id: "gt_shanhai:suprachronal_assembly_line/millennium_stars/millennium_joint" })
    // v5.5. Absolute Quantum Perfect Purification Unit: its 6 catalysts are not in the game, it could never run
    event.remove({ id: 'dishanhai:primordial_matter_recombination/primordial_matter_recombination_absolute_quantum_purification' })
    // v5.0. Guixu Kerr Singularity Engine: it only runs with the Penrose Containment Field, which cannot be obtained
    ;["assembler/guixu_kerr_singularity_engine", "assembler/guixu_kerr_singularity_engine_expansion", "assembler/kerr_laminate_beam_guidance",
        "guixu_matter_decompression/kerr_orbit_blank", "guixu_matter_decompression/kerr_core_rework",
        "guixu_matter_decompression/aetherophasic_kerr_core_rework", "guixu_matter_decompression/kerr_preform_rework"
    ].forEach(function (id) { event.remove({ id: "gt_shanhai:" + id }) })
})
