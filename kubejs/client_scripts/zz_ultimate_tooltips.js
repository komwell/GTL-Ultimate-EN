// GTL-Ultimate-EN v5.0: texts that are no longer true in this pack. See NOTE.md.
ItemEvents.tooltip(function (event) {
    // Its generator recipes are removed: they gave near-infinite power
    event.addAdvanced('gt_shanhai:primordial_divergence_generator', function (item, advanced, text) {
        for (var i = 0; i < text.size(); i++) {
            if (String(text.get(i).getString()).indexOf('Generates wireless power') >= 0) text.set(i, Text.gray('Makes Zero-Point Energy and Cosmic Dust.'))
        }
    })
    // v5.5. Read in the code: it pays the normal EU. The line "infinity% faster" stays as a joke, its quest gives the real speed
    event.addAdvanced('gt_shanhai:shanhai_nine_industrial', function (item, advanced, text) {
        var LINES = [
            ['of required recipe power', 'Pays the full EU of its recipes, from your wireless grid'],
            ['2,147,483,647 parallels', '274,877,906,816 parallels, shared by up to 128 recipes'],
            ['Default runtime locked', null],
            ['Batch mode: runtime', null]
        ]
        for (var i = text.size() - 1; i >= 0; i--) {
            var line = String(text.get(i).getString())
            for (var j = 0; j < LINES.length; j++) {
                if (line.indexOf(LINES[j][0]) < 0) continue
                if (LINES[j][1] === null) text.remove(i)
                else text.set(i, Text.gold(LINES[j][1]))
                break
            }
        }
    })
    // v5.5. No more blast: gtl-ultimate-fixes
    event.addAdvanced(['gtceu:neutron_activator', 'gtceu:advanced_neutron_activator'], function (item, advanced, text) {
        for (var i = 0; i < text.size(); i++) {
            if (String(text.get(i).getString()).indexOf('it will detonate') >= 0) text.set(i, Text.gold('Above 1.2GeV, it loses all its neutron energy. It does not explode in this pack'))
        }
    })
})
