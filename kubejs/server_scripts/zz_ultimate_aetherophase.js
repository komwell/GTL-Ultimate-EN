// GTL-Ultimate-EN v5.5: a use for Stable Aetherophase, the last product of the Aetherophasic Engine. See NOTE.md.
// Its conduits and its controller asked for about 2.3 million modules of the Forge of the Antichrist, for a machine of an earlier
// tier. The new recipes, and the one that uses Stable Aetherophase, are in kubejs/data/gtl_ultimate/recipes
ServerEvents.recipes(event => {
    event.remove({ id: 'gt_shanhai:suprachronal_assembly_line/aetherophasic/aetherophasic_conduit' })
    event.remove({ id: 'gt_shanhai:suprachronal_assembly_line/aetherophasic/aetherophasic_engine_preview' })
})
