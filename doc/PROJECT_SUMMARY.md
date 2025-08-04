# LeetCode 练习项目总结

## 项目概述
本项目是一个用于练习 LeetCode 算法题目的 Node.js 环境，使用 TypeScript 语言开发，便于类型检查和代码提示。

## 项目创建过程

### 1. 初始化项目
- 使用 `npm init -y` 初始化 Node.js 项目
- 创建了基础的 package.json 文件

### 2. 配置 TypeScript 环境
- 安装了 TypeScript 相关依赖：
  - `typescript`: TypeScript 编译器
  - `@types/node`: Node.js 类型定义
  - `ts-node`: 直接运行 TypeScript 文件的工具
- 创建了 `tsconfig.json` 配置文件，配置了编译选项

### 3. 创建项目结构
```
src/              # 源代码目录
  utils/          # 工具函数目录
  tests/          # 测试文件目录
```

### 4. 添加示例代码
- 实现了经典的 LeetCode 第一题"两数之和"（twoSum.ts）
- 使用哈希表优化算法，时间复杂度为 O(n)
- 创建了测试文件验证代码正确性

### 5. 配置 npm 脚本
在 package.json 中添加了以下脚本：
- `build`: 编译 TypeScript 为 JavaScript
- `dev`: 直接运行 TypeScript 文件
- `test`: 运行测试文件
- `start`: 运行编译后的 JavaScript 文件

### 6. 创建文档
- README.md: 项目使用说明
- PROJECT_SUMMARY.md: 项目总结文档（当前文件）

## 使用方法

1. **添加新题目**：
   - 在 `src/` 目录下创建新的 TypeScript 文件实现算法
   - 在 `src/tests/` 目录下创建对应的测试文件

2. **运行代码**：
   - 开发模式：`npm run dev`
   - 测试：`npm test`
   - 构建：`npm run build`
   - 运行构建后的代码：`npm start`

## 项目特点
- 使用 TypeScript 提供类型安全
- 结构清晰，便于管理多个题目
- 包含测试机制，确保代码正确性
- 配置了常用的 npm 脚本，使用方便

## 注意事项
- 在测试文件中引用其他模块时，需要确保路径正确
- 添加新题目时建议同时创建对应的测试文件