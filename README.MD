# aurora-ui

**Aurora UI** is a modern, iOS-inspired React Native UI component library with a shadcn-style API.
It focuses on **clarity, softness, and consistency**, providing a clean component system built for real mobile apps.

Aurora UI is **token-driven**, **variant-based**, and **does not require NativeWind by default**.

---

## ✨ Features

* 🍎 **iOS-native aesthetic**
  Rounded corners, light borders, soft shadows, translucent layers.

* 🧩 **shadcn-style API**
  Use components via `variant` and `size`, not scattered class names.

* 🎨 **Design tokens first**
  Colors, radius, spacing are centralized and reusable.

* ⚙️ **No mandatory Tailwind / NativeWind**
  Works out of the box with React Native `StyleSheet`.

* 🔌 **Optional NativeWind support**
  Can integrate with Tailwind-based projects when needed.

* 📱 **React Native–first**
  Built for Expo and bare RN apps, not a web port.

---

## 📦 Installation

```bash
npm install aurora-ui
# or
pnpm add aurora-ui
```

> Aurora UI does **not** require NativeWind by default.

---

## 🚀 Usage

### Button

```tsx
import { Button } from "aurora-ui"

<Button>Default</Button>

<Button variant="outline" size="sm">
  Outline
</Button>

<Button variant="ghost">
  Ghost
</Button>

<Button variant="destructive">
  Delete
</Button>
```

### Props

```ts
type ButtonProps = {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link"
  size?: "sm" | "md" | "lg" | "icon"
  disabled?: boolean
  loading?: boolean
}
```

---

## 🎨 Design Tokens

Aurora UI is built on semantic design tokens instead of hard-coded values.

```ts
colors.primary
colors.background
colors.foreground
colors.border
colors.destructive
```

Tokens make it easy to:

* Keep visual consistency
* Add light / dark themes
* Customize branding

---

## 🌗 Light & Dark Mode

Aurora UI is designed to support light and dark themes.

Currently:

* Theme can be controlled via tokens
* Future versions will provide a built-in `ThemeProvider`

---

## 🔌 Optional: NativeWind Integration

Aurora UI **does not depend on NativeWind**, but you can integrate it if your project already uses Tailwind.

Typical use cases:

* Sharing Tailwind tokens
* Matching web + RN design systems
* Advanced utility-based styling

NativeWind support is **optional and opt-in**.

---

## 🧠 Philosophy

Aurora UI follows these principles:

* **Components over classes**
  Use `variant` and `size`, not arbitrary styles.

* **Mobile-first design**
  Touch, spacing, and feedback are designed for fingers, not cursors.

* **Source ownership**
  Components are simple, readable, and easy to customize.

* **No black box**
  You can understand and extend every component.

---

## 🛣 Roadmap

* [x] Button
* [ ] Text / Heading
* [ ] Card
* [ ] Input
* [ ] Badge
* [ ] Toast
* [ ] Dialog / Sheet
* [ ] ThemeProvider
* [ ] Optional NativeWind adapter
* [ ] CLI (shadcn-style component generator)

---

## 📄 License

MIT

---

---

# aurora-ui（中文）

**Aurora UI** 是一个面向 React Native 的现代 UI 组件库，
采用 **类似 shadcn 的组件 API 设计**，并以 **iOS 原生质感** 为核心视觉风格。

它强调 **圆润、轻量、通透**，适合真实的移动端产品，而不是 Web 组件的简单移植。

---

## ✨ 特性

* 🍎 **iOS 原生质感**

  * 大圆角
  * 轻边框
  * 柔和阴影
  * 半透明层（glass / ghost）

* 🧩 **shadcn 风格 API**

  * 使用 `variant / size`
  * 而不是在业务中大量写样式

* 🎨 **设计 Token 驱动**

  * 颜色 / 圆角 / 间距集中管理
  * 易于维护与主题扩展

* ⚙️ **不强制使用 NativeWind**

  * 默认使用 React Native `StyleSheet`
  * 安装即用，无需额外配置

* 🔌 **可选 NativeWind 支持**

  * 适合已使用 Tailwind 的 RN 项目

* 📱 **React Native 优先**

  * 为 Expo / bare RN 设计
  * 非 Web 组件移植方案

---

## 📦 安装

```bash
npm install aurora-ui
# 或
pnpm add aurora-ui
```

> 默认情况下 **不需要** 安装 NativeWind。

---

## 🚀 使用示例

### Button

```tsx
import { Button } from "aurora-ui"

<Button>默认按钮</Button>

<Button variant="outline" size="sm">
  描边按钮
</Button>

<Button variant="ghost">
  轻量按钮
</Button>

<Button variant="destructive">
  删除
</Button>
```

---

## 🧩 组件设计理念

* **用 props 控制外观，而不是样式字符串**
* **组件 API 稳定、克制**
* **更像系统组件，而不是工具函数**
* **适合长期维护和真实业务**

---

## 🌗 主题与暗黑模式

Aurora UI 基于语义化 tokens 设计：

* `primary / background / foreground / border`
* 未来将提供 `ThemeProvider`
* 可与系统 `light / dark` 模式联动

---

## 🛣 规划路线

* [x] Button
* [ ] Text / Heading
* [ ] Card
* [ ] Input
* [ ] Badge
* [ ] Toast
* [ ] Dialog / Sheet
* [ ] 主题系统
* [ ] NativeWind 适配层
* [ ] CLI 组件生成工具（类似 shadcn）

---

## 📄 License

MIT

