# Ascend-Hardware

[**打开图鉴 · Explore the interactive guide**](https://fengmangya.github.io/Ascend-Hardware/)

**交互式昇腾硬件图鉴。**

从 2019 年的 Atlas 800（3000）到 2026 年的 Atlas 950 SuperPoD，通过四层视图查看整机框架、CPU 与主存、NPU 模组和 AI Die 内的数据通路。

希望你能喜欢！

**An interactive guide to Ascend hardware.**

From the 2019 Atlas 800 (Model 3000) to the 2026 Atlas 950 SuperPoD, explore four views of the hardware — system architecture, CPUs and main memory, NPU modules, and data paths inside the AI Die.

Hope you enjoy it!

## 华为 Atlas 整机与昇腾计算核心对照

[![14 款 Atlas 整机与超节点的名称、年份、主机 CPU、设备 NPU 及 AI Core 架构](./atlas-models.svg)](https://fengmangya.github.io/Ascend-Hardware/#catalog)

[打开网页版对照表 · Compare Atlas models](https://fengmangya.github.io/Ascend-Hardware/#catalog)

年份对应图鉴收录的配置示例。AI Core 按达芬奇架构代际归类，V2 和 V3 是表内简称。

Years refer to the configurations shown. V2 and V3 are shorthand for the second and third generations of the Da Vinci architecture.

## 使用方法 · How to use

宽屏上，四张等大的图从左向右依次显现。从左侧白色的整机框架开始，向右上看淡紫色的 CPU 与主存，向右下看薄荷绿的 NPU 模组。沿着 NPU 向右看，浅一档的绿色标出 AI Die 内的计算核和数据通路。随时可以点击图卡跳过开场动画。

- **选择整机**后，CPU 与主存、NPU 模组和 AI Die 会同步切换。若有多个适配项，默认选第一项。下拉菜单中浅橙色表示适配，深橙色和勾号表示当前选择。
- **自由搭配**时可以单独更换右侧任一项。重新选择整机即可恢复默认组合。适配范围按图鉴中的机型与系列归类，实际可用配置请查设备规格。
- **对比机**旁的 ＋ 和 − 可以增加或移除整机，最多同时显示 3 台。每台独立选型。点击「单独查看」展开整台机器，或用图卡右上角的箭头放大一张图，按 Esc 返回。手机窄屏采用单列布局。

点击「型号对照」查看全部机型。背景中的星点缓慢漂移，相邻星点之间的折线随距离变化。把鼠标移到图卡外的空白处，附近的星点会绕过指针，沿弧线飞开。点击「粒子」可以关闭效果。系统开启减少动态效果时，粒子默认关闭。

On wide screens, the four diagrams appear from left to right. Start with the white system diagram. Follow the upper arrow to the lavender CPU and memory panel, or the lower arrow to the mint green NPU module. The lighter green panel on the right shows the compute units and data paths inside an AI Die. Click any panel to skip the opening animation.

- **Select a system** to load the matching CPU, NPU, and AI Die views. The first matching option is selected by default. Light orange marks matches, and a deeper orange with a check mark identifies your selection.
- **Mix and match** components individually, or select the system again to restore its defaults. Matches follow the model families in this guide. Check the hardware specifications for supported configurations.
- **Compare up to three systems** with the ＋ and − controls. Each row has its own settings. Select 单独查看 to focus on a system or expand a panel to inspect its diagram. Press Esc to return. Phones use a single column.

Select 型号对照 for the model table. Nearby stars form shifting constellations as they drift. Move the pointer outside the diagrams to watch stars curve around it and fly away. Select 粒子 to turn off the effect. The guide respects your system’s reduced motion preference.

| 视图 · View | 可以查看的内容 · What to explore |
| --- | --- |
| 整机框架 · System | CPU、NPU 数量和互联方式 · CPU and NPU counts and interconnects |
| CPU 与主存 · Host | 缓存、内存控制器和本地内存 · Caches, memory controllers, and local memory |
| NPU 模组 · NPU | AI Die、设备内存与核数 · AI Dies, device memory, and core counts |
| AI Die · 计算核 | 数据通路、存储规格与计算精度 · Data paths, buffer capacities, and numerical formats |

## 本地查看 · Run locally

下载并解压仓库，用浏览器打开 `index.html` 即可。请把 `atlas.js`、`atlas.css` 和 `particles.js` 保留在同一目录。

Download and extract the repository, then open `index.html` in a browser. Keep `atlas.js`, `atlas.css`, and `particles.js` in the same folder.

## 资料与说明 · Sources and scope

这是个人学习图鉴。年份对应图中选用的配置示例，具体规格以实际设备和对应版本的文档为准。

This is an independent learning resource. Years refer to the configurations shown here. Specifications can vary by device and software version.

- [Atlas 800 · 2019](https://www-file.huawei.com/-/media/corporate/pdf/annual-report/annual_report_2019_cn.pdf?la=zh#page=36) · [Atlas 950 SuperPoD · 2026](https://www.huawei.com/cn/news/2026/7/atlas-950-superpod)
- [Da Vinci architecture · Hot Chips 31](https://www.old.hotchips.org/hc31/HC31_1.11_Huawei.Davinci.HengLiao_v4.0.pdf)
- [华为 CANN · NPU 架构版本](https://www.hiascend.com/doc_center/source/zh/CANNCommunityEdition/910beta2/API/runtimeapi/aclcppdevg_03_1876.html)
- [Ascend C · 2201](https://asc.gitcode.com/guide/programming_guide/advanced_programming/hardware_implementation/architecture_spec/npu_arch_2201.html) · [Ascend C · 3510](https://asc.gitcode.com/guide/programming_guide/advanced_programming/hardware_implementation/architecture_spec/npu_arch_3510.html)
- [Ascend 910_9362 · CANN](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann/Ascend910_9362.ini) · [Ascend 950 · Architecture](https://public-download.obs.cn-east-2.myhuaweicloud.com/ascend/%E6%98%87%E8%85%BE950%20NPU%E6%9E%B6%E6%9E%84%E7%99%BD%E7%9A%AE%E4%B9%A6.pdf#page=12)
