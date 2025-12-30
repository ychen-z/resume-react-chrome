# Implementation Plan: 人岗匹配评分插件

**Branch**: `[1-job-fit-scoring]` | **Date**: 2025-12-30 | **Spec**: ../spec.md  
**Input**: Feature specification from `/specs/1-job-fit-scoring/spec.md`

**Note**: 本计划依据宪章与规格生成，目标是明确技术上下文、质量门禁与交付结构。

## Summary

围绕候选人与岗位核心要求的契合度，按照硬实力、软实力、岗位适配性三维度进行评分并提供可解释结果；支持岗位/维度/评分项权重配置与模板化管理；提供候选人自检与改进建议；形成组织级岗位模板与校准机制。

## Technical Context

**Language/Version**:  
- 前端：TypeScript（ES2020+）、React 18、Umi 4（NEEDS CLARIFICATION: 具体版本与插件选择）  
- 后端：Python 3.11、FastAPI 0.11x（NEEDS CLARIFICATION: 版本锁定策略）

**Primary Dependencies**:  
- 前端：Umi（路由/构建）、React、状态管理（NEEDS CLARIFICATION: 选择 Redux/RTK 或 Zustand）、UI 组件（NEEDS CLARIFICATION: 选择 Ant Design 或定制组件）  
- 后端：FastAPI、Pydantic、Uvicorn、HTTPX（测试）、OpenAPI 生成

**Storage**:  
- 初期不持久化（浏览器本地缓存与临时后端内存）；后续可选持久化（NEEDS CLARIFICATION: 组织是否需要评分历史入库）

**Testing**:  
- 前端：Jest（单元）、Playwright（端到端，Manifest V3 交互）  
- 后端：pytest（单元/集成）、HTTPX（API 合同测试）

**Target Platform**:  
- Chrome 扩展（Manifest V3） + Web API（FastAPI）

**Project Type**:  
- web（前后端分体）

**Performance Goals**:  
- 首次评分生成 ≤ 2s（P95）；UI 交互 60fps；API 响应 p95 ≤ 200ms

**Constraints**:  
- 扩展脚本与资源体积受限；内容脚本加载与权限声明需最小化；API 并发与冷启动开销控制；A11y 一致性

**Scale/Scope**:  
- 首期面向单团队试点：并发活跃用户 50-200；模板数 10-30

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- 代码质量：统一格式化与静态检查；评审必需；安全基线（输入校验、脱敏、密钥不入仓）  
- 测试标准：单元/集成/端到端齐备；关键路径高覆盖率；CI 门禁强制  
- 体验一致性：组件/样式/文案/A11y 统一；错误与反馈一致  
- 性能要求：明确预算与阈值；关键路径优化与监控；按需加载与缓存  
- 版本治理：语义化版本；破坏性变更需迁移指南与日志记录

评估结果：初始设计符合宪章要求；存在若干技术上下文待澄清，进入 Phase 0 研究解决。

## Project Structure

### Documentation (this feature)

```text
specs/1-job-fit-scoring/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
└── checklists/
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── api/
│   ├── services/
│   └── models/
└── tests/
    ├── contract/
    ├── integration/
    └── unit/

frontend/
├── src/
│   ├── pages/
│   ├── components/
│   ├── services/
│   └── extension/           # manifest.json, content scripts, background service worker
└── tests/
    ├── e2e/
    └── unit/
```

**Structure Decision**: 采用前后端分体结构；前端以 Umi + React 实现扩展与管理界面；后端以 FastAPI 提供评分与模板 API。

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| 浏览器扩展 + 后端服务 | 即时评分与模板共享 | 仅本地扩展难以共享组织模板与进行校准 |

