// GTL-Ultimate-EN v5.5: HK3 quests that ask to run a recipe once. See NOTE.md.
// In the quest files: a task of type "custom" with a tag such as "hk3_batch_industrial_dispatch_conductor".
// HK3GTL remembers every recipe a team has finished. Its own quests only cover the ones of its list.
FTBQuestsEvents.customTask(function (event) {
    var process = null
    event.task.tags.forEach(function (tag) {
        var name = String(tag)
        if (name.indexOf('hk3_batch_') === 0) process = name.substring(10)
    })
    if (process === null) return
    var Bridge = Java.loadClass('com.sirin.hk3gtl.common.integration.Hk3QuestProgressBridge')
    var Teams = Java.loadClass('com.sirin.hk3gtl.common.research.Hk3ResearchTeams')
    event.checkTimer = 40
    event.check = function (data, player) {
        if (data.progress > 0) return
        var team = Teams.scope(player.server, player.uuid)
        if (Bridge.facts(player.server, team).processes().contains(process)) data.progress = 1
    }
})
