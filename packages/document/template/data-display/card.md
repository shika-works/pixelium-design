[[[zh
# 卡片 Card

卡片组件用于将相关内容整合到一个容器中展示。
]]]
[[[en
# Card

The Card component is used to group related content together in a container.
]]]

[[[zh
## 基础使用

Card 组件默认显示标题和头部区域，不展示底部区域。可以通过 `title` 属性设置标题文本。
]]]
[[[en
## Basic Usage

The Card component shows the header area with a title by default, and does not show the footer. Use the `title` prop to set the header text.
]]]

<preview path="./card-basic.vue"></preview>

[[[zh
## 卡片形状与圆角

`shape` 属性控制卡片形状，默认 `'round'`（圆角），可选 `'rect'`（直角）。

`borderRadius` 可自定义圆角大小，优先级高于 `shape`。
]]]
[[[en
## Shape & Border Radius

The `shape` prop controls the card shape, defaulting to `'round'` (rounded corners). `'rect'` gives right-angle corners.

`borderRadius` sets a custom corner radius and has higher priority than `shape`.
]]]

<preview path="./card-shape.vue"></preview>

[[[zh
## 卡片边框

通过 `bordered` 属性可以控制是否显示边框。
]]]
[[[en
## Card Border

The `bordered` prop controls whether the card border is displayed.
]]]

<preview path="./card-bordered.vue"></preview>

[[[zh
## 关闭按钮

通过 `closable` 属性可以显示关闭按钮，点击后触发 `close` 事件。
]]]
[[[en
## Close Button

The `closable` prop shows a close button that triggers a `close` event when clicked.
]]]

<preview path="./card-closable.vue"></preview>

[[[zh
## 自定义头部和底部

使用 `header` 和 `footer` 插槽可以自定义内容。
]]]
[[[en
## Custom Header & Footer

Use the `header` and `footer` slots to customize content.
]]]

<preview path="./card-header-footer.vue"></preview>

[[[zh
## 自定义绘制

传入 `customDraw` 后，卡片不再绘制默认的边框与背景，canvas 完全交给这个函数处理。它每次绘制时被调用，签名是 `(tools, state, refs) => any`：

- `tools` 是组件内部使用的同一组绘制工具，包含 `getGlobalThemeColor`、`getGlobalThemeColorString`、`canvasPreprocess`、`drawRoundRect`、`fillPolygon`、`setBorderPolygon`。
- `state` 是当前渲染状态，包含 `attrs`、`props`、`pixelSize`、`darkMode`。
- `refs` 是卡片根节点和 canvas 的引用，`canvasPreprocess` 需要它们才能拿到 `ctx` 与画布尺寸。

具体实现请查阅源码。

该属性仍处于 Beta，签名可能调整。
]]]
[[[en
## Custom Drawing

When `customDraw` is provided, the card stops drawing its default border and background and leaves the canvas entirely to this function. It is called on every draw with the signature `(tools, state, refs) => any`:

- `tools` holds the same drawing utilities the component uses internally: `getGlobalThemeColor`, `getGlobalThemeColorString`, `canvasPreprocess`, `drawRoundRect`, `fillPolygon` and `setBorderPolygon`.
- `state` is the current render state: `attrs`, `props`, `pixelSize` and `darkMode`.
- `refs` holds the card root and canvas refs, which `canvasPreprocess` needs to resolve the `ctx` and canvas size.

Please refer to the source code for specific implementation.

This prop is still in Beta; its signature may change.
]]]

<preview path="./card-custom-draw.vue"></preview>

## API

[[[api zh
title: 卡片标题文本。
shape: 卡片形状。
borderRadius: 自定义圆角大小，可选单个值或四个值的数组。
bordered: 是否显示卡片边框。
closable: 是否显示关闭按钮。
headerProps: 头部区域的附加属性。
bodyProps: 主体区域的附加属性。
footerProps: 底部区域的附加属性。
customDraw: 自定义 canvas 绘制函数，传入后接管默认的边框与背景绘制。

cardCustomDrawTools.getGlobalThemeColor: 读取全局主题色。
cardCustomDrawTools.getGlobalThemeColorString: 读取全局主题色字符串。
cardCustomDrawTools.canvasPreprocess: 组件内部使用的 canvasPreprocess，需要传入 refs 中的引用。
cardCustomDrawTools.drawRoundRect: 绘制像素圆角矩形边框。
cardCustomDrawTools.fillPolygon: 按多边形填充颜色。
cardCustomDrawTools.setBorderPolygon: 设置内容层 clip-path 的多边形顶点。
cardCustomDrawState.attrs: 组件透传的 attrs。
cardCustomDrawState.props: 卡片当前的 props。
cardCustomDrawState.pixelSize: 当前像素格子尺寸，对应 --px-bit。
cardCustomDrawState.darkMode: 当前是否处于暗色模式。
cardCustomDrawRefs.wrapperRef: 卡片根节点引用。
cardCustomDrawRefs.canvasRef: canvas 引用。

events.close: 点击关闭按钮时触发的回调。

slots.header: 头部区域自定义内容。
slots.default: 卡片主体内容。
slots.footer: 底部区域自定义内容。
]]]
[[[api en
title: The title text of the card.
shape: The card shape.
borderRadius: Custom border radius. Accepts a single value or an array of four values.
bordered: Whether to show the card border.
closable: Whether to show the close button.
headerProps: Additional attributes for the header section.
bodyProps: Additional attributes for the body section.
footerProps: Additional attributes for the footer section.
customDraw: Custom canvas draw function that takes over the default border and background drawing.

cardCustomDrawTools.getGlobalThemeColor: Reads a global theme color.
cardCustomDrawTools.getGlobalThemeColorString: Reads a global theme color string.
cardCustomDrawTools.canvasPreprocess: The canvasPreprocess used internally, it needs the refs passed in.
cardCustomDrawTools.drawRoundRect: Draws a pixel rounded-rect border.
cardCustomDrawTools.fillPolygon: Fills a polygon with a color.
cardCustomDrawTools.setBorderPolygon: Sets the polygon points of the content layer's clip-path, clipping content to the custom-drawn border
cardCustomDrawState.attrs: The attrs passed through to the component.
cardCustomDrawState.props: The current props of the card.
cardCustomDrawState.pixelSize: The current pixel size, matching --px-bit.
cardCustomDrawState.darkMode: Whether dark mode is active.
cardCustomDrawRefs.wrapperRef: Ref to the card root element.
cardCustomDrawRefs.canvasRef: Ref to the canvas element.

events.close: Callback triggered when the close button is clicked.

slots.header: Custom content for the header section.
slots.default: The main body content of the card.
slots.footer: Custom content for the footer section.
]]]

### CardCustomDraw
```ts
export type CardCustomDraw = (
	tools: CardCustomDrawTools,
	state: CardCustomDrawState,
	refs: CardCustomDrawRefs
) => any
```