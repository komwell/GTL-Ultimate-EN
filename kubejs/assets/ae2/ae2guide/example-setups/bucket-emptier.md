---
navigation:
  parent: example-setups/example-setups-index.md
  title: Bucket Emptier
  icon: minecraft:bucket
---

# Bucket Emptier

Also see the [Bucket Filler](bucket-filler.md).

Note that since this uses a <ItemLink id="pattern_provider" />, it is meant to work with your [autocrafting](../ae2-mechanics/autocrafting.md) setup.

Sometimes you need a fluid by itself, but can only make it in buckets. Some mods have a machine for this, such as the Fluid Encapsulator of Thermal Expansion, but you may not have one. Vanilla Minecraft has a slightly less handy way: the <ItemLink id="minecraft:dispenser" />.

<GameScene zoom="6" interactive={true}>
  <ImportStructure src="../assets/assemblies/bucket_emptier.snbt" />

<BoxAnnotation color="#dddddd" min="2 1 0" max="3 2 1">
        (1) Pattern Provider: set to lock crafting "With Redstone Signal", blocking mode on, with the matching Processing Patterns.

        <Row>
        ![Fill Pattern](../assets/diagrams/water_empty_pattern_small.png)
        ![Fill Pattern](../assets/diagrams/lava_empty_pattern_small.png)
        </Row>
  </BoxAnnotation>

<BoxAnnotation color="#dddddd" min="2.1 2 0.1" max="2.9 2.2 0.9">
        (2) Interface: default configuration.
  </BoxAnnotation>

<BoxAnnotation color="#dddddd" min="3.1 2 1.1" max="3.9 2.2 1.9">
        (3) Storage Bus #1: default configuration.
  </BoxAnnotation>

<BoxAnnotation color="#dddddd" min="4.05 1.05 0.8" max="4.95 1.95 1">
        (4) Annihilation Plane: it has no GUI.
  </BoxAnnotation>

<BoxAnnotation color="#dddddd" min="3.2 1.2 0.8" max="3.8 1.8 1">
        (5) Import Bus: filtered to Bucket.
        <ItemImage id="minecraft:bucket" scale="2" />
  </BoxAnnotation>

<BoxAnnotation color="#dddddd" min="3 1.1 0.1" max="3.2 1.9 0.9">
        (6) Storage Bus #2: default configuration.
  </BoxAnnotation>

<DiamondAnnotation pos="0 1.5 0.5" color="#00ff00">
        To Main Network
    </DiamondAnnotation>

  <IsometricCamera yaw="225" pitch="45" />
</GameScene>

## Configuration

* <ItemLink id="pattern_provider" /> (1) is set to lock crafting "With Redstone Signal", has blocking mode on and holds the matching <ItemLink id="processing_pattern" />s.

    ![Pattern](../assets/diagrams/water_empty_pattern.png)
    ![Pattern](../assets/diagrams/lava_empty_pattern.png)

* <ItemLink id="interface" /> (2) is in its default configuration.
* The first <ItemLink id="storage_bus" /> (3) is in its default configuration.
* <ItemLink id="annihilation_plane" /> (4) has no GUI and can't be configured.
* <ItemLink id="import_bus" /> (5) is filtered to Bucket.
  <ItemImage id="minecraft:bucket" scale="2" />
* The second <ItemLink id="storage_bus" /> (6) is in its default configuration.

## How It Works

1. <ItemLink id="pattern_provider" /> pushes the ingredients into the <ItemLink id="interface" />.
   (As an optimization, it really pushes straight through the Storage Buses, as if they were extra faces of the provider. The items never enter the Interface.)
2. Through the system described in [Pipe Subnet](pipe-subnet.md#providing-to-multiple-places), the bucket ends up in the <ItemLink id="minecraft:dispenser" />.
3. <ItemLink id="minecraft:comparator" /> detects the bucket in the Dispenser, which both powers the Dispenser and locks the <ItemLink id="pattern_provider" />.
4. The Dispenser pours the fluid out of the bucket, so it now holds an empty Bucket.
5. <ItemLink id="import_bus" /> pulls the result out of the Dispenser, stores it in the Pattern Provider through the <ItemLink id="storage_bus" />, and so returns it to the main network.
6. The Comparator sees that the Dispenser is empty, and unlocks the provider.