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

每个结构框左侧都有一张外观概念图。整机图随型号切换，采用右前上方视角。CPU、NPU 和 AI Die 各用一张通用俯视图，分别以紫色、绿色和淡绿色标识。

每台机器有三条固定联动。点 CPU、NPU 或 AI Die 的标题或左侧概念图，即可切换对应的整条联动。同一台机器中，所选联动保留原色，其余部分变灰。

- **CPU** 点亮 CPU 整框和整机图中的 CPU 0。
- **NPU** 点亮 NPU 整框和整机图中的第一个 NPU 模组或加速卡。
- **AI Die** 点亮 AI Die 整框、NPU 模组图中的 AI Die 0，以及整机图中的第一个 NPU 模组或加速卡。

也可以直接点整机图中的 CPU 0、NPU 0（卡 0），或模组图中的 AI Die 0，切换各自对应的联动。多条联动可以叠加，再点一次只取消这一条。两条联动共用的部件会一直保留原色，直到两条都取消。取消最后一条时恢复全彩。

宽屏上，四张等大的图从左向右依次显现。从左侧白色的整机框架开始，向右上看淡紫色的 CPU 与主存，向右下看薄荷绿的 NPU 模组。沿着 NPU 向右看，浅一档的绿色标出 AI Die 内的计算核和数据通路。随时可以点击图卡跳过开场动画。

- **选择整机**后，CPU 与主存、NPU 模组和 AI Die 会同步切换。若有多个适配项，默认选第一项。下拉菜单中浅橙色表示适配，深橙色和勾号表示当前选择。
- **自由搭配**时可以单独更换右侧任一项。重新选择整机即可恢复默认组合。适配范围按图鉴中的机型与系列归类，实际可用配置请查设备规格。
- **对比机**旁的 ＋ 和 − 可以增加或移除整机，最多同时显示 3 台。每台独立选型。点击「单独查看」展开整台机器，或用图卡右上角的箭头放大一张图，按 Esc 返回。手机窄屏采用单列布局。

点击「型号对照」查看全部机型。背景中的星点缓慢漂移，相邻星点之间的折线随距离变化。把鼠标移到图卡外的空白处，附近的星点会绕过指针，沿弧线飞开。点击「粒子」可以关闭效果。系统开启减少动态效果时，粒子默认关闭。

A concept illustration sits to the left of each diagram. Selecting a system updates its front-right view. The CPU, NPU, and AI Die each have a shared top-down illustration in purple, green, and pale green respectively.

Each machine has three independent paths. Click the CPU, NPU, or AI Die heading or illustration to toggle its entire path. CPU links its diagram to CPU 0 in the system. NPU links its diagram to the first NPU module or accelerator card. AI Die links its diagram to AI Die 0 in that module and to the first NPU in the system. You can also click those numbered components to toggle their respective paths.

Select multiple paths to see them together. Clicking an active path again removes that path and keeps any shared components in color while another selected path uses them. Clearing the last path restores the full-color view.

On wide screens, the four diagrams appear from left to right. Start with the white system diagram. Follow the upper arrow to the lavender CPU and memory panel, or the lower arrow to the mint green NPU module. The lighter green panel on the right shows the compute units and data paths inside an AI Die. Click any panel to skip the opening animation.

- **Select a system** to load the matching CPU, NPU, and AI Die views. The first matching option is selected by default. Light orange marks matches, and a deeper orange with a check mark identifies your selection.
- **Mix and match** components individually, or select the system again to restore its defaults. Matches follow the model families in this guide. Check the hardware specifications for supported configurations.
- **Compare up to three systems** with the ＋ and − controls. Each row has its own settings. Select 单独查看 to focus on a system or expand a panel to inspect its diagram. Press Esc to return. Phones use a single column.

Select 型号对照 for the model table. Nearby stars form shifting constellations as they drift. Move the pointer outside the diagrams to watch stars curve around it and fly away. Select 粒子 to turn off the effect. The guide respects your system’s reduced motion preference.

| 视图 · View | 可以查看的内容 · What to explore |
| --- | --- |
| 整机框架 · System | CPU、NPU 数量和互联方式 · CPU and NPU counts and interconnects |
| CPU 与主存 · Host | 缓存、内存控制器和本地内存 · Caches, memory controllers, and local memory |
| NPU 模组 · NPU | AI Die、设备内存、共享 L2 与核数 · AI Dies, device memory, shared L2, and core counts |
| AI Die · 计算核 | 数据通路、共享 L2、核内存储与计算精度 · Data paths, shared L2, local buffers, and numerical formats |

### 怎样读设备内存容量 · Device memory

NPU 模组图在内存名称下用小灰字标出容量。「每颗」指一个 NPU，「每 AI Die」指一颗 AI Die 独享的本地内存。GB 沿用厂商产品规格，能从字节数或二进制容量核实的数值使用 GiB。图中展示硬件总容量，运行程序时可分配的空间还取决于系统占用。

NPU 菜单先列整机适配项，再列可自由搭配的其他型号。两组都按产品代际从早到晚排列，同代子型号按名称中的数字排序，同一型号的容量从小到大排列。菜单直接显示正式型号和容量，例如 `910B4 · 32 GiB` 和 `910B4-1 · 64 GiB`。

| NPU | 图中的容量 | 规格来源与适用范围 |
| --- | --- | --- |
| 310 | 4 GB 或 8 GiB | Atlas 200 加速模块有 4 GB、8 GB LPDDR4X 配置。图中 8 GiB 配置以 Atlas 300I 为例，四颗 310 合计 32 GiB。4 GB 的 Atlas 200 可在其他型号中查看。[Atlas 200 配置](https://support.huaweicloud.com/intl/en-us/adevg-atlas500app/atlas500development_01_0006.html) · [Atlas 300I 配置](https://support.huaweicloud.com/productdesc-ecs/ecs_01_0047.html) |
| 910A | 每颗 32 GB HBM2 | Atlas 800 训练服务器 9000 和 9010 的配置均为 8 × 32 GB。[Atlas 产品规格，第 10–11 页](https://www.eaiib.agh.edu.pl/wp-content/uploads/2021/02/Atlas-AI-Computing-Solution-Data-.pdf#page=10) |
| 910B | 910B4 每颗 32 GiB，910B4-1 实机示例每颗 64 GiB。B1、B2、B3 的示例均为每颗 64 GiB | 800I A2 有 32G、64G 两档，800T A2 的文档规格是 64G。下拉菜单分别列出 B4 和 B4-1。[华为 DCMI 文档](https://www.hiascend.com/doc_center/source/zh/HDK/2610/A2/A2DCMI/dcmi_051.html) · [B4 实机](https://ascend.github.io/docs/sources/mooncake/index.html) · [B4-1 实机](https://github.com/Project-HAMi/HAMi/issues/1894) · [设备容量配置](https://github.com/Project-HAMi/ascend-device-plugin/blob/main/ascend-device-configmap.yaml) · [B1 平台配置](https://github.com/hicann/runtime/blob/master/src/platform/platform_config/cann/Ascend910B1.ini) |
| 910C | 9362、9372、9381、9382、9391、9392 每 AI Die 64 GiB。9363 每 AI Die 32 GiB | 双 Die 模组分别合计 128 GiB、64 GiB。图中的 800T A3 与 800I A3 采用 8 × 128 GB 配置，9363 可在「其他型号」中查看。[CANN 平台配置](https://github.com/hicann/runtime/tree/master/src/platform/platform_config/cann) · [9363 的 560T-64G 机型说明](https://www.hiascend.com/en-sg/document/detail/en/mindstudio/2620/releasenote/MindStudio/26.2.0/release_notes_en.md) · [800T A3](https://e.huawei.com/cn/products/computing/ascend/atlas-800t-a3) · [800I A3](https://e.huawei.com/cn/products/computing/ascend/atlas-800i-a3) |
| 950PR | 84、112 或 128 GB | Atlas 650 的整机规格为 8 × 84 GB，Atlas 850 为 8 × 112 GB。[650 产品彩页](https://e.huawei.com/cn/documents/solutions/computing/30b03b9a58b048c4bd3566bc0fe4dd12) · [850 产品彩页](https://e.huawei.com/cn/documents/solutions/computing/179e7ddfa98e41d28de5628805780ad2) · [950 架构白皮书，表 3-1](https://public-download.obs.cn-east-2.myhuaweicloud.com/ascend/%E6%98%87%E8%85%BE950%20NPU%E6%9E%B6%E6%9E%84%E7%99%BD%E7%9A%AE%E4%B9%A6.pdf#page=14) |
| 950DT | 84、96 或 144 GB | 84 GB 和 96 GB 有装机文档依据，144 GB 采用芯片白皮书的完整设计规格。菜单保留同为 96 GB、核数不同的实例。[850E 早期文档](https://www.sgpjbg.com/sgpjbg/View.aspx?id=1274278) · [950 架构白皮书，表 3-1](https://public-download.obs.cn-east-2.myhuaweicloud.com/ascend/%E6%98%87%E8%85%BE950%20NPU%E6%9E%B6%E6%9E%84%E7%99%BD%E7%9A%AE%E4%B9%A6.pdf#page=14) |

Atlas 850E 的早期文档列出每模组 84 或 96 GB，2026 年 10 月版白皮书标为每模组最高 96 GB。650E 的规格为每模组 96 GB，Atlas 950 SuperPoD 的 1024 颗配置也为每颗 96 GB。[850E 技术白皮书](https://e.huawei.com/cn/documents/products/computing/3ba3d3784e814e08a7af7af3989edee7) · [650E 产品规格](https://www.hiascend.com/hardware/ai-server/) · [950 SuperPoD 配置](https://support.huaweicloud.com/resmgmt-modelarts/resmgmt-a5_0002.html)

910B4-1 的 CANN 平台配置文件列出 32 GiB，公开的 64 GiB 实机有完整的驱动读数。页面选用这台实机作为 64 GiB 示例。核对自己的设备时，运行 `npu-smi info`，查看完整的 `Name` 及同一设备 `HBM-Usage` 的分母。[CANN 平台文件](https://github.com/hicann/runtime/blob/master/src/platform/platform_config/cann/Ascend910B4-1.ini) · [完整实机输出](https://github.com/sgl-project/sglang/issues/16360)

容量档依据公开硬件规格或实机记录。CANN 开发平台文件还列有其他内存数值，仅凭平台参数无法核实相应容量已随具体整机交付。[CANN 开发平台配置](https://github.com/hicann/runtime/tree/master/src/platform/platform_config/cann-dev)

Within each model, the NPU menu lists capacities from smallest to largest. It shows official model names, including the suffix in 910B4-1. Both the matching and custom lists retain their order when you select an option.

### 怎样读 L2 容量 · Shared L2

切换 NPU 型号时，模组图、匹配的 AI Die 详图和「存储规格」会同步更新。**910C 按每个 AI Die 标注，950 按双 Die 合计标注。** 例如 9362 的两颗 AI Die 各有 168 MiB，右侧详图展开其中一颗。窄屏分开绘制 AIV 和 AIC 时，两个入口指向同一份 L2。

| NPU | 图中 L2 容量 | 规格依据 |
| --- | --- | --- |
| 初代 310 | 每颗 8 MB | [Atlas 架构图，第 44 页](https://www1.se.cuhk.edu.hk/~seem5730/l22/06%20Atlas%20AI%20Computing%20Platform_ALEX.pdf#page=44)标为片上共享缓冲，图中写作 L2 Buffer，沿用 MB。 |
| 初代 910 | 每颗 32 MiB | CANN 平台配置的 [32 核版](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann/Ascend910A.ini) 和 [30 核版](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann/Ascend910B.ini) |
| 910B | B1、B2、B3 为 192 MiB，B4 为 96 MiB，B4-1 为 168 MiB | [B1](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann/Ascend910B1.ini) · [B2](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann/Ascend910B2.ini) · [B3](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann/Ascend910B3.ini) · [B4](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann/Ascend910B4.ini) · [B4-1](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann/Ascend910B4-1.ini) |
| 910C | 9362、9363 每 Die 168 MiB，9372、9381、9382、9391、9392 每 Die 192 MiB | [9362](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann/Ascend910_9362.ini) · [9363](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann/Ascend910_9363.ini) · [9372](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann/Ascend910_9372.ini) · [其余平台配置](https://gitcode.com/cann/runtime/tree/master/src/platform/platform_config/cann) |
| 950PR | 84、112 GB 示例合计 112 MiB，128 GB 示例合计 128 MiB | [957c](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann-dev/Ascend950PR_957c.ini) · [957b](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann-dev/Ascend950PR_957b.ini) · [958b](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann-dev/Ascend950PR_958b.ini) · [9589](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann-dev/Ascend950PR_9589.ini) |
| 950DT | 84 GB 示例合计 112 MiB，96、144 GB 示例合计 128 MiB | [9584](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann-dev/Ascend950DT_9584.ini) · [9572](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann-dev/Ascend950DT_9572.ini) · [9582](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann-dev/Ascend950DT_9582.ini) · [9591](https://gitcode.com/cann/runtime/blob/master/src/platform/platform_config/cann-dev/Ascend950DT_9591.ini) |

910 和 950 的 L2 数值取自对应 CANN 平台的 `l2_size`，按 1 MiB = 1,048,576 字节换算。950 的参考配置按图中核数和内存档位匹配，跨 Die 统一访问见[昇腾 950 架构白皮书第 4.3.2 节](https://public-download.obs.cn-east-2.myhuaweicloud.com/ascend/%E6%98%87%E8%85%BE950%20NPU%E6%9E%B6%E6%9E%84%E7%99%BD%E7%9A%AE%E4%B9%A6.pdf#page=26)。具体设备以实际平台配置为准。

L2 capacity is shown per AI Die on the 910C and across both dies on the 950. The NPU diagram and the matching AI Die view show the same cache at different levels of detail.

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
