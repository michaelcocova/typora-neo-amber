# Neo Amber · 扩展语法

## 文字与链接

自动链接 https://typora.io 和 [带标题的链接](https://typora.io "Typora")。按 <kbd>⌘</kbd> + <kbd>S</kbd> 保存。

**粗体**、*斜体*、~~删除线~~、<u>下划线</u>、==高亮==、水分子 H~2~O、面积 36 cm^2^ 和脚注[^film]。

未启用扩展语法时，可对照 HTML 写法。<mark>高亮</mark>、H<sub>2</sub>O、36 cm<sup>2</sup>。

“桥下的光”——同一卷胶片，三种色温…… 也可以试试 "City Walk" -- dawn ...

### 设备清单

1. 机身
   - 测光表
   - 快门线
2. 镜头
   - 35 mm
   - 50 mm

#### 35 mm · 街景

##### 50 mm · 细节

###### 85 mm · 远景

## GitHub 警告框

> [!NOTE]
> 这一卷使用 ISO 400 的黑白胶片。

> [!TIP]
> 在同一位置等一班船经过，再拍一次倒影。

> [!IMPORTANT]
> 将卷号写在片袋和扫描目录上。

> [!WARNING]
> 未回卷前不要打开机背。

> [!CAUTION]
> 确认备份可读取后再清空存储卡。

## 公式与分隔符

行内公式 $E=mc^2$ 和另一种写法 \(a^2+b^2=c^2\)。

$$
\bar{x}=\frac{1}{n}\sum_{i=1}^{n}x_i
$$

\[
\int_0^1 x^2\,dx=\frac{1}{3}
\]

```math
\begin{pmatrix}1 & 2 \\ 3 & 4\end{pmatrix}
```

## 代码换行与缩进

```js
function caption(frame) {
  const location = "苏州河，外白渡桥下。清晨七点半，第一班船划过水面，窗户、路灯和桥上的行人都在水纹里散开。"
  return [frame, location].join(" · ")
}
```

## 图表

### Mermaid

```mermaid
graph LR
  A[拍摄] --> B[冲洗]
  B --> C[扫描]
  C --> D[归档]
```

### 序列图

```sequence
摄影师->冲印店: 送交胶片
冲印店-->摄影师: 交付扫描件
```

### 流程图

```flow
st=>start: 选片
op=>operation: 校色
e=>end: 输出
st->op->e
```

## 本地图片

![Neo Amber 排版预览](./preview.png)

[^film]: 每个底片袋对应一个卷号。
