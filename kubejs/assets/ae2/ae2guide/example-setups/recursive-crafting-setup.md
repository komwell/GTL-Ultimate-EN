---
navigation:
  parent: example-setups/example-setups-index.md
  title: Recursive Crafting
  icon: minecraft:netherite_upgrade_smithing_template
---

# Recursive Crafting Setup

As said in [Autocrafting](../ae2-mechanics/autocrafting.md), the crafting planner can't handle recipes whose main output is also an input. For example, it can't handle the recipe that copies the <ItemLink id="minecraft:netherite_upgrade_smithing_template" />.

One solution is to use a <ItemLink id="level_emitter" /> as a [pattern](../items-blocks-machines/patterns.md).

That Level Emitter can then turn on a small setup that crafts without stopping. This page uses a setup that copies the <ItemLink id="minecraft:netherite_upgrade_smithing_template" /> as an example.

<RecipeFor id="minecraft:netherite_upgrade_smithing_template" />

***

<GameScene zoom="6" interactive={true}>
  <ImportStructure src="../assets/assemblies/recursive_recipe_setup.snbt" />

  <BoxAnnotation color="#dddddd" min="1 0 0" max="2 1 1">
        (1) Interface: set to stock the extra ingredients needed: Diamonds and Netherrack.
        <Row><ItemImage id="minecraft:diamond" scale="2" /> <ItemImage id="minecraft:netherrack" scale="2" /></Row>
  </BoxAnnotation>

  <BoxAnnotation color="#dddddd" min="2.3 1 0.3" max="2.7 1.3 0.7">
        (2) Level Emitter: configured to "Netherite Upgrade Smithing Template", set to "Emit Redstone to Craft Item".
        <Row><ItemImage id="minecraft:netherite_upgrade_smithing_template" scale="2" /> <ItemImage id="crafting_card" scale="2" /></Row>
  </BoxAnnotation>

  <BoxAnnotation color="#dddddd" min="2 0 0" max="2.3 1 1">
        (3) Import Bus #1: filtered to the items stocked in the Interface. It has a Redstone Card, and its redstone mode is "Active with Signal".
        <Row>
        <ItemImage id="minecraft:diamond" scale="2" />
        <ItemImage id="minecraft:netherrack" scale="2" />
        <ItemImage id="redstone_card" scale="2" />
        </Row>
  </BoxAnnotation>

  <BoxAnnotation color="#dddddd" min="3 1 1" max="4 1.3 2">
        (4) Storage Bus #1: higher priority than the other Storage Bus. This is very important.
  </BoxAnnotation>

  <BoxAnnotation color="#dddddd" min="3 0 1" max="4 1 2">
        (5) Molecular Assembler: with the Pattern that copies the smithing template.

        ![Pattern](../assets/diagrams/smithing_template_pattern_small.png)

        When you build it, insert one smithing template by hand.
  </BoxAnnotation>

  <BoxAnnotation color="#dddddd" min="2.7 0 1" max="3 1 2">
        (6) Import Bus #2: default configuration.
  </BoxAnnotation>

  <BoxAnnotation color="#dddddd" min="1 0 1" max="2 1 1.3">
        (7) Storage Bus #2: filtered to "Netherite Upgrade Smithing Template". Lower priority than the other Storage Bus.
        <ItemImage id="minecraft:netherite_upgrade_smithing_template" scale="2" />
  </BoxAnnotation>

<DiamondAnnotation pos="0 0.5 0.5" color="#00ff00">
        To Main Network
    </DiamondAnnotation>

  <IsometricCamera yaw="15" pitch="30" />
</GameScene>

## Configuration

* <ItemLink id="interface" /> (1) is set to stock the extra ingredients needed: Diamonds and Netherrack.
* <ItemLink id="level_emitter" /> (2) is configured to "Netherite Upgrade Smithing Template" and set to "Emit Redstone to Craft Item".
* The first <ItemLink id="import_bus" /> (3) is filtered to the items stocked in the Interface. It has a Redstone Card, and its redstone mode is "Active with Signal".
* The first <ItemLink id="storage_bus" /> (4) must have a *higher* [priority](../ae2-mechanics/import-export-storage.md#storage-priority) than the second Storage Bus.
* <ItemLink id="molecular_assembler" /> (5) holds the Pattern that copies the smithing template, and one smithing template inserted by hand.

  ![Pattern](../assets/diagrams/smithing_template_pattern.png)

* The second <ItemLink id="import_bus" /> (6) is in its default configuration.
* The second <ItemLink id="storage_bus" /> (7) is filtered to "Netherite Upgrade Smithing Template". Its [priority](../ae2-mechanics/import-export-storage.md#storage-priority) is *lower* than the first Storage Bus.

## How It Works

1. With its <ItemLink id="crafting_card" /> and set to "Emit Redstone to Craft Item", the <ItemLink id="level_emitter" /> acts like a [pattern](../items-blocks-machines/patterns.md). "Netherite Upgrade Smithing Template" appears in [terminals](../items-blocks-machines/terminals.md) as an item you can [autocraft](../ae2-mechanics/autocrafting.md).
2. When you or the system request the craft, the Level Emitter turns on.
3. The Level Emitter activates the first <ItemLink id="import_bus" />, which pulls the ingredients from the <ItemLink id="interface" />.
4. The only <ItemLink id="storage_bus" /> of the network that can store these ingredients is the one on the assembler.
5. <ItemLink id="molecular_assembler" /> gets the ingredients (it already holds 1 smithing template), crafts, and makes 2 smithing templates.
6. The second <ItemLink id="import_bus" /> pulls out 1 smithing template.
7. The first Storage Bus has the higher priority, so the smithing template goes back into the assembler.
8. The second <ItemLink id="import_bus" /> pulls out 1 smithing template.
9. The assembler can't take another smithing template, so the second one goes to the low priority Storage Bus, and into the Interface.
10. <ItemLink id="interface" /> (not set to stock smithing templates) sends it back to the network.