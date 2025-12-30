# Data Model: 人岗匹配评分插件

**Feature**: ../spec.md  
**Date**: 2025-12-30

## Entities

### CandidateProfile
- id
- name
- languages (zh/en)
- skills [name, level, evidenceRef]
- projects [name, description, skillsUsed[], evidenceRef]
- education [degree, school, year]
- certificates [name, issuer, year, evidenceRef]
- openSource [repo, contributionType, link]
- assessments [name, score, date]

### JobRequirement
- id
- title
- dimensionItems
  - hardSkills [name, required:boolean, weight]
  - softSkills [name, required:boolean, weight]
  - fitCriteria [name, required:boolean, weight]
- notes
- version

### DimensionWeight
- id
- jobFamily
- level
- weights
  - hardSkillsWeight%
  - softSkillsWeight%
  - fitWeight%
  - itemOverrides [{itemId, weight%}]
- templateVersion
- governance: {owner, scope: org|team, createdAt}

### ScoreBreakdown
- id
- totalScore
- dimensionScores
  - hardSkills
  - softSkills
  - fit
- itemScores [{itemId, score, evidenceRef, confidence: strong|weak|unknown, hit:boolean}]
- missingItems [{itemId, required:boolean}]
- generatedAt
- templateVersion
- explanationRefs [{itemId, quote, location}]

## Validation Rules
- 权重总和必须为 100%；单项覆盖不能导致总和失衡（自动归一化）  
- 必需项缺失时，评分降级并在缺失列表中标记  
- 证据可信度为 weak/unknown 时需在解释中单独标识  
- 语言支持为 zh/en；其余语言标记为未知并提示人工复核

## State Transitions
- Template 创建 → 应用 → 校准（基于历史评分与录用结果）→ 版本升级  
- Score 生成 → 权重调整 → Score 刷新（保持解释与时间戳同步）

