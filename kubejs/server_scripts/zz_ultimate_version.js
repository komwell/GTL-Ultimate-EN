// GTL-Ultimate-EN v5.6: tells each player the version of the server. The message is in client_scripts/zz_ultimate_version.js.
PlayerEvents.loggedIn(function (event) {
    var file = JsonIO.read('kubejs/config/pack_version.json')
    if (file && file.version) event.player.sendData('gtl_ultimate_version', { version: String(file.version) })
})
