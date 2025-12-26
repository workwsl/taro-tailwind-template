# Taro + React + TypeScript + TailwindCSS 小程序项目

基于 **Taro 4.x** 的微信小程序开发模板，使用 React 18、TypeScript 5 和 TailwindCSS 4 构建。

## ✨ 特性

- 🎯 **Taro 4.x** - 多端统一开发框架，使用 React 语法输出微信小程序
- ⚛️ **React 18.x** - 函数组件与 Hooks，现代化的 UI 开发方式
- 📘 **TypeScript 5.x** - 完整的类型支持，提高代码质量
- 🎨 **TailwindCSS 4.x** - 原子化 CSS，90% 的样式使用 Tailwind 类名实现
- 🔧 **weapp-tailwindcss** - TailwindCSS 小程序适配工具，自动转换 Tailwind 类名为小程序兼容的样式
- 🗂️ **Zustand** - 轻量级全局状态管理
- 🎭 **Iconify + lucide** - 图标系统，默认使用 lucide 图标集合
- 🔧 **完善的开发规范** - 代码规范、API 规范、页面规范等

## 🚀 快速开始

### 环境要求

- Node.js >= 18
- pnpm >= 8（推荐使用 pnpm）

### 安装依赖

```bash
pnpm install
```

### 开发

```bash
# 微信小程序开发
pnpm dev

# 其他平台
pnpm dev:h5      # H5
pnpm dev:alipay  # 支付宝小程序
pnpm dev:swan    # 百度小程序
```

### 构建

```bash
# 微信小程序构建
pnpm build

# 其他平台
pnpm build:h5      # H5
pnpm build:alipay  # 支付宝小程序
```

### 打开微信开发者工具

```bash
pnpm open
```

## 📁 项目结构

```
src/
├── app.ts                  # Taro 应用入口
├── app.config.ts           # 小程序全局配置
├── app.css                 # 全局样式
│
├── pages/                  # 小程序页面（小驼峰命名）
│   └── index/
│       ├── index.tsx       # 页面组件
│       ├── index.config.ts # 页面配置
│       └── index.css      # 页面样式
│
├── components/             # 公共组件
├── hooks/                  # 自定义 Hooks
├── services/               # API 请求封装
├── store/                  # 全局状态（Zustand）
├── styles/                 # 全局样式与 CSS 变量
└── utils/                  # 工具函数
```

## 🎯 核心约定

### 路径别名

使用 `@` 别名指向 `src` 目录：

```typescript
import { UserAPI } from '@/services'
import { useUserStore } from '@/store'
import { formatPhone } from '@/utils'
```

### 命名规范

- **组件文件**: PascalCase（`UserCard.tsx`）
- **工具文件**: camelCase（`useRequest.ts`）
- **页面目录**: camelCase（`home/`、`productDetail/`）
- **组件目录**: PascalCase（`Common/`、`Business/`）
- **常量**: UPPER_SNAKE_CASE（`API_BASE_URL`）

### 样式规范

- **优先使用 TailwindCSS**：90% 的样式使用 Tailwind 原子类
- **weapp-tailwindcss 自动适配**：通过 weapp-tailwindcss 自动将 Tailwind 类名转换为小程序兼容的样式
- **Less/CSS 作为补充**：仅用于全局变量、第三方组件覆盖、复杂动画等
- **BEM 命名**：使用 Less/CSS 时遵循 BEM 规范

### API 接口规范

- 按业务模块划分目录（`services/user/`、`services/product/`）
- 每个模块包含 `index.ts`（API 方法）和 `types.ts`（类型定义）
- **类型命名必须使用模块前缀**（`UserInfo`、`UserLoginParams`）

## 📚 文档

详细的开发文档位于 [docs](./docs) 目录：

- [📖 文档索引](./docs/README.md) - 所有文档的索引
- [🚀 快速开始](./docs/QUICK_START.md) - 5 分钟上手指南
- [📁 项目结构](./docs/PROJECT_GUIDE.md) - 详细的目录说明
- [⚛️ React 开发规范](./docs/REACT_GUIDE.md) - 组件开发规范
- [🔌 API 开发规范](./docs/API_GUIDE.md) - Services 模块规范
- [📄 页面开发规范](./docs/PAGE_GUIDE.md) - 页面和样式规范
- [🗂️ 状态管理指南](./docs/ZUSTAND_GUIDE.md) - Zustand 使用指南
- [💻 代码格式化配置](./docs/FORMAT_CONFIG.md) - Prettier 和 ESLint
- [📝 Git 提交规范](./docs/GIT_COMMIT_GUIDE.md) - Commit 规范

## 🔗 Cursor Rules

项目包含详细的开发规范，位于 [.cursor/rules](./.cursor/rules) 目录：

- [⚠️ 小程序特性和限制](./.cursor/rules/miniprogram-constraints.mdc) - **小程序开发者必读**
- [⚛️ React 开发规范](./.cursor/rules/react-development.mdc)
- [📄 页面开发规范](./.cursor/rules/page-development.mdc)
- [🔌 API 开发规范](./.cursor/rules/api-development.mdc)
- [🎨 样式编写规范](./.cursor/rules/style-guidelines.mdc)
- [🛠️ 工具函数规范](./.cursor/rules/utils-guidelines.mdc)
- [🗂️ 状态管理规范](./.cursor/rules/state-management.mdc)
- [📝 代码规范](./.cursor/rules/code-standards.mdc)

## 🎨 代码风格

- **不使用分号**（semi: false）
- **使用单引号**（singleQuote: true）
- **每行最大 100 字符**（printWidth: 100）
- **缩进 2 个空格**（tabWidth: 2）
- **ES5 兼容的尾随逗号**（trailingComma: 'es5'）
- **箭头函数单参数不加括号**（arrowParens: 'avoid'）

## ⚠️ 小程序开发注意事项

1. **使用 Taro 组件**：使用 `<View>`、`<Text>` 等 Taro 组件，不使用 HTML 标签
2. **使用 Taro API**：路由使用 `Taro.navigateTo`，存储使用 `Taro.getStorage`
3. **使用 Taro 生命周期**：页面使用 `useLoad`、`useShow` 等，而非 `useEffect`
4. **配置域名白名单**：在微信公众平台后台配置 request 合法域名
5. **必须使用 HTTPS**：不支持 HTTP 协议

详细说明请查看 [小程序特性和限制](./.cursor/rules/miniprogram-constraints.mdc)

## 📦 技术栈

- **框架**: Taro 4.1.9
- **UI 库**: React 18
- **语言**: TypeScript 5.9.3
- **样式**: TailwindCSS 4.1.18 + weapp-tailwindcss 4.9.2
- **状态管理**: Zustand（可选）
- **图标**: Iconify + lucide
- **包管理**: pnpm 10.26.1

## 🔧 开发工具

- **ESLint** - 代码检查
- **Prettier** - 代码格式化
- **TypeScript** - 类型检查
- **weapp-tailwindcss** - TailwindCSS 小程序适配，自动转换 Tailwind 类名

## 🎨 TailwindCSS + weapp-tailwindcss

项目使用 **weapp-tailwindcss** 实现 TailwindCSS 在小程序环境中的完美适配。

### 工作原理

weapp-tailwindcss 会在构建时自动：
- 将 Tailwind 类名（如 `flex`、`bg-blue-500`）转换为小程序兼容的样式
- 处理 rem 到 rpx 的单位转换
- 优化样式输出，减少包体积

### 配置说明

项目已完整配置 weapp-tailwindcss：

1. **Webpack 插件配置**（`config/index.ts`）：
   ```typescript
   import { UnifiedWebpackPluginV5 } from 'weapp-tailwindcss/webpack'
   
   // 在 webpackChain 中配置
   chain.merge({
     plugin: {
       install: {
         plugin: UnifiedWebpackPluginV5,
         args: [{
           rem2rpx: true,
           injectAdditionalCssVarScope: true,
           cssEntries: [path.resolve(__dirname, '../src/app.css')],
         }],
       },
     },
   })
   ```

2. **CSS 导入**（`src/app.css`）：
   ```css
   @import "tailwindcss";
   @import "weapp-tailwindcss";
   ```

3. **Postinstall 脚本**（`package.json`）：
   ```json
   {
     "scripts": {
       "postinstall": "weapp-tw patch --clear-cache"
     }
   }
   ```

### 使用方式

直接使用 Tailwind 类名，无需额外配置：

```tsx
<View className='flex items-center justify-center bg-blue-500 text-white rounded-lg p-4'>
  <Text className='text-lg font-semibold'>按钮</Text>
</View>
```

weapp-tailwindcss 会自动处理所有 Tailwind 类名，转换为小程序可识别的样式。

### 注意事项

- ✅ 直接使用 Tailwind 类名，无需担心兼容性
- ✅ 支持所有 Tailwind 功能（响应式、状态变体等）
- ✅ 自动处理 rem 到 rpx 的转换
- ⚠️ 首次安装依赖后会自动执行 `weapp-tw patch` 命令
- ⚠️ 如遇样式问题，可运行 `pnpm postinstall` 重新执行 patch

更多信息请查看 [weapp-tailwindcss 文档](https://weapp-tw.icebreaker.top/)

## 📖 参考资源

- [Taro 官方文档](https://docs.taro.zone/)
- [微信小程序开发文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [React 官方文档](https://react.dev/)
- [TypeScript 文档](https://www.typescriptlang.org/)
- [TailwindCSS 文档](https://tailwindcss.com/)
- [weapp-tailwindcss 文档](https://weapp-tw.icebreaker.top/) - TailwindCSS 小程序适配工具
- [Zustand 文档](https://docs.pmnd.rs/zustand)

## 📄 License

MIT

