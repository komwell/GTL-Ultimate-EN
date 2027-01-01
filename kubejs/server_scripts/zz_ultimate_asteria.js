// GTL-Ultimate-EN v5.5: the asteroid drilling of the ASTERIA gives 16 times more. See NOTE.md.
// It gave less ore per EU than the Space Elevator, which comes earlier. Its Planetary Extraction Beam does not change here.
ServerEvents.recipes(function (event) {
    var TIMES = 16
    event.forEachRecipe({ id: /^gt_shanhai:asteria_mining\/.+$/ }, function (recipe) {
        // A mistake here must never keep the world from opening
        try {
            var outputs = recipe.json.get('outputs')
            if (outputs === null || !outputs.has('item')) return
            var items = outputs.get('item')
            for (var i = 0; i < items.size(); i++) {
                var content = items.get(i).getAsJsonObject().get('content').getAsJsonObject()
                // parseRaw: addProperty would write the number as a text, and the recipe would be lost
                if (content.has('count')) content.add('count', JsonIO.parseRaw(String((content.get('count').getAsInt() * TIMES) | 0)))
            }
            recipe.save()
        } catch (error) {
            console.error('zz_ultimate_asteria.js: ' + recipe.id + ': ' + error)
        }
    })
})
