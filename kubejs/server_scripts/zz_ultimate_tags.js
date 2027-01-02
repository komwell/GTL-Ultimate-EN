// The Worldline Eternal Judgment Board had a circuit tag that no recipe uses. A filter on gtceu:circuits/* took it with the
// circuits, and it stayed stuck in the Packer: it is not the circuit of any tier. See NOTE.md.
ServerEvents.tags('item', event => {
    event.remove('gtceu:circuits/eternal', 'dishanhai:wl_board_eternal')
})
