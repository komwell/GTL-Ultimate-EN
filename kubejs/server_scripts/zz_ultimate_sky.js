// GTL-Ultimate-EN v5.5: Eternal Noon, Eternal Midnight and Clear Sky. See NOTE.md.
// They only use the game rules doDaylightCycle and doWeatherCycle: /gamerule gives the normal sky back too.
;(() => {
    const TIMES = { 'gtl_ultimate:eternal_noon': 6000, 'gtl_ultimate:eternal_midnight': 18000 }
    const NAMES = { 6000: 'noon', 18000: 'midnight' }
    const run = (server, command) => server.runCommandSilent(command)
    const tell = (event, text) => event.server.tell(Text.gold(event.player.username + ': ' + text))

    Object.keys(TIMES).forEach(id => ItemEvents.rightClicked(id, event => {
        const data = event.server.persistentData
        const time = TIMES[id]
        // The Overworld decides: another player or a command may have changed the rule meanwhile
        const stopped = !event.server.overworld().gameRules.getBoolean(Java.loadClass('net.minecraft.world.level.GameRules').RULE_DAYLIGHT)
        if (stopped && data.getInt('gtlu_sky_time') === time) {
            data.putInt('gtlu_sky_time', 0)
            run(event.server, 'gamerule doDaylightCycle true')
            tell(event, 'the sun and the moon move again')
        } else {
            data.putInt('gtlu_sky_time', time)
            run(event.server, 'gamerule doDaylightCycle false')
            run(event.server, 'time set ' + time)
            tell(event, 'it is now always ' + NAMES[time])
        }
        event.player.addItemCooldown(event.item, 20)
    }))

    ItemEvents.rightClicked('gtl_ultimate:clear_sky', event => {
        const stopped = !event.server.overworld().gameRules.getBoolean(Java.loadClass('net.minecraft.world.level.GameRules').RULE_WEATHER_CYCLE)
        if (stopped) {
            run(event.server, 'gamerule doWeatherCycle true')
            tell(event, 'rain and storms are back')
        } else {
            run(event.server, 'weather clear')
            run(event.server, 'gamerule doWeatherCycle false')
            tell(event, 'the sky stays clear')
        }
        event.player.addItemCooldown(event.item, 20)
    })
})()
