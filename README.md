# GTL-Ultimate-EN: automatic updates

The files that changed since the v5.0 zip. The game downloads them at launch with [packwiz-installer](https://github.com/packwiz/packwiz-installer).

You still need the full pack first: this repository has no third-party mod.

- `stable`: what players and the server receive. Every version there passed the checks and was launched in a real game.
- `main`: work in progress. Do not point the game to it.

An update never touches worlds, options, key binds or the other mods.

## Going back to an older version

Do not just revert the commit: packwiz deletes every file that leaves `index.toml`, instead of putting the v5.0 one back. Extract the old commit in a folder and run:

`java tools/MakeUpdate.java <v5.0 zip> <that folder> . <version> rollback`

`listed.txt` keeps the name of every file ever sent, so that the tool can put the right content back.
