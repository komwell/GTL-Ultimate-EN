// GTL-Ultimate-EN v5.6: shows the version of the pack in the chat when you join a world or a server. See NOTE.md.
function gtlPackVersion() {
    var file = JsonIO.read('kubejs/config/pack_version.json')
    return file && file.version ? String(file.version) : '?'
}

ClientEvents.loggedIn(function (event) {
    event.player.tell(Text.gold('GTL-Ultimate-EN ').append(Text.aqua('v' + gtlPackVersion())))
})

// The server sends its own version: both must be the same
NetworkEvents.dataReceived('gtl_ultimate_version', function (event) {
    var server = String(event.data.getString('version'))
    var mine = gtlPackVersion()
    if (!server || server === mine) return
    event.player.tell(Text.red('The server is on v' + server + ' and you are on v' + mine + '. Restart your game to update. If nothing changes, the server has to update.'))
})
