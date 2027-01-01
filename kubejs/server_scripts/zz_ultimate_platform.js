// GTL-Ultimate-EN v5.5: the first WFV Machine Casings. See NOTE.md.
// The World Maintenance Trial Platform needs 5,119,536 of them before the normal recipe opens. The first recipe took
// 4 IWV Machine Casings for each one, it takes 2 now.
ServerEvents.recipes(function (event) {
    var changed = 0
    event.forEachRecipe({ id: 'hk3gtl:industrial_process_i16/bootstrap_voltage_machine_casing_wfv' }, function (recipe) {
        var items = recipe.json.get('inputs').get('item')
        for (var i = 0; i < items.size(); i++) {
            var content = items.get(i).getAsJsonObject().get('content').getAsJsonObject()
            if (String(content).indexOf('hk3gtl:voltage_machine_casing_iwv') < 0) continue
            content.add('count', JsonIO.parseRaw('2'))
            changed++
        }
        recipe.save()
    })
    if (changed !== 1) console.error('WFV Machine Casing: recipe not found')
})
