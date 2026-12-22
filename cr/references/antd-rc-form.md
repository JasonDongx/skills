# antd 3.x / rc-form 托管字段核对

antd 3.x 的 Form 基于 rc-form 2.x + async-validator 1.x。在「字段值怎么来」和「规则怎么校验」之间有几条反直觉的行为：lint、编译都不报，组件代码读着也正常，只在特定操作下白屏或误报。

## 常见坑

- **对象值字段挂了 `onBlur` 触发器**：rc-form 会把每个校验触发器都当成取值事件，用默认 `getValueFromEvent` 取 `e.target.value`。RangePicker（DatePicker / MonthPicker 同理）把 `onBlur` 挂在外层 span 上，失焦时 target 是里面的只读 `<input>`，取到的是展示文本字符串（如 `"2026-10-21"`）。字段值变成字符串后，RangePicker 的 `getShowDateFromValue` 把它解构成 `'2'`、`'0'`，再调 `'0'.isSame` 抛错（`end.isSame is not a function`），整树卸载。空值时取到 `''` 走 `value || []` 不崩，所以表现为「有值才白屏」。**修法：校验触发器只留 `onChange`。**
- **包装组件的隐式规则 + 数字初值**：包装组件（如自定义的 `<XxxItem>`）可能对没有传某个 prop 的字段也挂一条 `{ validator: null }`。async-validator 对既没 `type` 也没 `pattern` 的规则默认按 `type: 'string'` 做 `typeof` 检查（只有「仅含 required」的规则才走 required 校验器），而表单初值可能是 `Number(...)` 预填的数字，直接报 `xxx is not a string`。在别的规则上加 `transform` 无效——transform 只影响同一字段里排在它后面的规则。**修法：交给表单的初值转成字符串。**
- **`required + type:'array'` 的空值**：空值只能是 `undefined` 或 `[]`，不能是 `[null, null]`（长度为 2 的数组算非空，必填失效）。

**排错提醒**：

- 只拿业务方写的那几条规则做孤立单测会漏掉包装组件偷偷加的规则——单测全绿，但测的不是线上那条链路。**复现不出原始报错文案，就不算找到根因。**
- 看到报错里的 `isSame` 要对照报错栈给的文件和行（`antd/lib/date-picker/RangePicker.js` 的 `getShowDateFromValue`），别去翻同名的其他函数。
- 现象和推断对不上时（如「有值才白屏」对上「空值导致」），先推翻推断，而不是再补一套解释去圆。

## 检查动作（改动涉及 `getFieldDecorator` / `getFieldProps` 时）

1. **校验触发器**：列出每个字段的 `validate[].trigger` / `validateTrigger`。挂 `onBlur` 的字段，rc-form 失焦时会用 `getValueFromEvent(第一个参数)` 重新取值：参数带 `target`（DOM 事件）就取 `e.target.value` 字符串，否则原样用这个参数。所以要看**组件失焦时给 `props.onBlur` 传的是什么**，不要按「是不是原生输入框」一刀切：
   - **传 DOM 事件、但字段值本该是对象/数组**：会被写成展示文本字符串，按「必须修复」报。RangePicker 会白屏；DatePicker / MonthPicker 与它共用 `antd/lib/date-picker/wrapPicker.js`，`handleBlur` 同样原样转发事件（源码确认即可）。
   - **传 DOM 事件、字段值是数字**（InputNumber）：不崩，值从 `7` 变成 `"7"`。只有下游有严格比较（`===`/`!==`）、`typeof` 判断或直接参与 `+` 运算时才是问题；搜一遍这些字段的消费点，没有就不报。
   - **传的是值本身**：不受影响。rc-select（antd Select）失焦时调用 `props.onBlur(value)`，源码确认。
   - **组件不调用 `props.onBlur`**：不受影响。比如 antd 3.x Upload 底层 `rc-upload/lib/AjaxUploader.js` 只挂 `onClick`/`onKeyDown`/`onDrop`/`onDragOver`。
   - **原生 Input / TextArea**：本来就取 `e.target.value`，没问题。
   - 没列到的组件（Cascader、自定义组件等）：去 `node_modules` 里查它调用 `props.onBlur(` 时传的参数再下结论。
2. **包装组件的隐式规则 × 初值类型**：读包装组件实际传给 getFieldDecorator 的完整 `validate`，不要只看业务方传进去的 `rules`。只要存在没有 `type`/`pattern` 的规则（含 `{ validator: null }`），字段值就必须是字符串；初值来自 `Number(...)`、`parseInt` 或后端 number 字段时，要在交给表单前转成字符串。
3. **必填 + 空值形态**：`required` 配 `type:'array'` 时，空值只能是 `undefined` 或 `[]`，不能是 `[null, null]`。
4. **跨文件追真实类型**：初值类型回到 Controller 预填、Handlers 回写、Model initialState 去确认，组件文件里看不出来。
5. **验证方式**：机制拿不准时，用 jsdom + 项目内的 React / antd / rc-form，通过 `@babel/register` 加载**真实组件文件**（只 mock 上下文 hook 如 `react-imvc/hook`），按用户的原始操作（聚焦、点击、失焦、保存时的 `validateFields`）跑一遍。要求修复前能复现出与报错一致的文案，修复后同一步骤不再出现，并补测正常路径（合法值通过、空值仍拦截）。只测规则、只测底层库都不算验证。脚本放工作区 `.tmp/`，用完删除。
6. 发现的问题按「必须修复」列入报告，附修正写法。
