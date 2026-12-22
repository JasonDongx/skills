# JSX 属性粘连扫描

**问题**：JSX 里无值布尔属性漏了空格、直接粘上下一个属性名，或属性名拼错。lint 不报、编译不报、页面也不崩，只是静默失效——文案不渲染、label 不显示、布局错乱，很难发现。

常见形态：

- `showIcon` + `message` → `showIconmessage`（Alert 文案不渲染）
- `required` + `label` → `requiredlabel`（Form.Item 的 label 不显示）
- `wrapperCol` 少个字母 → `wrapperCo`（表单布局宽度失效）

原理：**带值属性**（`type="x"`）粘连会直接语法报错；危险的只有**无值布尔属性**粘连和属性名拼错。

## 检查动作

1. 优先只扫本次改动涉及的 JSX 文件，聚焦本次引入的风险。
2. 对每个文件的 `<Alert>`、`<Form.Item>`、`<Button>`、`<Input>`、`<Select>`、`<Modal>` 等常见组件，核对布尔属性（`showIcon` / `required` / `disabled` / `bordered` / `loading` / `allowClear` / `closable` / `showSearch` 等）后面是否紧跟了小写字母（说明粘连）。
3. 需要全仓兜底扫描时，写一个临时脚本（落在 `.tmp/`，跑完 `rm -f` 删除）：遍历源码 `.js`/`.jsx`，用正则 `\b(布尔属性名列表)([a-z][a-zA-Z0-9]*)\s*=` 匹配「布尔属性名 + 紧跟小写字母 + 最终带等号」的可疑 token。布尔属性名列表覆盖常见布尔属性（`showIcon` / `showSearch` / `allowClear` / `autoFocus` / `bordered` / `disabled` / `loading` / `closable` / `required` / `multiple` / `spinning` / `visible` / `vertical` / `wrap` 等）。
4. **必须配白名单剔除误报**，否则会淹没在合法属性里。已知合法的「以布尔词开头的完整属性名」至少包括：`dangerouslySetInnerHTML`、`wrapperCol`、`wrapperClassName`、`wrappedComponentRef`。命中这些直接跳过；剩下的逐一读上下文人工确认——真粘连就拆成两个属性 / 改回正确拼写，合法属性就补进白名单。
5. 发现的真粘连问题，按「必须修复」列入报告，并给出拆分后的正确写法。
