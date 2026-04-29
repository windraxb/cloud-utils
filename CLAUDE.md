# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

`@windraxb/cloud-utils` 是一个 TypeScript 工具函数库（v2.0.0），提供常用的日期、数字、字符串、DOM、校验、设备检测等工具方法。

## 常用命令

```bash
yarn dev          # 开发模式（watch，生成 UMD 开发版本）
yarn build        # 生产构建，生成全部格式（UMD/ESM/CJS/min）+ .d.ts 类型声明
yarn lint         # ESLint 检查并自动修复 src/ 下的 .ts 文件
yarn test         # lint + mocha 全流程测试（ts-node 直接测源码）
yarn gen:docs     # 基于 JSDoc 生成 API 文档到 docs/
```

## 架构

- **`src/core/`** — 每个工具函数一个独立 `.ts` 文件，使用 `export default`
- **`src/main.ts`** — 汇总导出入口，所有新函数必须在此注册 `export {default as xxx} from './core/xxx'`
- **`build/config.js`** — Rollup v4 构建配置，使用 `@rollup/plugin-typescript`
- **`tsconfig.json`** — TypeScript 配置（strict: true, target: ES2015）
- **`test/`** — Mocha + Chai 测试（`.spec.ts`），通过 ts-node 直接从源码导入

## 构建产物

构建输出到 `dist/` 目录：
- `cloud-utils.common.js` — CommonJS
- `cloud-utils.esm.js` — ES Module
- `cloud-utils.js` — UMD（开发版）
- `cloud-utils.min.js` — UMD（压缩生产版）
- `cloud-utils.esm.d.ts` — 自动生成的类型声明

## 添加新函数的步骤

1. 在 `src/core/` 创建新 `.ts` 文件，`export default` 导出函数（带类型注解）
2. 在 `src/main.ts` 添加 re-export
3. 在 `test/` 添加对应 `xxx.spec.ts` 测试
4. 运行 `yarn test` 验证

## 注意事项

- 兼容性：target ES2015，支持 Android 6 + iOS 10
- ESLint 使用 `@typescript-eslint`，规则见 `.eslintrc.js`
- 函数注释使用 JSDoc 格式，中文描述
- 浏览器依赖函数需要 SSR 守卫（`typeof navigator === 'undefined'`）
- 包管理器使用 yarn（有 yarn.lock）
