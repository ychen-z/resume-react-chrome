# Research: 人岗匹配评分插件（技术与产品澄清）

**Feature**: ../spec.md  
**Date**: 2025-12-30

## Unknowns & Decisions

### Q1 权重来源与模板管理
- Decision: 组织级默认模板（按岗位族/职级）+ 团队级轻量覆盖；个人仅可临时调整，不可写回组织模板  
- Rationale: 保持一致性与可治理，同时允许团队适配差异；避免个人偏差污染组织知识  
- Alternatives considered: 全组织统一模板（过于僵化）；个人可写回（治理困难）

### Q2 简历/岗位解析范围与语言
- Decision: 首期支持中文与英文；解析字段包含技能、项目经历、教育与证书、开源贡献、测评分数；证据来源标注并给出可信度  
- Rationale: 满足主流场景；证据可信度对可解释性重要  
- Alternatives considered: 仅中文或仅英文（覆盖不足）；不解析证书/开源（信息缺失）

### Q3 可解释性展示
- Decision: 展示逐条命中与缺失项，提供原文引用与位置（若可定位），区分必需/加分项并给出原因；弱证据单独标记  
- Rationale: 可审计与可复现；便于评审与改进  
- Alternatives considered: 仅展示分数（不可解释）；不区分必需/加分（决策不清晰）

## Best Practices Tasks
- 数据标准化：技能同义词归一化与别名库维护  
- 权重归一化：自动校验与归一化（总和=100%）  
- 模板版本化：语义化版本与变更日志；校准策略基于历史评分与录用结果  
- A11y：组件语义化、对比度、键盘可达性  
- 安全：输入校验、日志脱敏、密钥不入仓

## Integration Patterns
- 前端与后端通过 REST（OpenAPI）交互；评分请求 POST /score，模板管理 CRUD  
- 扩展与页面通信：基于 MV3 的 service worker + content scripts；最小权限声明

## Consolidated Findings
- 技术栈：前端 Umi + React；后端 FastAPI；测试 Jest/Playwright + pytest/HTTPX  
- 版本治理：语义化版本；破坏性变更需迁移指南  
- 性能预算：API p95 ≤ 200ms；首屏/首交互优化；评分首轮 ≤ 2s（P95）

