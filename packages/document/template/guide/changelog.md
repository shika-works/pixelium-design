[[[zh
# 更新日志
]]]
[[[en
# Changelog
]]]

[[[zh
## v0.2.3-alpha
- 新增：
  - Card 新增属性 `customDraw` 用于自定义渲染。
- 调整：
  - 移除了 Card 组件上的 `pollSizeChange` 属性。
]]]
[[[en
## v0.2.3-alpha
- Added:
  - Card: new `customDraw` prop for custom rendering.
- Adjustments:
  - Removed the `pollSizeChange` prop from the component.
]]]

[[[zh
## v0.2.2
- 调整：
  PromptSwitch 组件未选中时文字置灰。
  Select 组件右侧箭头图标颜色减淡。
- 优化：
  - 优化 canvas 绘制，大幅减少大面积填充耗时。
- 修复：
  - 优化 canvas 绘制触发时机，修复 ResizeObserver 和 Vue 更新页面触发时机不同引起的闪烁。
]]]
[[[en
## v0.2.2
- Adjustments:
  - PromptSwitch component: text is now greyed out when unselected.
  - Select component: lightened the color of the right-side arrow icon.
- Optimizations:
  - Optimized the canvas draw trigger timing, fixing flickering caused by the differing trigger timings of ResizeObserver and Vue page updates.
- Fixes:
  - Optimized the canvas draw trigger timing and fixed flickering caused by the resize-loop issue.
]]]

[[[zh
## v0.2.1
- 新增：
  - 新增数据输入组件：Upload、UploadFileList、UploadImage、UploadDragger。
  - 新增 AI Agent 组件：Bubble、ActionList、ActionListItem、LoadingDots、Prompt 系列。
  - Timeline 和 TimelineItem 组件新增属性 `spacing`。Timeline 组件新增属性 `lineVariant`。
  - Image 组件新增属性 `previewSrc`。
- 优化：
  - 优化 canvas 绘制，减少重复触发提高性能。
- 调整：
  - `pollSizeChange` 属性不再需要（保留以处理未知情况），Dialog 等容器内的组件会自动按布局尺寸渲染。
- 修复：
  - 修复 Dialog 内组件未开启 `pollSizeChange` 时，canvas 渲染异常的问题。
  - 修复了滚动条组件在 `watch` 中反复获取 CSS 变量引起的卡顿。
  - 修复了 Mask 组件改写缓存的 `neutral-8` 主题色、导致未选中 Switch 在 Dialog 内圆角出现深色点的问题。
  - 修复了 Dialog 关闭后重新打开时，Slider 游标位置不正确的问题。
  - 修复了滚动条组件 CSS 特异性导致的奇奇怪怪的样式问题。
  - 修复了 Button 组件高度被设置为固定值的问题。
]]]
[[[en
## v0.2.1
- New Features:
  - New data input components: Upload, UploadFileList, UploadImage, UploadDragger.
  - New data AI Agent component: Bubble, ActionList, ActionListItem, LoadingDots, and the Prompt series.
  - The Timeline and TimelineItem components have a new `spacing` prop. The Timeline component has a new `lineVariant` prop.
  - The Image component has a new `previewSrc` prop.
- Optimizations:
  - Optimize canvas rendering to reduce redundant triggers and improve performance.
- Adjustments:
  - The `pollSizeChange` property is no longer needed (kept to handle unknown cases); components inside a Dialog and similar containers now render automatically from their layout size.
- Fixes
  - Fixed an issue where components inside a Dialog failed to render their canvas without `pollSizeChange`.
  - Fixed the lag caused by the scrollbar component repeatedly reading CSS variables inside a `watch`.
  - Fixed the Mask component mutating the cached `neutral-8` theme colour, which made the inactive Switch show darker dots on its rounded corners inside a Dialog.
  - Fixed the Slider thumb being placed at the wrong offset after a Dialog was closed and re-opened.
  - Fixed the weird style issues of the scrollbar caused by CSS specificity.
  - Fixed the issue where the Button component’s height was set to a fixed value.
]]]

[[[zh
## v0.2.0
- 新增：
  - 新增数据输入组件：ColorPicker、Rate。
  - 新增反馈组件：Drawer、CircleProgress。
  - 新增导航组件：Tab、TabItem、TabPanel。
  - 新增数据展示组件：Card、Calendar、Collapse、CollapseItem。
  - 日期 / 时间选择组件：DatePicker、TimePicker、DateTimePicker。
  - 新增视觉组件：Typewriter、Carousel。
  - AutoComplete、Select 组件新增 `dropdownProps` 属性控制选项下拉组件的 Props。
  - Divider 组件新增属性 `soft` 和 `color`。
  - ScrollBar 组件新增 expose `scrollHeight`、`scrollWidth`、`scrollTop`、`scrollLeft` 用于获取当前滚动状态，新增属性 `visible` 控制是否显示滚动条，`edgeMask` 控制是否展示边缘遮罩。
- 调整：
  - 收拢了表单输入组件聚焦相关逻辑，优化了可维护性和可读性，并添加相关测试用例。
  - ⚠️需要注意⚠️移除了 Slider 组件标尺和标记的 `tabindex`，只有调节器 thumb 可以聚焦，为 thumb 增加聚焦样式。
  - ⚠️需要注意⚠️Select、AutoComplete 组件增加事件 `dropdownOpen`、`dropdownClose`，建议通过 `dropdownOpen` 监听下拉选项展示。通过 `focus` 和 `select` 方法不再触发下拉选项。原有通过 `focus` 监听的方式对用户操作触发的下拉展示依然可用。
- 修复：
  - 修复多语言切换不会触发响应式更新的问题。
  - 修复 Slider 组件的聚焦逻辑，现在在调节器 thumb 外按下鼠标会聚焦到最近的 thumb。
  - 滚动条和它的 hook 按需导入时，现在也会导入公共样式。
  - 修复了输入框样式的组件，只读时，边框区域鼠标指针样式不正确的问题。
  - 修复 Message 旧属性 position 不生效的问题。
  - 修复了 Slider 组件反复重新渲染的问题。
  - 修复了 Textarea 组件拖拽时，渲染延迟的问题。
  - 修复了以组件形式使用的 Dialog 挂载位置异常和以及 `root` 属性无效的问题。
  - 修复了 Menu 组件中测量时 VueRouter 相关逻辑报错的问题。
  - 修复了 MenuItem、DropDown 组件的链接在键盘聚焦（focus-visible）时仍显示默认焦点轮廓的问题。
]]]
[[[en
## v0.2.0
- New Features:
  - New data input components: ColorPicker, Rate.
  - New feedback components: Drawer, CircleProgress.
  - New navigation  components: Tab, TabItem, TabPanel.
  - New data display components: Card, Calendar, Collapse, CollapseItem.
  - Date / Time selection components: DatePicker, TimePicker, DateTimePicker.
  - New visual components: Typewriter, Carousel.
  - AutoComplete and Select components now support `dropdownProps` to control props of the option dropdown.
  - Divider component adds `soft` and `color` properties.
  - ScrollBar component added exposes `scrollHeight`, `scrollWidth`, `scrollTop`, `scrollLeft` to retrieve the current scroll state, added property `visible` to control whether the scrollbar is shown, and `edgeMask` to control whether the edge mask is displayed.
- Adjustment:
  - Consolidated focus-related logic for form input components, improving maintainability and readability, and added related test cases.
  - ⚠️ Note ⚠️ Removed tabindex from Slider component tick marks and labels; only the slider thumb can receive focus, and focus styles were added to the thumb.
  - ⚠️ Note ⚠️: Select and AutoComplete now emit `dropdownOpen` and `dropdownClose` events. Use `dropdownOpen` to listen for the dropdown being shown. Calling the `focus` or `select` methods will no longer trigger the dropdown. However, listening to the `focus` event for user-initiated interactions will still cause the dropdown to appear.
- Fixes
  - Fixed an issue where language switching did not trigger reactive updates.
  - Fixed focus logic in the Slider component: now when pressing the mouse outside the thumb, it focuses on the nearest thumb.
  - When scrollbar and its hooks are imported on demand, the public styles are now also imported.
  - Fixed an issue where the mouse pointer style in the border area of the input-style component was incorrect when it was read-only.
  - Fix the issue where the old position property of Message does not take effect.
  - Fix the problem of the Slider component repeatedly re-rendering.
  - Fixed the rendering delay issue when dragging the Textarea component.
  - Fixed the issue where the Dialog used as a component had an abnormal mount position and the `root` property was ineffective.
  - Fixed the issue where VueRouter-related logic threw errors during measurement in the Menu component.
  - Fixed an issue where links in MenuItem and DropDown still showed the default focus outline on keyboard focus-visible.
]]]

[[[zh
## v0.1.5
> fix
- 新增
  - Popover、Tooltip、Popconfirm、DropDown 新增属性 `animationDuration` 控制进入、退出的动画时间。
- 修复
  - 修复了 Input、InputNumber、InputTag、Textarea、Select 等有输入框的组件，在暗黑模式下输入字体会变成黑色的问题。
  - 修复了 DropDown 组件，`option` 和 `group-label` 插槽失效的问题。
  - 修复了 DropDown、Select、AutoComplete、Menu 系列等有选项的组件，选项高度固定，影响插槽渲染的问题。
- 相关 issue：[#116](https://github.com/shika-works/pixelium-design/issues/116)、[#118](https://github.com/shika-works/pixelium-design/issues/118)
]]]
[[[en
## v0.1.5
> fix
- New Features
  - Added `animationDuration` property to Popover, Tooltip, Popconfirm, and DropDown to control the enter/exit animation duration.
- Fixes
  - Fixed an issue where Input, InputNumber, InputTag, Textarea, Select, and other input-containing components had black input text in dark mode.
  - Fixed an issue in DropDown where the `option` and `group-label` slots were not working.
  - Fixed an issue in DropDown, Select, AutoComplete, Menu, and other components with options where the fixed option height affected slot rendering.
- Related issues: [#116](https://github.com/shika-works/pixelium-design/issues/116), [#118](https://github.com/shika-works/pixelium-design/issues/118)
]]]

[[[zh
## v0.1.4
> fix
- 新增：
  - Form 组件新增 `enterSubmit` 属性控制回车是否触发提交，默认 `false`。
- 修复：
  - 修复在存在 `type="submit"` 按钮子组件的情况下，Form 组件按回车会触发提交的问题。
  - 修复 InputTag 按下回车以确认标签输入时，触发浏览器的表单提交的问题。
  - 修复了单独导入 Select 时，Select 组件多选的情况下，浮窗中 Tag 间隔消失的问题。
  - 修复 Select 组件在切换到 multiple 模式时的值处理逻辑，避免空值被错误转换为 `[null]` / `[undefined]`。
]]]
[[[en
## v0.1.4
> fix

- New Features:
  - Added `enterSubmit` property to the Form component to control whether the Enter key triggers submission. Defaults to `false`.
- Fixes:
  - Fixed an issue where the Form component would trigger submission upon pressing Enter when a child component with `type="submit"` was present.
  - Fixed an issue where pressing Enter in InputTag to confirm a tag would trigger the browser's default form submission.
  - Fixed missing margins for Tags in the Select floating overlay in multi-select mode when individual imported.
  - Fixed the Select component’s value handling when switching to multiple mode, preventing empty values from being incorrectly converted to `[null]` / `[undefined]`.
]]]

[[[zh
## v0.1.3
> fix
- 修复：
  - Select 和 AutoComplete 组件的虚拟滚动被意外地移除了。
  - 为以上修复补充测试用例。
]]]
[[[en
## v0.1.3
> fix
- Fixes:
  - The virtual scrolling for Select and AutoComplete components was accidentally removed.
  - Added test coverage for the above fix.
]]]

[[[zh
## v0.1.2
> fix
- 修复：
  - 修复 Textarea 组件在 Form 下无法换行的问题。
  - 修复 Button 组件 `shape="circle"` 和 `shape="square"` 的时候，padding 被错误添加，导致的 `size="small"` 时，宽度异常的问题。
  - 修复 Button 组件作为 ButtonGroup 子组件时，`shape="circle"` 失效的问题。
  - 修复 Button `shape="circle"` 和 `shape="square"` 的时候，在传入 `icon` 插槽或加载状态下，图标和内容一同展示的问题。
  - 为以上修复补充测试用例。
]]]
[[[en
## v0.1.2
> fix
- Fixes:
  - Fixed the issue where Textarea could not wrap in a Form.
  - Fixed the issue where Button with `shape="circle"` and `shape="square"` got incorrect extra padding, causing abnormal width when `size="small"`.
  - Fixed the issue where Button’s `shape="circle"` did not work when the Button was a child of ButtonGroup.
  - Fixed the issue where Button with `shape="circle"` and `shape="square"` displayed both icon and content together when `icon` slot was provided or in loading state.
  - Added test cases for the above fixes.
]]]

[[[zh
## v0.1.1
> hotfix
- 修复：
  - 修复 `MessageFunction` TS 类型丢失了静态方法的问题。
- 调整：
  - 把 mitt 依赖移动到 `"dependencies"` 配置中，并且在打包时视为外部依赖。
]]]
[[[en
## v0.1.1
> hotfix
- Fixes:
  - Fixed the `MessageFunction` TypeScript type missing static methods.
- Adjustment:
  - Moved the `mitt` dependency to the `"dependencies"` configuration and marked it as an external dependency during bundling.
]]]

[[[zh
## v0.1.0

- 新增：
  - 新增 notice 蓝色主题，对应 `'theme'` 和部分反馈组件的 `'type'` 属性的 `'notice'` 取值。
  - 新增反馈组件：Dialog、Popconfirm、Badge、Alert、Progress。
  - 新增导航组件：Menu、MenuItem、Submenu、MenuGroup、BackTop、DropDown、Breadcrumb、BreadcrumbItem、Pagination。
  - Tooltip 和 Popover 新增 `cascade` 属性，以维持嵌套浮窗的展示。
  - 新增多语言国际化模块，可以通过入口文件导出的 `locale` 调整对话框和确认弹出框的文本语言。
  - Link 新增属性 `variant` 取值为 `'normal'` 和 `'underline'`（默认），控制是否展示下划线。
  - VirtualList 新增插槽 `'scroll-container'` 自定义滚动容器，建议配合 `h` 函数或者 JSX 食用。
- 调整：
  - ⚠️需要注意⚠️ 移除形如 --px-primary|success|warning|danger|sakura-light|dark-number 的在项目中实际上未被使用到的 CSS 变量，例如 `--px-warning-light-1`。事实上组件的颜色直接源于 --px-color-light|dark-number 的 CSS 变量，例如：`--px-orange-light-1`。
  - ⚠️需要注意⚠️ 为更方便地使用高阶组件，受限于 Vue 的机制，Row 与 Col、Container 与 Aside、Grid 与 GridItem、ButtonGroup 与 Button、InputGroup 与各数据输入组件等配对组件，接收对应的 `provide` 数据时，现在对直接的亲代组件的类型不再做严格要求。
  - ButtonGroup 的 `shape` 增加可选值 `square` 和 `circle`，并且移除默认值。`square` 和 `circle` 时，Button 子组件的在视觉上长和宽相等。此处变更不会影响旧代码，因为 ButtonGroup 的 `shape` 默认值不存在时，时，Button 子组件也会采取 `rect` 的默认值。
  - 为 Switch 组件 canvas 绘制增加防抖，改为用 `transform` 来控制滑块位置，增加动画的流畅性（特便是高频率切换的时候）。
- 优化：
  - 给传入内部组件 props 的属性提供了更详细的类型声明。
  - 优化代码 & 完善测试用例。
  - 为大部分含有 canvas 的组件增加 `pollSizeChange` 属性，用于轮询尺寸变化更新渲染。
- 修复：
  - Vue 模板 `<style>` `lang` 属性错误设置导致样式重复。
  - 修复基于 OptionList 的下拉选项中，数据字体和字号 CSS 缺失的问题。
  - 修复在微任务中快速切换按钮 `loading` 状态时 canvas 渲染异常。
  - 修复在按钮 `size="small"` 时字体大小异常的问题。
  - 修复输入组件在 FormItem 中横向延申异常的问题。
  - 为 InputGroup 和 ButtonGroup 向子组件传递更新信息的 key 加上独特的 id，以防止影响其他组件下的子组件。另外，减少了检测子组件位置的频率。
  - 修复 Radio、Checkbox、Switch、Select、AutoComplete、Input、InputNumber、InputTag、Textarea、Slider 组件在内部点击时会触发 `focus` 和 `blur` 事件的问题。
  - 修复了输入控件的图标被聚焦时会出现焦点环的问题。
  - 修复了 Textarea 组件内部图标没有正常显示的问题。
  - 修复了 Slider 没有 emit `focus` 和 `blur` 事件的问题。
]]]
[[[en
## v0.1.0

- New Features:
  - Added notice blue theme, corresponding to the `'notice'` value of the `'theme'` property and some feedback components' `'type'` property.
  - Added feedback components: Dialog, Popconfirm, Badge, Alert, Progress.
  - Added navigation component: Menu, MenuItem, Submenu, MenuGroup, BackTop, DropDown, Breadcrumb, BreadcrumbItem, Pagination.
  - Added the `cascade` property to Tooltip and Popover to maintain the display of nested floating windows.
  - Added multi-language internationalization module; text language for dialogs and confirmation popups can be adjusted via the exported `locale` from the entry file.
  - Added a new `variant` property to Link with values `'normal'` and `'underline'` (default), controlling whether to display the `'underline'`.
  - VirtualList adds a new slot `'scroll-container'` for customizing the scroll container. It's recommended to use with the `h` function or JSX.
- Adjustment:
  - ⚠️ Note ⚠️ Removed unused CSS variables in the form of --px-primary|success|warning|danger|sakura-light|dark-number, such as `--px-warning-light-1`. In fact, component colors directly derive from the --px-color-light|dark-number CSS variables, for example: `--px-orange-light-1`.
  - ⚠️ Note ⚠️ To facilitate the use of higher-order components and due to limitations in Vue's mechanism, paired components such as Row and Col, Container and Aside, Grid and GridItem, ButtonGroup and Button, InputGroup and various data input components, etc., when receiving corresponding `provide` data, will now no longer strictly require the type of the immediate parent component.
  - The `shape` property of ButtonGroup now accepts two additional optional values: `square` and `circle`, and its default value has been removed. When set to `square` or `circle`, the child Button components will visually have equal height and width. This change will not affect existing code, as child Button components will default to using `rect` when no `shape` value is provided for the ButtonGroup.
  - Add debouncing to the canvas rendering of the Switch component, change the slider position control to use `transform`, and enhance the smoothness of animations (especially during high-frequency switching).
- Optimizations:
  - Provided more detailed type declarations for properties passed as props to internal components.
  - Optimized code & improved test coverage.
  - Added the `pollSizeChange` property to most components containing canvas for polling size changes to update rendering.
- Fixes:
  - Incorrect setting of the `lang` attribute in Vue template `<style>` tags leads to style duplication.
  - Fix the issue of missing CSS for data font and font size in OptionList-based dropdown options.
  - Fixed abnormal canvas rendering when toggling the button `loading` state rapidly within micro tasks.
  - Fix the font size issue when button's size is `'small'`.
  - Fixed the abnormal horizontal extension of input components within a FormItem.
  - Unique IDs have been added to the keys used by InputGroup and ButtonGroup to propagate updates to child components, preventing interference with child components in other groups. Additionally, the frequency of positional checks has been reduced.
  - Fix the issue where components such as Radio, Checkbox, Switch, Select, AutoComplete, Input, InputNumber, InputTag, Textarea, and Slider trigger `focus` and `blur` events when clicked internally.
  - Fixed an issue where a focus ring would appear when the icon inside an input control was focused.
  - Fixed an issue where icons inside the Textarea component were not displayed correctly.
  - Fixed the issue where Slider did not emit `focus` and `blur` events.
]]]

[[[zh
## v0.0.5
> hotfix
- 修复：
  - ⚠️需要注意⚠️ 修复 `setPixelSize` 函数设置 CSS 变量异常的问题，并且增加 `dynamicComponentSize` 参数控制像素尺寸对绝大部分组件尺寸计算的影响，避免引起修复前后组件尺寸变化的问题。
  - 修复 Tag 组件 `line-height` 没有正确设置的问题，这会导致 `size="small"` 的 Tag 被撑高。
  - 修复 Select `size="small"` 时高度没有正确设置的问题。
  - 修复 InputTag 组件高度相关 CSS 没有被正确设置（虽然视觉上看起来是没有问题的）。
]]]
[[[en
## v0.0.5
> hotfix
- Fixes:
  - ⚠️ Note ⚠️ Fix the issue where the `setPixelSize` function incorrectly set CSS custom properties, and add a `dynamicComponentSize` parameter to control how pixel size affects size calculations for most components, preventing size differences before and after the fix.
  - Fixed an issue where the Tag component's `line-height` was not set correctly, causing Tags with `size="small"` to be taller than intended.
  - Fix the issue where the height is not correctly set when using Select `size="small"`.
  - Fix the problem where the CSS related to the height of the InputTag component is not properly configured (even though it appears visually correct).
]]]

[[[zh
## v0.0.4

> hotfix

- 修复：
  - 优化了输入控件错误触发键盘操作提示边框的问题，优化了相关样式，后续会使用更合理的机制处理这一逻辑。
]]]

[[[en
## v0.0.4

> hotfix

- Fixes:
  - Optimized the issue where input controls incorrectly triggered keyboard operation hint borders. Related styles have been improved. A more reasonable mechanism will be used to handle this logic in the future.
]]]

[[[zh
## v0.0.3

- 新增：
  - 支持切换像素宽度，支持 2px 和 4px。
  - 完善表单组件：Form、FormItem、Switch、Slider、Radio、RadioGroup、Checkbox、CheckboxGroup。
  - 新增图片展示组件 Image 和头像组件 Avatar。
  - 新增虚拟列表组件 VirtualList。
  - 新增图片像素化工具函数 `pixelate`。
  - 新增视觉组件文本描边 TextOutline。
  - 加入了 modern-normalize 的预设样式可供导入。
- 调整：
  - ⚠️需要注意⚠️ `'default'` 的 `shape` 属性重命名为 `'rect'`，旧有组件中的 `'default'` 依然生效。
  - ⚠️需要注意⚠️ ButtonGroup 增加 `theme` 属性，现在 ButtonGroup 和 Button 会将来自上级组件（例如 Form）注入的 `readonly` 属性作为 `disabled` 处理。
  - ⚠️需要注意⚠️ 部分组件内部 `size`、`variant`、`theme`、`shape` 的默认值实现方法发生变动，从 `withDefaults` 变为 `computed`，以适应嵌套组件属性优先级影响的实现。
  - ⚠️需要注意⚠️ 按需导入图标时，将不会自动导入组件库公共样式。
- 优化：
  - Select 组件增加 `label` 插槽。
  - InputGroup 增加 `readonly` 属性。
  - Main 组件增加 `soft` 属性设置柔和背景。
  - 优化弧线绘制算法。
  - 选项组的子选项增加缩进。
  - 优化 Select 组件的 `focus` 和 `blur` 事件触发。
  - 各种下拉和弹窗组件增加属性控制是否在隐藏时销毁内容。
  - 优化代码 & 完善测试用例。
- 修复：
  - 修复 `variant="text"` 的 Button 组件在 ButtonGroup 和 InputGroup 下的渲染。
  - 修复表单控件 `focus` 和 `blur` 事件没有 emit 的问题。
  - 下拉选项设置 `tabindex`。
]]]
[[[en
## v0.0.3

- New features:
  - Support switching pixel widths, supporting 2px and 4px.
  - Improve form components: Form, FormItem, Switch, Slider, Radio, RadioGroup, Checkbox, CheckboxGroup.
  - Add image display component Image and avatar component Avatar.
  - Add virtual list component VirtualList.
  - Add a utility function `pixelate` for image pixelation.
  - Added visual component TextOutline for text stroke effect.
  - Added importable modern-normalize preset styles
- Adjustment:
  - ⚠️ Note ⚠️ The `shape` property `'default'` is renamed to `'rect'`, `'default'` in existing components remains valid.
  - ⚠️ Note ⚠️ ButtonGroup now has a `theme` property, and both ButtonGroup and Button treat `readonly` property injected from ancestor components (e.g., Form) as `disabled`.
  - ⚠️ Note ⚠️ Default value implementation for `size`, `variant`, `theme`, `shape` in some components changed from `withDefaults` to `computed` to support nested component property priority.
  - ⚠️ Note ⚠️ When importing icons on demand, component library common styles will no longer be automatically imported.
- Optimizations:
  - Add `label` slot to the Select component.
  - Add `readonly` property to InputGroup.
  - Add the `soft` property to the Main component to set a soft background.
  - Optimize the arc drawing algorithm.
  - Add indentation to sub-options of option groups.
  - Optimize the triggering of `focus` and `blur` events for the Select component.
  - Add a prop to dropdown and popup components to control whether content is destroyed when hidden.
  - Optimize code & improve test cases.
- Fixes:
  - Fix the rendering of Button components with `variant="text"` in ButtonGroup and InputGroup.
  - Fix the bug where the `focus` and `blur` events of form controls are not being emitted.
  - Set `tabindex` for dropdown options.
]]]


[[[zh
## v0.0.2

- 新增组件: Input、InputNumber、Textarea、InputGroup、Input、GroupLabel、Tag、InputTag、Tooltip、Popover、Empty、AutoComplete、Mask、Spin、Select。
- 加入图标库 pixelarticons。
- 优化代码。
]]]

[[[en
## v0.0.2

- New components added: Input, InputNumber, Textarea, InputGroup, Input, GroupLabel, Tag, InputTag, Tooltip, Popover, Empty, AutoComplete, Mask, Spin, Select.
- Integrated the pixelarticons icon library.
- Code optimization.
]]]