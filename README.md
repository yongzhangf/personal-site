# Personal Site

个人网站，用于发布文档和博客、展示个人应用，并提供一些辅助页面。

## 功能

- **多语言界面**：支持中文、英语和日语；文档与博客内容按语言目录维护。
- **文档中心**：使用 MDX 编写文档，提供导航、站内搜索和章节目录。
- **博客**：支持多语言文章列表与详情、封面和作者信息，以及可点击跳转的自动目录。
- **丰富的 MDX 内容**：支持 GFM、代码高亮、Mermaid 图表和 KaTeX 数学公式。
- **个人应用展示**：包含 Plum Blossoms（L-Assistant）介绍、功能展示和相关页面。
- **主题切换**：支持浅色、深色和跟随系统设置。

## 技术栈

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/) 6
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Radix UI](https://www.radix-ui.com/) 无障碍 UI 基础组件
- [MDX](https://mdxjs.com/)：`next-mdx-remote`、Remark、Rehype
- Mermaid、KaTeX：图表与数学公式
- 完整依赖列表和版本见 [package.json](./package.json)

## 环境要求

- Node.js 20.9 或更高版本（Next.js 16 的最低要求）
- npm

## 本地开发

```bash
# 安装锁定版本的依赖
npm ci

# 启动开发服务器（默认 http://localhost:3000）
npm run dev
```

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动 Next.js 开发服务器 |
| `npm run lint` | 运行 ESLint 检查 |
| `npm run build` | 构建生产版本 |
| `npm start` | 启动生产服务器（需先运行构建） |

## 项目结构

```text
src/
├── app/[lang]/          # 多语言页面与路由
├── components/          # 通用组件、导航、目录和 MDX 组件
├── contents/
│   ├── blogs/<lang>/    # 各语言博客 MDX
│   └── docs/<lang>/     # 各语言文档 MDX
├── dictionaries/        # 中文、英语、日语界面文案
└── lib/                 # 路由、内容解析和通用逻辑
public/                  # 图片及其他静态资源
```

## 内容维护

- 博客文章放在 `src/contents/blogs/<lang>/`，每篇文章使用 `.mdx` 文件，并通过 frontmatter 提供标题、描述、日期、作者和封面。
- 文档放在 `src/contents/docs/<lang>/`，按文档路由组织目录和 `index.mdx`。
- MDX 中的二级至四级标题会生成章节目录；较宽的 Markdown 表格可在内容区域内横向滚动。
- 新增界面文案时，请同步更新 `src/dictionaries/` 中对应的语言文件。

## 版本

当前版本：**0.2.0**

## 致谢

本项目基于 [AriaDocs](https://github.com/nisabmohd/Aria-Docs) 模板开发，感谢其优秀的开源贡献。
