# GTL-Ultimate-EN

Automatic updates for the GTL-Ultimate-EN modpack (Minecraft 1.20.1, Forge 47.4.16, Java 21). [Français plus bas](#français).

**[Download the full pack (v5.1, 756 MB)](https://drive.google.com/file/d/1mrTYHbQBNhoSJgH82SZH5_knU-Vbva_A/view)**

This repository only has the files that changed since v5.0, so you need the full pack first.

## Install (players)

1. Install [Prism Launcher](https://prismlauncher.org/) and sign in with your Minecraft account.
2. Download the full pack with the link above. Google Drive says that it cannot scan such a big file: choose **Download anyway**.
3. In Prism, **Add Instance → Import**, choose the pack zip, then **OK**. Do not unzip it.
4. Start the game. A small window looks for updates first, then the game opens.

The pack can use up to 12 GB of memory. If your PC has 16 GB or less, lower it in **Edit → Settings → Memory**.

From then on, updates install themselves each time you start the game. Your worlds, options and key binds are never touched. No internet? Choose **Continue without updating**.

### You already have v5.0 and want to keep your instance

1. Put [packwiz-installer-bootstrap.jar](https://github.com/packwiz/packwiz-installer-bootstrap/releases/tag/v0.0.3) and [packwiz-installer.jar](https://github.com/packwiz/packwiz-installer/releases/tag/v0.5.14) in the `minecraft` folder of the instance.
2. In **Edit → Settings → Custom commands**, turn the custom commands on and paste this in **Pre-launch command**:

```
"$INST_JAVA" -jar packwiz-installer-bootstrap.jar --bootstrap-no-update --bootstrap-main-jar packwiz-installer.jar -s client https://raw.githubusercontent.com/komwell/GTL-Ultimate-EN/stable/pack.toml
```

## Server

Put the same two jars in the server folder, next to `mods`. Stop the server, run this command with Java 21, then start the server again:

```
java -jar packwiz-installer-bootstrap.jar --bootstrap-no-update --bootstrap-main-jar packwiz-installer.jar -g -s server https://raw.githubusercontent.com/komwell/GTL-Ultimate-EN/stable/pack.toml
```

You can put it at the top of your start script. The server and the players must have the same version: restart the server after each update.

---

## Français

**[Télécharger le pack complet (v5.1, 756 Mo)](https://drive.google.com/file/d/1mrTYHbQBNhoSJgH82SZH5_knU-Vbva_A/view)**

Ce dépôt contient seulement les fichiers changés depuis la v5.0 : il faut donc d'abord le pack complet.

### Installer (joueurs)

1. Installe [Prism Launcher](https://prismlauncher.org/) et connecte-toi avec ton compte Minecraft.
2. Télécharge le pack complet avec le lien ci-dessus. Google Drive dit qu'il ne peut pas analyser un fichier aussi gros : choisis **Télécharger quand même**.
3. Dans Prism, **Ajouter une instance → Importer**, choisis le zip du pack, puis **OK**. Ne le décompresse pas.
4. Lance le jeu. Une petite fenêtre cherche d'abord les mises à jour, puis le jeu s'ouvre.

Le pack peut utiliser jusqu'à 12 Go de mémoire. Si ton PC a 16 Go ou moins, baisse cette valeur dans les réglages de l'instance.

Ensuite, les mises à jour s'installent toutes seules à chaque lancement. Tes mondes, tes réglages et tes touches ne sont jamais touchés. Pas d'internet ? Choisis **Continue without updating**.

**Tu as déjà la v5.0 et tu veux garder ton instance :** suis les 2 étapes de « You already have v5.0 » plus haut, avec la même commande.

### Serveur

Mets les deux mêmes jars dans le dossier du serveur, à côté de `mods`. Arrête le serveur, lance la commande de la partie « Server » plus haut avec Java 21, puis redémarre-le. Tu peux la mettre au début de ton script de démarrage. Le serveur et les joueurs doivent avoir la même version : redémarre le serveur après chaque mise à jour.

---

## For the maintainer

- `stable`: what players and the server receive. Every version there passed the checks and was launched in a real game.
- `main`: work in progress. Do not point the game to it.
- **Going back to an older version:** do not just revert the commit, because packwiz deletes every file that leaves `index.toml`. Extract the old commit in a folder and run `java tools/MakeUpdate.java <v5.0 zip> <that folder> . <version> rollback`. `listed.txt` keeps the name of every file ever sent.
