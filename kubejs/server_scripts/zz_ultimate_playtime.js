// GTL-Ultimate-EN v5.2: time played and time away (AFK), counted apart. Command: /playtime. See NOTE.md.
// Away = no click, no look around and no new screen for AFK_MINUTES. These minutes count as away too.
var AFK_MINUTES = 5
var ultimateSeen = {}

function ultimatePlaytimeData(server) {
    var all = server.persistentData
    if (!all.contains('ultimate_afk')) all.put('ultimate_afk', NBT.compoundTag())
    return all.getCompound('ultimate_afk')
}

function ultimateDuration(ticks) {
    var minutes = Math.floor(ticks / 1200)
    return Math.floor(minutes / 60) + ' h ' + (minutes % 60) + ' min'
}

ServerEvents.tick(function (event) {
    var server = event.server
    var now = server.getTickCount()
    if (now % 20 !== 0) return
    server.players.forEach(function (player) {
        var id = String(player.uuid)
        var menu = player.openInventory
        var state = [player.yaw, player.pitch, player.getLastActionTime(), menu.containerId, menu.getCarried().getCount()].join('/')
        var seen = ultimateSeen[id]
        if (!seen || seen.state !== state || now < seen.since) {
            ultimateSeen[id] = { state: state, since: now, away: false }
            return
        }
        var add = 0
        if (seen.away) add = 20
        else if (now - seen.since >= AFK_MINUTES * 1200) {
            seen.away = true
            add = now - seen.since
        }
        if (add > 0) {
            var data = ultimatePlaytimeData(server)
            data.putInt(id, data.getInt(id) + add)
        }
    })
})

PlayerEvents.loggedOut(function (event) {
    delete ultimateSeen[String(event.player.uuid)]
})

ServerEvents.commandRegistry(function (event) {
    event.register(event.commands.literal('playtime').executes(function (ctx) {
        var player = ctx.source.getPlayerOrException()
        var total = player.stats.playTime
        var away = Math.min(total, ultimatePlaytimeData(player.server).getInt(String(player.uuid)))
        player.tell(Text.gold('Played: ').append(Text.white(ultimateDuration(total - away))))
        player.tell(Text.gray('Away (AFK): ' + ultimateDuration(away) + '   Total: ' + ultimateDuration(total)))
        return 1
    }))
})
