# 问剑 · Swordbound

[English](README.en.md)　·　[**进入水巷**](https://pengzzzzz.github.io/Swordbound/)　·　[看 16 秒实机](https://pengzzzzz.github.io/Swordbound/#watch)　·　[侧面慢放](https://pengzzzzz.github.io/Swordbound/#slow)　·　[制作手记](NOTES.md)

雨停了，百草堂就在桥那头。可以沿石桥走过去，也可以借街边的木墙蹬上屋顶，先看看镇子的全貌。

<a href="https://pengzzzzz.github.io/Swordbound/#slow">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/step-cover.jpg">
    <img src="docs/media/step-loop.webp" width="100%" alt="云水驿侧面实录。旅人抬膝抵墙，蹬离木窗，越过屋檐后屈膝落瓦。">
  </picture>
</a>

《问剑》是用 **Unreal Engine 5.9 和 C++** 制作的第三人称单机武侠原型。目前能在水巷里跑、跳、过桥和借墙上屋。这个仓库公开实机影像、互动展示页和制作记录。游戏工程与试玩包暂未公开。

## 两次起跳，差了 25 点内力

从满内力 100 点出发，录像里的旅人在两处屋檐下用了不同的起跳方式。

| 地点 | 起跳 | 空中借力 | 落地剩余 |
| --- | --- | --- | ---: |
| 云水驿 | 按 E 提气，花 25 点 | 按 E 蹬墙，花 35 点 | **40** |
| 听雨楼 | 按空格普通跳 | 按 E 蹬墙，花 35 点 | **65** |
| 石桥 | 步行过河 | 无需借力 | **100** |

在[两处屋檐](https://pengzzzzz.github.io/Swordbound/#step)之间切换，可以对照起跳动作和余量。打开[动作分解](https://pengzzzzz.github.io/Swordbound/#movement)，点选「抵墙」「越檐」或「落瓦」，用左右方向键逐帧看。切换机位会定位到同一地点最接近的动作。

## 从街面到屋脊

![旅人站在蜿蜒的屋脊上，面向远山和灯火初亮的塔楼。](docs/media/panorama.jpg)

能不能上去，取决于面前的墙、头顶的空隙和瓦面上的落脚处。右靴抵住墙面时，膝盖先收紧。落瓦时脚踝顺着坡度转动，衣摆和红巾比身体晚一点停下。

[制作手记](NOTES.md)记录了碰撞检测、脚底贴合、衣料摆动和 Mac 帧耗时。目前只能走到店门口，战斗和送药委托还在规划中。

[素材与署名](CREDITS.md)　·　[English showcase](https://pengzzzzz.github.io/Swordbound/en/)
