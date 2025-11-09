# Vue 3 Composition API Calculator 🧮

vue-calculator\public\image.png

这是一个使用 Vue 3、Vite 和 TypeScript 构建的现代化计算器应用。

该项目的主要目的不仅是实现一个计算器，更是为了展示**现代 Vue 应用的最佳实践**，特别是如何通过关注点分离（Separation of Concerns）来构建一个清晰、可维护、可测试的前端应用。它充分利用了 Composition API 的优势，将 UI、逻辑和配置完全解耦。

---

## ✨ 特性

- **标准计算功能**: 支持加、减、乘、除运算。
- **辅助功能**: 支持百分比(%)、正负号切换(+/-)和全部清除(C)。
- **响应式设计**: 使用 Tailwind CSS 构建，在不同尺寸的设备上均有良好表现。
- **历史记录**: 使用 Pinia 存储并展示最近的计算历史。
- **逻辑清晰**: 所有的计算逻辑都被抽离到独立的 Composable 函数中，易于理解和测试。

---

## 🚀 技术栈

- **框架**: [Vue 3](https://vuejs.org/) (使用 Composition API 和 `<script setup>`)
- **构建工具**: [Vite](https://vitejs.dev/)
- **编程语言**: [TypeScript](https://www.typescriptlang.org/)
- **CSS 方案**: [Tailwind CSS](https://tailwindcss.com/)
- **状态管理**: [Pinia](https://pinia.vuejs.org/) (用于管理历史记录)
- **单元测试**: [Vitest](https://vitest.dev/) (用于测试核心计算逻辑)

---

## 📦 项目结构解析

本项目的核心设计思想是**关注点分离**。代码被清晰地划分为三个主要部分：UI 组件 (`components`)、业务逻辑 (`composables`) 和静态配置 (`utils`)。

```
src/
├── components/
│   ├── Calculator.vue          # 主组件 (智能组件，负责组合其他组件)
│   ├── CalculatorDisplay.vue   # 显示屏组件 (木偶组件)
│   └── CalculatorButtons.vue   # 按钮网格组件 (木偶组件)
├── composables/
│   └── useCalculator.ts        # 核心：所有计算器状态和逻辑的 Composable
└── utils/
    └── calculatorConfig.ts     # 静态配置，如按钮布局和样式
```

### 📁 `components` - 界面层
这个目录只包含负责 UI 展示的 Vue 组件。它们遵循“智能组件”与“木偶组件”的设计模式。

- **`Calculator.vue` (智能组件)**:
  - 它是整个应用的大脑和协调者。
  - 它从 `useCalculator` Composable 中导入所有状态和方法。
  - 它将状态 (`props`) 传递给木偶子组件，并监听它们发出的事件 (`emits`)。

- **`CalculatorDisplay.vue` & `CalculatorButtons.vue` (木偶组件)**:
  - 它们是“哑巴”组件，只负责展示。
  - `CalculatorDisplay` 接收一个值并显示它。
  - `CalculatorButtons` 渲染按钮，并在按钮被点击时，向父组件 `emit` 一个事件，而不关心点击后会发生什么。

### 📁 `composables` - 逻辑层
这是应用的核心业务逻辑所在。

- **`useCalculator.ts`**:
  - 这是一个 Composition API 函数 (Composable)。
  - 它包含了计算器所有的数据状态 (`ref`)，例如 `currentInput`, `previousValue`, `operator`。
  - 它也包含了所有处理这些状态的方法，例如 `handleButtonClick`, `handleOperator`, `calculate`。
  - 组件 (`Calculator.vue`) 通过调用 `useCalculator()` 来获取并使用这些响应式的状态和方法。**这种方式使得逻辑可以被任何组件复用，并且极易进行单元测试。**

### 📁 `utils` - 配置与工具层
这个目录存放不包含业务逻辑的、可复用的辅助函数或静态配置文件。

- **`calculatorConfig.ts`**:
  - 它导出一个静态数组，定义了按钮的布局和文本。
  - 它还包含一个纯函数 `getButtonClass`，根据按钮类型返回对应的 Tailwind CSS 类名。
  - 将这些静态配置抽离出来，使得 `CalculatorButtons.vue` 组件更加纯粹，并且如果需要修改按钮布局或样式，我们只需要修改这一个文件。

---

## 🛠️ 开始使用

### 1. 克隆项目
```bash
git clone https://github.com/your-username/vue-calculator.git
```

### 2. 进入目录
```bash
cd vue-calculator
```

### 3. 安装依赖
```bash
npm install
```

### 4. 运行开发服务器
```bash
npm run dev
```
现在，在浏览器中打开 Vite 提供的地址 (通常是 `http://localhost:5173`)。

---

## 📜 可用脚本

- `npm run dev`: 启动开发服务器。
- `npm run build`: 为生产环境构建应用。
- `npm run preview`: 在本地预览生产构建的版本。
- `npm run test`: 运行单元测试。

---

## 📄 许可证

本项目使用 [MIT License](LICENSE) 授权。