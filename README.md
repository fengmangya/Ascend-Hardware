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

宽屏上用四张等大的图展示硬件结构。从左侧居中的整机框架开始，向右上看 CPU 与主存，向右下看 NPU 模组。沿着 NPU 向右看，就能看到 AI Die 内的计算核和数据通路。

列间箭头表示展开查看。四个视图可以独立切换型号，方便跨代对照。点击任一视图右上角的放大按钮查看细节，按 Esc 返回总览。手机窄屏自动改为单列。

点击「型号对照」查看全部机型。鼠标经过图卡外的空白区域时，背景粒子会随之移动。点击「粒子」可关闭效果。

On wide screens, start with the system on the left. Follow the upper arrow to the CPUs and main memory, or the lower arrow to the NPU module. Continue right from the NPU to explore the compute units and data paths inside an AI Die.

The arrows between columns point to detail views. Each view has its own selector for comparing generations. Expand any panel for the full diagram and press Esc to return to the overview. Phones use a single column.

Select 型号对照 to compare all models. Use 粒子 to turn off the background effect.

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
