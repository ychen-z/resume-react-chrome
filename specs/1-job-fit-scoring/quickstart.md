# Quickstart: 人岗匹配评分插件（Umi + React / FastAPI）

**Feature**: ../spec.md  
**Date**: 2025-12-30

## 前置条件

- Node.js（支持 Umi 4）与 pnpm/npm（版本按团队约定）
- Python 3.11 与虚拟环境管理工具
- Chrome（支持 Manifest V3）

## 前端（Umi + React）

1. 初始化 Umi 项目与扩展结构（pages/components/services/extension）
2. 配置 Manifest V3、content scripts、service worker（仅声明必要权限）
3. 实现评分界面：总体分与三维度分项、权重调整、解释与缺失项展示
4. 使用统一设计系统与 A11y 规范；编写 Jest 单元测试与 Playwright 端到端测试
5. 与后端 API 对接（参见 contracts/openapi.yaml）

## 后端（FastAPI）

1. 建立 FastAPI 应用与数据模型（Pydantic）
2. 实现 /score 与 /templates 端点；合同以 OpenAPI 驱动
3. 编写 pytest + HTTPX 测试（单元/集成/合同）
4. 配置 Uvicorn 启动与基础性能优化（并发、超时、压缩）

## 质量门禁（CI 建议）

- 格式与静态检查（前后端）
- 测试（单元/集成/端到端，关键路径高覆盖）
- 关键性能基准（评分首轮、API p95、UI 帧率）
- 构建校验与扩展打包

## 运行与调试建议

- 前端开发：本地 Umi 开发服务器 + Chrome 扩展开发模式
- 后端开发：本地 Uvicorn；使用环境变量区分开发/测试
- 使用假数据进行评分回放以验证稳定性与可解释性
