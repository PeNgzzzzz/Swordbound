# A wall step, frame by frame

[Back to Swordbound](README.en.md) · [简体中文](NOTES.md) · [Chase camera](https://pengzzzzz.github.io/Swordbound/en/#watch) · [Step through the jump](https://pengzzzzz.github.io/Swordbound/en/#movement)

The eaves of the post house reach out over the street. A straight leap up the wall would put the traveler’s hat into the tiles. The first part of the move takes the traveler away from the timber, making just enough room to lift a knee over the edge.

[![The traveler clears the edge of the post house roof above a lantern.](docs/media/step-cover.jpg)](https://pengzzzzz.github.io/Swordbound/en/#slow)

## Can the traveler use this wall?

**Takeoff.** Space gives a free jump. E spends 25 qi for more height. At the inn, an ordinary jump gets the roof within reach. At the taller entrance to the escort hall across the canal, the traveler needs the boost.

**Clearance.** While airborne, the character checks for a nearly vertical surface ahead at waist and chest height. The next probe starts about 110 cm beyond the wall and 375 cm above the feet, looking down for a walkable surface. A capsule sweep checks the push off the wall, the rise and the turn over the eaves. A marker shows the predicted landing point. Pressing E checks the route again.

**Push-off.** An early press near the wall stays buffered for about 0.14 seconds. A valid step costs 35 qi. The movement component spends 0.15 seconds pushing the character away from the wall, then carries them over the eaves, checking collisions along the arc. Normal falling and air control take over past the edge. Buildings need no hand-placed landing targets.

| Situation | Result |
| --- | --- |
| The wall is too far away, the path is blocked or the landing is unsuitable | No wall-step charge. Any takeoff cost still applies. |
| Press Q or hit an obstacle during the move | The traveler drops. Spent qi stays spent. |
| Press E again before landing | Only one wall step per jump. |
| Stay on the ground or roof | After 0.75 seconds, qi recovers at 20 per second up to 100. |
| Press R | Return to the bridge with the camera and qi reset. Any buffered action is cleared. |

## Watch the boot and the scarf

Open the [side view](https://pengzzzzz.github.io/Swordbound/en/#slow), choose the post house and try **Plant**, **Clear** and **Land**. Use the arrow keys to move one frame at a time.

| Plant | Clear the eaves | Approach the tiles |
| --- | --- | --- |
| ![The ball of the right foot meets the timber.](docs/media/step-53.webp) | ![The left knee leads over the eaves.](docs/media/step-104.webp) | ![The front foot reaches for the sloping tiles.](docs/media/step-125.webp) |

- **Contact.** The front of the boot stays planted against the wall. After the base animation, two-bone inverse kinematics adjusts the arms and legs to the contact surface while preserving bone lengths.
- **Landing.** Before touchdown, 13 samples under each boot check the tile geometry. The result adjusts the hips and ankles. Once grounded, the feet follow the actual floor normal.
- **Clothing.** Three joint chains on each side drive the robe, with two more for the scarf. Motion responds to velocity, acceleration and turns in steps no longer than about 1/120 second. Testing the endpoints and midpoint of each scarf segment helps keep the fabric clear of the scabbard. The complete traveler rig has 75 joints.

## Across the bridge

| The gate from street level | The view from the inn |
| --- | --- |
| ![A traveler facing the bridge, gate and distant pagoda.](docs/media/gate.jpg) | ![The bridge and shops across the canal.](docs/media/quay.jpg) |

Walking to the apothecary saves the entire qi reserve. The buildings, bridge, boats and clothing were built with offline tools and imported into Unreal Engine. See the [asset credits](CREDITS.md) for textures, plants, sky lighting and lettering.

## What was measured

**Movement and animation.** On Apple silicon, the editor game process and standalone Development build ran fixed-step checks at 30, 60 and 120 Hz. All 18 cases passed, covering the bridge, both roofs, failed attempts, insufficient qi, cancellation and reset. Rendering was disabled for the 60 and 120 Hz editor runs.

**Capture.** Both silent recordings are 16 seconds long at 1920 × 1080 and 30 fps. The chase view runs at normal speed. The side camera captured 240 frames per roof at 90 Hz for one-third-speed playback. The takes were recorded separately before the Mac performance work. The viewer aligns them by action.

**Frame times.** The later real-time tests used the standalone Development build on an Apple M1 Max with Metal SM5, the default chase camera and a 60 FPS cap. Each lap covered the post house followed by the inn. The full climb runs from takeoff through landing recovery. The wall phase runs from foot contact until just before touchdown. P95 is the 95th percentile of frame time.

| Conditions | Climbs | Mean FPS | P95 | Wall phase FPS | Wall phase P95 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1080p offscreen, six laps | 12 | 59.69 | 16.74 ms | 59.81 | 16.72 ms |
| 1536 × 864 window, two runs combined | 12 | 55.57 | 26.80 ms | 55.31 | 29.69 ms |
| 1080p offscreen, sustained high GPU load | 20 | 34.98 | 43.30 ms | 34.81 | 43.07 ms |

The Mac was locked during these timings and the game had no foreground focus. The heavy-load run showed substantial frame drops. Stable 60 FPS during foreground play and Windows performance remain unverified.

[Return to Water Lane](https://pengzzzzz.github.io/Swordbound/en/) · [Credits](CREDITS.md)
