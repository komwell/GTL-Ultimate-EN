---
navigation:
  parent: example-setups/example-setups-index.md
  title: Bucket Filler
  icon: minecraft:water_bucket
---

# Bucket Filler

Also see the [Bucket Emptier](bucket-emptier.md).

Note that since this uses a <ItemLink id="pattern_provider" />, it is meant to work with your [autocrafting](../ae2-mechanics/autocrafting.md) setup.

Sometimes you need a fluid in a bucket and not the fluid itself. Some mods have a machine for this, such as the Fluid Encapsulator of Thermal Expansion, but you may not have one. Vanilla Minecraft has a slightly less handy way: the <ItemLink id="minecraft:dispenser" />.

**This setup is often not needed: the fluid substitution option of the [Pattern Encoding Terminal](../items-blocks-machines/terminals.md#pattern-encoding-terminal) lets you use the fluid itself in crafting recipes instead of a bucket.**

<GameScene zoom="6" interactive={true}>
  <ImportStructure src="../assets/assemblies/bucket_filler.snbt" />

<BoxAnnotation color="#dddddd" min="2 1 0" max="3 2 1">
        (1) Pattern Provider: set to lock crafting "With Redstone Signal", with the matching Processing Patterns.

        <Row>
        ![Fill Pattern](../assets/diagrams/water_fill_pattern_small.png)
        ![Fill Pattern](../assets/diagrams/lava_fill_pattern_small.png)
        </Row>
  </BoxAnnotation>

<BoxAnnotation color="#dddddd" min="3 1.1 0.1" max="3.2 1.9 0.9">
        (2) Interface: default configuration.
  </BoxAnnotation>

<BoxAnnotation color="#dddddd" min="3.1 1.1 0.8" max="3.9 1.9 1">
        (3) Storage Bus #1: default configuration.
  </BoxAnnotation>

<BoxAnnotation color="#dddddd" min="4.05 1.05 0.8" max="4.95 1.95 1">
        (4) Formation Plane: set to exclude Bucket with an Inverter Card.
        <Row><ItemImage id="minecraft:bucket" scale="2" /><ItemImage id="inverter_card" scale="2" /></Row>
  </BoxAnnotation>

<BoxAnnotation color="#dddddd" min="3.2 2 1.2" max="3.8 2.2 1.8">
        (5) Import Bus: set to exclude Bucket with an Inverter Card.
        <Row><ItemImage id="minecraft:bucket" scale="2" /><ItemImage id="inverter_card" scale="2" /></Row>
  </BoxAnnotation>

<BoxAnnotation color="#dddddd" min="2.1 2 0.1" max="2.9 2.2 0.9">
        (6) Storage Bus #2: default configuration.
  </BoxAnnotation>

<DiamondAnnotation pos="0 1.5 0.5" color="#00ff00">
        To Main Network
    </DiamondAnnotation>

  <IsometricCamera yaw="225" pitch="45" />
</GameScene>

## Configuration

* <ItemLink id="pattern_provider" /> (1) is set to lock crafting "With Redstone Signal" and holds the matching <ItemLink id="processing_pattern" />s.

    ![Pattern](../assets/diagrams/water_fill_pattern.png)
    ![Pattern](../assets/diagrams/lava_fill_pattern.png)

* <ItemLink id="interface" /> (2) is in its default configuration.
* The first <ItemLink id="storage_bus" /> (3) is in its default configuration.
* <ItemLink id="formation_plane" /> (4) is set to exclude Bucket with an Inverter Card.
  <Row><ItemImage id="minecraft:bucket" scale="2" /><ItemImage id="inverter_card" scale="2" /></Row>
* <ItemLink id="import_bus" /> (5) is set to exclude Bucket with an Inverter Card.
  <Row><ItemImage id="minecraft:bucket" scale="2" /><ItemImage id="inverter_card" scale="2" /></Row>
* The second <ItemLink id="storage_bus" /> (6) is in its default configuration.

## How It Works

1. <ItemLink id="pattern_provider" /> pushes the ingredients into the <ItemLink id="interface" />.
   (As an optimization, it really pushes straight through the Storage Buses, as if they were extra faces of the provider. The items never enter the Interface.)
2. Through the system described in [Pipe Subnet](pipe-subnet.md#providing-to-multiple-places), the Bucket ends up in the <ItemLink id="minecraft:dispenser" />, and the fluid is placed by the Formation Plane.
3. <ItemLink id="minecraft:comparator" /> detects the Bucket in the Dispenser, which both powers the Dispenser and locks the <ItemLink id="pattern_provider" />.
4. The Dispenser scoops up the fluid, so it now holds a filled bucket.
5. <ItemLink id="import_bus" /> pulls the result out of the Dispenser, stores it in the Pattern Provider through the <ItemLink id="storage_bus" />, and so returns it to the main network.
6. The Comparator sees that the Dispenser is empty, and unlocks the provider.