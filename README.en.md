# Swordbound · 问剑

[简体中文](README.md) · [**Explore Water Lane**](https://pengzzzzz.github.io/Swordbound/en/) · [16 seconds of gameplay](https://pengzzzzz.github.io/Swordbound/en/#watch) · [Slow motion](https://pengzzzzz.github.io/Swordbound/en/#slow) · [Development notes](NOTES.en.md)

The rain has stopped. The apothecary is just across the bridge. Walk straight there, or kick off a timber wall and get your bearings from the roof.

<a href="https://pengzzzzz.github.io/Swordbound/en/#slow">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/step-cover.jpg">
    <img src="docs/media/step-loop.webp" width="100%" alt="The traveler plants a boot against the post house, pushes clear of the eaves and lands on the roof.">
  </picture>
</a>

Swordbound is a third-person, single-player wuxia prototype built in **Unreal Engine 5.9 and C++**. The current build lets you explore the canal district on foot and climb onto the roofs. This repository contains gameplay footage, an interactive viewer and development notes. The game project and playable build are private.

## The first jump costs 25 qi more

Both climbs in the recording start with a full reserve of 100 qi.

| Route | Takeoff | In the air | Qi left |
| --- | --- | --- | ---: |
| Post house | Press E for a boosted jump, costing 25 qi | Press E for a 35-qi wall step | **40** |
| Inn | Jump with Space | Press E for a 35-qi wall step | **65** |
| Stone bridge | Walk across | No wall step | **100** |

[Compare the two roofs](https://pengzzzzz.github.io/Swordbound/en/#step) to see how the takeoff changes the cost. [Choose a still](https://pengzzzzz.github.io/Swordbound/en/#movement) to pause the side view, then use the left and right arrow keys to step through frames. Switching cameras seeks to the closest matching action on the same roof.

## From the street to the ridge

![The traveler stands on a curved roof ridge, looking toward the pagoda and distant hills.](docs/media/panorama.jpg)

The wall, the space under the eaves and the landing surface determine whether the climb is possible. Watch the knee fold as the right boot meets the wall. On landing, the ankles follow the roof pitch and the scarf and hem settle a little after the body.

The [development notes](NOTES.en.md) cover collision checks, foot placement, clothing motion and frame times on Mac. You can reach the shop doors, but the interiors are closed. Combat and the medicine delivery quest are planned.

[Credits](CREDITS.md) · [中文展示页](https://pengzzzzz.github.io/Swordbound/)
