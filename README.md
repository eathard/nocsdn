# Block Baidu Unwanted Results - Chrome Extension

Chrome 浏览器插件，用于在百度搜索结果中屏蔽指定内容。

## 屏蔽内容

- CSDN 博客 (`blog.csdn.net`, `csdn.net`)
- 文心智能体
- 文心快码
- 广告

## 安装方法

### 方法一：加载未打包的扩展（推荐）

1. 打开 Chrome 浏览器
2. 在地址栏输入 `chrome://extensions/` 并回车
3. 在页面右上角开启**开发者模式**开关
4. 点击左上角的**加载已解压的扩展程序**按钮
5. 选择本插件所在的文件夹（包含 manifest.json 的目录）
6. 安装完成，插件会自动生效

### 方法二：通过 zip 文件安装

1. 解压 `nocsdn.zip` 到任意目录
2. 按照方法一的步骤加载解压后的文件夹

## 使用说明

安装完成后，在百度 (baidu.com) 搜索时，所有匹配的内容会自动被隐藏。

插件仅作用于 `www.baidu.com` 域名，不影响其他网站。

## 文件说明

| 文件 | 说明 |
|------|------|
| `manifest.json` | Chrome 扩展配置文件 |
| `content.js` | 内容脚本，负责过滤搜索结果 |
| `README.md` | 本说明文件 |

## 自定义屏蔽规则

如需添加更多屏蔽内容，编辑 `content.js` 文件中的数组：

```javascript
// CSDN 相关域名
const CSDN_PATTERNS = [
  'blog.csdn.net',
  'csdn.net',
  'csdn'
];

// 其他需要屏蔽的关键词
const BLOCK_TEXT_PATTERNS = [
  '文心智能体',
  '文心快码',
  '广告'
  // 在此添加更多关键词
];
```

## 卸载方法

1. 访问 `chrome://extensions/`
2. 找到 "Block CSDN" 扩展
3. 点击**移除**按钮
