// Multiblocks: the tooltip of a controller says on which layer it goes, counted from the bottom of the structure.
// The numbers come from the structures themselves, worked out once for the pack: nothing is calculated in the game.
ItemEvents.tooltip(event => {
    const heights = JsonIO.read('kubejs/config/controller_heights.json')
    if (!heights) return
    const range = (from, to) => from == to ? '' + from : from + '-' + to
    Object.keys(heights).forEach(id => {
        const h = heights[id] // [lowest layer, highest layer, smallest height, biggest height], the first layer is 1
        const from = Math.round(h[0]), to = Math.round(h[1]), low = Math.round(h[2]), high = Math.round(h[3])
        const size = range(low, high)
        let text
        if (to == 1) text = '§7Controller: §fbottom layer §7(structure ' + size + ' high)'
        else if (from == to && low == high && from == high) text = '§7Controller: §ftop layer §7(structure ' + size + ' high)'
        else text = '§7Controller: §flayer ' + range(from, to) + ' of ' + size + '§7, from the bottom'
        event.add(id, text)
    })
})
