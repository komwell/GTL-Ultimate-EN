// GTL Ultimate: items of this pack
StartupEvents.registry('item', event => {
    // Reward of the quest "Every Element". The Certificate of Not Being a Noob Anymore stays for the real end.
    event.create('gtl_ultimate:chemist_certificate')
        .displayName("§aChemist's Certificate")
        .texture('gtl_ultimate:item/chemist_certificate')
        .tooltip('§7Every element of the periodic table went through your hands.')
        .maxStackSize(1)
    // v5.5. The sky of the whole world, sold in the Shanhai shop. What they do: server_scripts/zz_ultimate_sky.js
    const sky = (id, name, line) => event.create('gtl_ultimate:' + id)
        .displayName(name)
        .texture('gtl_ultimate:item/' + id)
        .tooltip(line)
        .tooltip('§7Right-click: on. Right-click again: back to normal.')
        .tooltip('§7Works for the whole world and is never used up.')
        .maxStackSize(1)
    sky('eternal_noon', '§6Eternal Noon', '§7The sun stops at its highest point.')
    sky('eternal_midnight', '§9Eternal Midnight', '§7The moon stops at its highest point.')
    sky('clear_sky', '§bClear Sky', '§7No more rain and no more storms.')
})
