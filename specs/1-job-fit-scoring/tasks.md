---

description: "Task list template for feature implementation"
---

# Tasks: 人岗匹配评分插件

**Input**: Design documents from `/specs/1-job-fit-scoring/`  
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: 可选；本清单未包含测试任务，若需要 TDD，请明确提出。

**Organization**: 任务按用户故事分组，确保每个故事可独立实现与验证。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 可并行（不同文件、无依赖）
- **[Story]**: US1/US2/US3（仅故事阶段需要）
- 任务必须包含明确文件路径

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 创建项目结构 per plan 在 frontend/ 与 backend/  
- [ ] T002 初始化 Umi 项目骨架 frontend/ （pages/components/services/extension）
- [ ] T003 创建扩展清单 frontend/src/extension/manifest.json（声明最小权限）
- [ ] T004 [P] 创建扩展后台脚本 frontend/src/extension/background.ts（MV3 service worker）
- [ ] T005 [P] 创建内容脚本 frontend/src/extension/content.ts（页面数据采集入口）
- [ ] T006 配置基础路由与页面 frontend/src/pages/Score/index.tsx
- [ ] T007 [P] 创建 API 客户端骨架 frontend/src/services/api.ts
- [ ] T008 初始化 FastAPI 应用入口 backend/src/api/main.py
- [ ] T009 [P] 复制并引用合同文件 specs/1-job-fit-scoring/contracts/openapi.yaml
- [ ] T010 配置环境与常量 frontend/src/services/config.ts 与 backend/src/config.py

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T011 [P] 编写 CandidateProfile 模型 backend/src/models/candidate.py
- [ ] T012 [P] 编写 JobRequirement 模型 backend/src/models/job.py
- [ ] T013 权重归一化工具 backend/src/services/weights.py
- [ ] T014 输入与字段校验工具 backend/src/services/validation.py
- [ ] T015 评分数据结构 backend/src/models/score.py
- [ ] T016 评分服务骨架 backend/src/services/scoring.py（接口与占位实现）
- [ ] T017 前端状态存储 frontend/src/services/store.ts（维度/项权重与评分结果）
- [ ] T018 基础样式与主题 frontend/src/styles/theme.less
- [ ] T019 国际化基础 frontend/src/services/i18n.ts（zh/en）
- [ ] T020 前后端错误处理与日志脱敏 frontend/src/services/error.ts 与 backend/src/services/logging.py
- [ ] T021 Manifest 权限与注入校验 frontend/src/extension/manifest.json（更新）
- [ ] T022 API 路由骨架 backend/src/api/routes.py（统一注册端点）

## Phase 3: User Story 1 - 快速评分与分项解释 (Priority: P1) 🎯 MVP

**Goal**: 一键生成总体与三维度评分，展示缺失项与证据来源；支持权重调整与实时刷新  
**Independent Test**: 在提供岗位与候选人信息时，独立完成评分与解释，无需其他故事

- [ ] T023 [US1] 实现 /score 端点 backend/src/api/score.py（POST）
- [ ] T024 [P] [US1] 完成评分算法实现 backend/src/services/scoring.py（维度/项加权）
- [ ] T025 [P] [US1] 证据映射与可信度标记 backend/src/services/evidence.py
- [ ] T026 [US1] API 客户端 score 方法 frontend/src/services/api.ts
- [ ] T027 [US1] 评分页面与布局 frontend/src/pages/Score/index.tsx
- [ ] T028 [P] [US1] 权重调整组件 frontend/src/components/WeightControl.tsx
- [ ] T029 [P] [US1] 分项与缺失项组件 frontend/src/components/Breakdown.tsx
- [ ] T030 [US1] 触发评分与结果渲染逻辑 frontend/src/pages/Score/index.tsx
- [ ] T031 [US1] 内容脚本采集候选人与岗位信息 frontend/src/extension/content.ts
- [ ] T032 [P] [US1] 前后台脚本通信 frontend/src/extension/background.ts（message passing）
- [ ] T033 [US1] 手动输入兜底页 frontend/src/pages/Input/index.tsx
- [ ] T034 [US1] UI 权重变化的立即归一化与状态同步 frontend/src/services/store.ts

## Phase 4: User Story 2 - 候选人自检与改进建议 (Priority: P2)

**Goal**: 输出薄弱项与建议，资料更新后评分刷新  
**Independent Test**: 在提供候选人资料与岗位时，独立生成评分与建议

- [ ] T035 [US2] 建议生成服务 backend/src/services/suggestions.py
- [ ] T036 [US2] /suggestions 端点 backend/src/api/suggestions.py（POST）
- [ ] T037 [US2] 自检页面 frontend/src/pages/SelfCheck/index.tsx
- [ ] T038 [P] [US2] 弱项映射与建议列表组件 frontend/src/components/Suggestions.tsx
- [ ] T039 [US2] 资料更新表单与重新评分 frontend/src/pages/SelfCheck/index.tsx
- [ ] T040 [US2] 本地数据存储 frontend/src/services/storage.ts（localStorage）

## Phase 5: User Story 3 - 岗位权重模板与校准 (Priority: P3)

**Goal**: 模板创建/复制/调整与版本校准，应用到评分  
**Independent Test**: 独立创建与应用模板，支持校准与版本记录

- [ ] T041 [US3] 模板 CRUD 端点 backend/src/api/templates.py
- [ ] T042 [P] [US3] 模板模型 backend/src/models/template.py
- [ ] T043 [US3] 在评分服务中应用模板 backend/src/services/scoring.py
- [ ] T044 [US3] 模板管理页面 frontend/src/pages/Templates/index.tsx
- [ ] T045 [P] [US3] 模板编辑组件 frontend/src/components/TemplateEditor.tsx
- [ ] T046 [US3] 校准端点 backend/src/api/calibrate.py（POST 历史数据）
- [ ] T047 [US3] 校准逻辑 backend/src/services/calibration.py（版本生成与变更说明）
- [ ] T048 [US3] 版本治理与变更日志 backend/src/services/versioning.py

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T049 更新 quickstart.md specs/1-job-fit-scoring/quickstart.md（运行与调试建议补充）
- [ ] T050 代码清理与重构 frontend/src/** 与 backend/src/**
- [ ] T051 性能优化（首轮评分/API p95/UI 帧率） frontend/src/** 与 backend/src/**
- [ ] T052 安全加固（输入校验、日志脱敏、密钥不入仓） frontend/src/** 与 backend/src/**
- [ ] T053 扩展打包与发布检查 frontend/src/extension/manifest.json

## Dependencies & Execution Order

### Phase Dependencies

- Setup → Foundational → User Stories（US1 → US2 → US3）→ Polish
- Foundational 完成后，用户故事可并行，但建议先完成 US1（MVP）

### User Story Dependencies

- US1：评分与解释（独立）  
- US2：依赖 US1 的评分能力  
- US3：可与 US2 并行，依赖 Foundational 与部分 US1 评分服务

### Within Each User Story

- 模型 → 服务 → 端点 → 前端集成  
- 每个故事为独立可交付增量

## Parallel Example: User Story 1

```bash
# 并行组件开发（不同文件，无依赖）
Task: 权重调整组件 frontend/src/components/WeightControl.tsx
Task: 分项与缺失项组件 frontend/src/components/Breakdown.tsx
Task: 证据服务 backend/src/services/evidence.py
Task: 评分服务实现 backend/src/services/scoring.py
```

## Implementation Strategy

### MVP First (User Story 1 Only)
1. 完成 Setup 与 Foundational  
2. 实现 US1 全流程（评分接口/前端页面/采集与通信）  
3. 验证 US1 独立可用后再进入 US2 / US3

### Incremental Delivery
1. Foundation → US1（MVP）→ US2（自检建议）→ US3（模板治理）  
2. 每次增量均保持独立测试与交付能力

