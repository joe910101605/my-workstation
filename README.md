# vue-project

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

npm start

访问 /


## 项目结构总结
这是一个使用Vue 3 + TypeScript + Electron开发的模拟3D工作站界面应用程序，具有以下特点：

### 技术栈
- Node 版本：  22
- 前端框架 ：Vue 3 + TypeScript
- 构建工具 ：Vite
- UI组件库 ：Element Plus
- 桌面应用框架 ：Electron
- 日期处理 ：Day.js
### 项目结构
- 主入口 ： `main.ts`
- 主组件 ： `App.vue`
- 路由配置 ： `index.ts`
- 主要视图 ： `Workstation.vue`
- 组件目录 ：包含各种设备组件和系统组件

### 交互动作
    1.显示器可以开关
    2.笔记本可以开关
    3.手机可以点亮
    4.按下ESC可以进入系统内部，chrome和记事本可打开模拟的窗口，桌面右键
    5.风扇可调整速度
    6.键盘鼠标监听了实体键盘鼠标事件
### 核心功能
1. 
   3D工作站模拟
   
   - 模拟了一个完整的3D风格办公环境，包含多种设备
   - 设备包括：显示器、笔记本电脑、键盘、鼠标、手机、书架、柜子、桌子等
   - 使用CSS 3D变换创建深度和立体感
2. 
   设备管理系统
   
   - 提供组件选择器，可显示/隐藏各种设备
   - 设备具有开关功能（如显示器电源）
   - 支持全屏模式（按Escape键切换）
3. 
   模拟操作系统
   
   - 设备上运行模拟的操作系统界面
   - 系统包含启动动画和桌面环境
   - 桌面有图标、任务栏、时钟等元素
   - 内置应用程序：记事本和浏览器（模拟百度首页）
4. 4.
   响应式设计
   
   - 支持不同屏幕尺寸的自适应布局
   - 使用相对单位（rem/em）确保元素比例协调
### 主要组件说明
- System.vue ：系统核心组件，管理启动过程和桌面显示
- SystemDesktop.vue ：模拟桌面环境，包含图标和任务栏
- Workstation.vue ：工作站主视图，管理所有设备组件
- 设备组件 ：Monitor.vue、Notebook.vue等，实现各种办公设备的显示逻辑
- 应用组件 ：NotepadContent.vue、BrowserContent.vue等，实现内置应用功能
### 特色亮点
- 采用组件化设计，每个设备都是独立且可配置的组件
- 利用CSS 3D变换创造视觉深度感
- 模拟真实操作系统的交互体验
- 支持Electron打包，可作为桌面应用运行
- 支持自定义显示/隐藏各组件，提供灵活的界面配置
这个项目展示了Vue 3与TypeScript在创建交互式3D界面和模拟操作系统方面的应用潜力，同时结合Electron实现了跨平台的桌面应用能力。

![图片描述](public/image.jpg "原景图")
![图片描述](public/image1.jpg "虚拟图")