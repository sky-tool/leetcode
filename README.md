# LeetCode 练习项目

这个项目用于练习 LeetCode 算法题目，使用 TypeScript 实现。

## 项目结构

```
src/              # 源代码目录
  utils/          # 工具函数目录
  tests/          # 测试文件目录
```

## 已实现的题目

1. **第一题：两数之和**
   - 文件：`src/twoSum.ts`
   - 测试：`src/tests/twoSum.test.ts`
   - 运行：`npm run dev` 或 `npm test`

2. **第二题：两数相加**
   - 文件：`src/addTwoNumbers.ts`
   - 测试：`src/tests/addTwoNumbers.test.ts`
   - 运行：`npm run dev:add` 或 `npm run test:add`

## 使用方法

1. **开发模式**：直接运行 TypeScript 文件
   ```bash
   npm run dev      # 运行第一题
   npm run dev:add  # 运行第二题
   ```

2. **测试**：运行测试文件
   ```bash
   npm test      # 测试第一题
   npm run test:add  # 测试第二题
   ```

3. **构建**：编译 TypeScript 为 JavaScript
   ```bash
   npm run build
   ```

4. **运行构建后的代码**：
   ```bash
   npm start
   ```

## 添加新的 LeetCode 题目

1. 在 `src/` 目录下创建新的 TypeScript 文件
2. 实现算法逻辑
3. 在 `src/tests/` 目录下创建对应的测试文件
4. 更新 `package.json` 添加新的运行脚本
5. 使用 `npm test` 运行测试验证结果