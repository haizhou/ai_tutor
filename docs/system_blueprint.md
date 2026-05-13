# AI 支架式协作探究学习系统雏形设计说明

## 1. 系统定位

本系统不是 AI Tutor、AI Chatbot、AI 写作工具或自动评分系统，而是一个面向课堂协作探究的学习过程平台。

系统的核心目标是：

> 让学生先形成自己的理解，再通过表达、同伴理解、反馈、修正和小组协作共同建构知识，同时让学习过程中的 reasoning、revision、evidence use 和 collaboration 被教师看见。

在雏形阶段，系统先不接入真实 AI。所有 AI 位置先使用固定提示、规则模板和 Mock Assist Service 占位。后续接入 LLM 时，只替换辅助服务层，不改变主业务流程。

## 2. 角色与权限

### 2.1 学生

学生围绕教师发布的探究任务完成完整学习流程：

- 阅读任务材料
- 完成个人预探究
- 创建个人表达作品
- 检查作品是否容易被同伴理解
- 理解同伴作品
- 给同伴反馈
- 根据反馈修正个人作品
- 进入小组协作空间
- 参与共同产出
- 完成最终反思

### 2.2 教师

教师负责设计探究环境和观察学习过程：

- 创建课程与班级
- 创建小组
- 发布探究任务
- 上传材料
- 设置引导问题和阶段要求
- 查看学生与小组进度
- 查看 Evidence Episodes
- 给出形成性反馈

### 2.3 管理员

雏形阶段管理员可以暂时弱化，只保留基础用户管理能力：

- 创建教师账号
- 创建学生账号
- 管理课程归属

## 3. 核心学习流程

系统主流程采用 10 个阶段。每个阶段都产生可记录的数据对象。

### 3.1 教师创建探究任务

教师创建一个 inquiry-based task，而不是普通作业。

教师可以设置：

- 任务标题
- 任务背景
- 核心探究问题
- 指导问题
- 阅读材料
- 数据、案例、视频或链接
- 小组设置
- 阶段截止时间
- 最终产出要求

系统自动生成：

- 学生个人空间
- 小组协作空间
- 共享材料库
- 证据库
- 教师看板

### 3.2 个人预探究

学生先独立阅读材料并形成初始 thinking state。

页面字段：

- 我的初始观点是什么？
- 我为什么这样想？
- 我目前最不确定的地方是什么？
- 我依赖了哪些材料或证据？
- 我默认了哪些假设？
- 这个问题涉及哪些 stakeholder？
- 如果别人反驳我，可能会从哪里反驳？

雏形阶段的 AI 辅助：

- 使用固定引导问题
- 提供思考检查清单
- 不生成答案

核心产出：

- Initial Position
- Uncertainty
- Assumption
- Evidence Reference

### 3.3 个人表达作品

学生把个人思考表达成可以被同伴理解的 artifact。

雏形阶段支持的 artifact 类型：

- 文本 / Markdown
- 图片上传
- PDF / PPT 上传
- 外部链接
- 简单结构化说明

后续可扩展：

- 白板
- 流程图
- 概念图
- 视频讲解
- 代码仓库
- 数据图表

页面字段：

- 作品标题
- 核心观点
- 作品内容
- 相关材料
- 希望同伴重点理解的地方
- 我仍然不确定的地方

### 3.4 表达可理解性检查

这是个人表达阶段的关键优化点。系统帮助学生检查：当前作品能不能让别人理解自己的想法。

雏形阶段使用 checklist：

- 我的核心观点是否清楚？
- 我的背景信息是否足够？
- 我是否说明了证据和观点之间的关系？
- 我是否标出了不确定点？
- 我是否说明了同伴需要先看哪些材料？
- 哪些地方可能会被误解？
- 是否需要补充图、例子、定义、数据或引用？

后续 AI 可升级为：

- 自动识别表达断裂
- 提醒材料不足
- 建议补充说明
- 生成同伴理解路径

核心产出：

- Comprehensibility Check
- Artifact Material Links
- Student Confirmation

### 3.5 同伴理解辅助

同伴在反馈前，先理解作者的作品与材料。

系统展示：

- 作者的核心观点
- 作者选择的辅助材料
- 作者的不确定点
- 作者希望同伴重点关注的问题
- 作品版本历史摘要

雏形阶段的 AI 辅助：

- 固定提示同伴先理解、再反馈
- 提供阅读顺序建议模板

后续 AI 可升级为：

- 基于作者完整思考路径生成理解提示
- 指出同伴应该重点看的材料
- 解释关键概念
- 提醒不要过早评价

### 3.6 同伴理解检测

同伴需要用自己的话说明是否理解了作者。

页面字段：

- 我理解到 TA 的核心观点是：
- TA 最不确定的地方是：
- TA 使用的关键证据是：
- 我还没有完全理解的是：
- 我认为最值得继续讨论的是：

这不是考试，也不直接评分。目标是把 perspective-taking 变成学习活动。

核心产出：

- Peer Understanding Record
- Clarification Question

### 3.7 同伴反馈

同伴反馈不能只是普通评论区，而应是结构化反馈。

反馈类型：

- 理解确认：我理解你在说什么
- 价值发现：我从你这里学到了什么
- 澄清请求：哪里我没看懂
- 证据挑战：哪里需要更多材料
- 观点连接：你的想法和我的想法有什么关系
- 修正建议：你可以怎么改得更清楚

雏形阶段的 AI 辅助：

- 固定反馈句式模板
- 反馈质量 checklist

后续 AI 可升级为：

- 识别低质量反馈
- 追问更具体的依据
- 帮助学生区分观点、证据、逻辑和表达问题

核心产出：

- Peer Feedback
- Feedback Type
- Feedback Target

### 3.8 个人修正

学生根据同伴理解结果和反馈修改个人作品。

关键设计原则：

> 不只记录改了什么，还要记录为什么改。

页面字段：

- 我修改了哪些内容？
- 我为什么修改？
- 这次修改来自哪个反馈、材料或讨论？
- 我的观点是否发生变化？
- 哪些问题仍然没有解决？

修正原因类型：

- 同伴没有理解，所以我补充说明
- 同伴提出证据不足，所以我补充材料
- 我被同伴观点影响，所以调整立场
- 我发现自己逻辑跳步，所以增加解释
- 我重新阅读材料后改变判断

核心产出：

- Artifact Version
- Revision
- Revision Rationale
- Feedback to Revision Link

### 3.9 小组协作探究

小组协作不是从零开始聊天，而是把每个人已经形成、表达、被理解、被反馈和修正过的个人思考带入共享空间。

小组空间由 6 个区域组成：

- 成员观点面板
- 共享证据库
- 共同白板 / 结构图
- 小组讨论区
- 分歧板
- 共同产出区

雏形阶段可以先实现：

- 成员观点面板
- Markdown 共同文档
- 讨论消息
- 证据卡片
- 分歧卡片
- 决策记录
- 最终产出上传

小组协作子流程：

1. 小组观点对齐
2. 确定共同探究问题
3. 比较与整合个人贡献
4. 处理分歧
5. 建构共同产出
6. 回顾协作过程

### 3.10 最终反思

学生完成个人和小组层面的反思。

页面字段：

- 我的观点发生了什么变化？
- 哪位同学的想法影响了我？
- 哪条证据最影响我的判断？
- 我的作品经历了哪些重要修改？
- 我是否过度依赖 AI 或未验证信息？
- 我们小组还有哪些 unresolved questions？
- 下一步我会如何继续探究？

核心产出：

- Reflection Record
- Learning Plan

## 4. 小组协作空间详细设计

### 4.1 成员观点面板

展示每位成员当前状态：

- 当前核心观点
- 关键证据
- 最大不确定点
- 最近一次修正理由
- 已收到的主要反馈
- 当前 artifact 版本

目的：

- 帮助小组快速看见不同思路
- 防止讨论只围绕声音最大的人
- 为共同建构提供个人贡献入口

### 4.2 共享证据库

每条证据都应记录：

- 证据标题
- 证据来源
- 添加人
- 支持或挑战哪个观点
- 是否已验证
- 被哪些作品引用
- 相关讨论

证据状态：

- 待验证
- 已验证
- 有争议
- 已用于最终产出

### 4.3 小组讨论区

讨论消息建议带有 discussion move 类型：

- 提出观点
- 引用证据
- 请求澄清
- 提出反驳
- 连接观点
- 标记分歧
- 做出决定
- 记录未解决问题

这样后续可以从讨论中提取过程证据。

### 4.4 分歧板

分歧不是问题，而是协作探究的核心学习资源。

每个分歧卡片包含：

- 分歧主题
- 相关成员
- 各方观点
- 支持证据
- 反证或质疑
- 当前状态
- 是否影响最终产出

分歧状态：

- 未讨论
- 讨论中
- 暂时解决
- 保留分歧
- 已转化为共同方案

### 4.5 共同产出区

雏形阶段先使用 Markdown 文档编辑器。

共同产出结构可包含：

- 问题定义
- 小组最终立场
- 主要理由
- 支持证据
- 不同观点如何被整合
- 风险与限制
- 未解决问题
- AI 使用与验证说明

后续可扩展为：

- PPT
- 白板
- 流程图
- 代码仓库
- 原型设计

### 4.6 贡献链接

共同产出的关键不是最终文本，而是它如何从个人思考发展而来。

系统需要记录 ContributionLink：

- 共同产出的某一部分来自哪个学生
- 来源于哪个个人 artifact
- 来源于哪条同伴反馈
- 来源于哪次讨论
- 来源于哪条证据
- 是否经过小组修改

这是教师理解协作过程的重要依据。

## 5. 教师 Dashboard 设计

教师看板不展示杂乱原始聊天，而展示过程洞察。

### 5.1 班级概览

展示：

- 任务完成进度
- 各小组阶段状态
- 学生参与情况
- 作品提交情况
- 反馈完成情况
- 修正完成情况

### 5.2 小组动态

展示每个小组：

- 当前共同问题
- 主要观点分布
- 关键证据使用
- 分歧数量与状态
- 共同产出进度
- 需要教师关注的地方

### 5.3 Evidence Episodes

Evidence Episode 是系统自动提取的有意义学习事件。

雏形阶段先用规则生成：

- 学生基于同伴反馈修改作品
- 学生观点发生变化
- 小组创建分歧卡
- 小组解决或保留分歧
- 小组引用新证据
- 小组把个人作品整合进共同产出
- 小组标记未验证信息

每个 Episode 包含：

- 类型
- 发生时间
- 相关学生或小组
- 触发来源
- 简短说明
- 相关 artifact / feedback / revision / discussion 链接

### 5.4 教师干预

教师可以：

- 给个人作品留言
- 给小组留言
- 标记一个 Evidence Episode
- 要求补充证据
- 推荐材料
- 提醒某个小组关注被忽略的问题

## 6. 后端模块设计

### 6.1 Auth Module

负责：

- 登录
- 注册或导入账号
- 角色权限
- 当前用户信息

角色：

- STUDENT
- TEACHER
- ADMIN

### 6.2 Course Module

负责：

- 课程创建
- 班级管理
- 成员管理
- 小组管理

主要对象：

- Course
- Class
- Enrollment
- Group
- GroupMember

### 6.3 Task Module

负责：

- 探究任务创建
- 任务阶段配置
- 材料管理
- 截止时间

主要对象：

- InquiryTask
- TaskPhase
- TaskMaterial
- GuidingQuestion

### 6.4 Personal Inquiry Module

负责：

- 个人预探究提交
- 初始观点记录
- 不确定点
- 假设
- 证据引用

主要对象：

- PersonalInquiry
- InitialPosition
- PersonalUncertainty
- PersonalAssumption
- EvidenceReference

### 6.5 Artifact Module

负责：

- 个人作品创建
- 作品版本管理
- 附件管理
- 可理解性检查

主要对象：

- PersonalArtifact
- ArtifactVersion
- ArtifactAttachment
- ComprehensibilityCheck

### 6.6 Peer Module

负责：

- 同伴理解
- 同伴反馈
- 澄清问题

主要对象：

- PeerUnderstanding
- PeerFeedback
- ClarificationQuestion

### 6.7 Revision Module

负责：

- 个人作品修正
- 修正理由
- 反馈与修正关联

主要对象：

- Revision
- RevisionReason
- FeedbackRevisionLink

### 6.8 Group Workspace Module

负责：

- 小组空间
- 讨论消息
- 共享证据
- 分歧卡
- 决策记录
- 共同产出
- 贡献链接

主要对象：

- GroupWorkspace
- GroupDiscussionMessage
- SharedEvidence
- Disagreement
- GroupDecision
- SharedArtifact
- SharedArtifactVersion
- ContributionLink

### 6.9 Evidence Module

负责：

- Evidence Episode 规则生成
- 教师看板数据聚合
- 学习事件查询

主要对象：

- EvidenceEpisode
- EpisodeSource
- DashboardInsight

### 6.10 Assist Module

负责：

- 所有 AI 辅助能力的接口抽象
- 雏形阶段返回固定模板
- 后续替换为真实 LLM 调用

接口示例：

```ts
interface AssistService {
  generateInquiryPrompts(taskId: string): Promise<AssistPrompt[]>;
  checkComprehensibility(artifactVersionId: string): Promise<AssistSuggestion[]>;
  supportPeerUnderstanding(artifactId: string, viewerId: string): Promise<AssistSuggestion[]>;
  guideFeedback(targetArtifactId: string, reviewerId: string): Promise<AssistPrompt[]>;
  suggestRevisionQuestions(revisionContextId: string): Promise<AssistPrompt[]>;
  summarizeGroupState(groupWorkspaceId: string): Promise<GroupStateSummary>;
  detectEvidenceEpisodes(scopeId: string): Promise<EvidenceEpisodeDraft[]>;
}
```

雏形实现：

```ts
class MockAssistService implements AssistService {
  // 返回固定问题、固定 checklist、规则摘要
}
```

后续实现：

```ts
class LlmAssistService implements AssistService {
  // 调用模型，结合任务、artifact、feedback、revision 和 discussion context
}
```

## 7. 数据模型草案

### 7.1 User

- id
- name
- email
- passwordHash
- role
- createdAt
- updatedAt

### 7.2 Course

- id
- title
- description
- teacherId
- createdAt
- updatedAt

### 7.3 Class

- id
- courseId
- name
- term

### 7.4 Group

- id
- classId
- name

### 7.5 InquiryTask

- id
- courseId
- classId
- title
- description
- inquiryQuestion
- finalOutputRequirement
- status
- createdById
- createdAt
- updatedAt

### 7.6 TaskMaterial

- id
- taskId
- title
- type
- url
- content
- uploadedById

### 7.7 PersonalInquiry

- id
- taskId
- studentId
- initialPosition
- reasoning
- uncertainties
- assumptions
- stakeholders
- submittedAt

### 7.8 PersonalArtifact

- id
- taskId
- studentId
- title
- currentVersionId
- status
- createdAt

### 7.9 ArtifactVersion

- id
- artifactId
- versionNumber
- contentType
- content
- attachmentUrl
- changeSummary
- createdAt

### 7.10 ComprehensibilityCheck

- id
- artifactVersionId
- studentId
- coreIdeaClear
- backgroundEnough
- evidenceLinked
- uncertaintyVisible
- materialsLinked
- possibleMisunderstanding
- additionalMaterialNeeded
- confirmedAt

### 7.11 PeerUnderstanding

- id
- taskId
- artifactId
- authorId
- reviewerId
- understoodCoreIdea
- understoodUncertainty
- understoodEvidence
- unclearParts
- discussionPotential
- createdAt

### 7.12 PeerFeedback

- id
- taskId
- artifactId
- authorId
- reviewerId
- type
- content
- createdAt

### 7.13 Revision

- id
- artifactId
- fromVersionId
- toVersionId
- studentId
- reasonType
- rationale
- viewpointChanged
- createdAt

### 7.14 GroupWorkspace

- id
- taskId
- groupId
- sharedQuestion
- status
- createdAt

### 7.15 GroupDiscussionMessage

- id
- workspaceId
- authorId
- moveType
- content
- relatedEvidenceId
- relatedDisagreementId
- createdAt

### 7.16 SharedEvidence

- id
- workspaceId
- title
- sourceUrl
- description
- addedById
- verificationStatus
- relatedClaim
- createdAt

### 7.17 Disagreement

- id
- workspaceId
- title
- description
- status
- createdById
- createdAt
- resolvedAt

### 7.18 GroupDecision

- id
- workspaceId
- title
- rationale
- createdById
- createdAt

### 7.19 SharedArtifact

- id
- workspaceId
- title
- currentVersionId
- status
- createdAt

### 7.20 ContributionLink

- id
- workspaceId
- sharedArtifactVersionId
- contributorId
- sourceType
- sourceId
- description
- createdAt

### 7.21 EvidenceEpisode

- id
- taskId
- groupId
- studentId
- type
- title
- description
- sourceType
- sourceId
- createdAt

## 8. 前端信息架构

### 8.1 学生端路由

```txt
/student/tasks
/student/tasks/:taskId
/student/tasks/:taskId/materials
/student/tasks/:taskId/inquiry
/student/tasks/:taskId/artifact
/student/tasks/:taskId/comprehensibility
/student/tasks/:taskId/peer-understanding
/student/tasks/:taskId/feedback
/student/tasks/:taskId/revision
/student/tasks/:taskId/group
/student/tasks/:taskId/reflection
```

### 8.2 教师端路由

```txt
/teacher/courses
/teacher/courses/:courseId
/teacher/tasks
/teacher/tasks/new
/teacher/tasks/:taskId/dashboard
/teacher/tasks/:taskId/groups
/teacher/tasks/:taskId/groups/:groupId
/teacher/tasks/:taskId/episodes
```

### 8.3 学生端通用布局

学生端使用流程型布局。

```txt
顶部：任务标题 / 当前阶段 / 状态 / 截止时间
左侧：阶段导航
中间：当前阶段主工作区
右侧：材料、提示、检查清单、版本历史
```

阶段导航：

- 任务说明
- 材料阅读
- 个人预探究
- 个人表达
- 可理解性检查
- 同伴理解
- 同伴反馈
- 个人修正
- 小组协作
- 最终反思

### 8.4 教师端通用布局

教师端使用 Dashboard 型布局。

```txt
顶部：课程 / 任务切换
左侧：教师导航
中间：概览图表与列表
右侧：需要关注的问题 / 教师操作
```

教师导航：

- 班级概览
- 任务管理
- 小组进度
- 学生进度
- Evidence Episodes
- 教师反馈

## 9. MVP 页面设计

### 9.1 学生任务首页

显示：

- 任务标题
- 探究问题
- 当前阶段
- 我的完成状态
- 小组成员
- 下一步行动

主要按钮：

- 查看材料
- 继续当前阶段
- 进入小组空间

### 9.2 材料阅读页

显示：

- 教师上传材料列表
- 材料详情
- 学生笔记
- 引用到个人预探究按钮

### 9.3 个人预探究页

显示：

- 固定引导问题
- 结构化输入表单
- 引用材料选择
- 保存草稿
- 提交

### 9.4 个人表达页

显示：

- 作品标题
- Markdown 编辑器
- 附件上传
- 关联材料
- 版本历史

### 9.5 可理解性检查页

显示：

- 作品预览
- checklist
- 需要补充的材料
- 可能误解点
- 确认发布按钮

### 9.6 同伴理解页

显示：

- 小组成员作品列表
- 作者核心观点
- 作者推荐材料
- 理解检测表单
- 澄清问题

### 9.7 同伴反馈页

显示：

- 目标作品预览
- 已完成理解检测摘要
- 结构化反馈表单
- 反馈模板

### 9.8 个人修正页

显示：

- 收到的同伴反馈
- 当前作品版本
- 新版本编辑器
- 修正理由表单
- 是否观点改变

### 9.9 小组协作页

MVP 布局：

```txt
+------------------------------------------------+
| 小组任务标题 / 当前共同问题 / 提交状态          |
+----------------+----------------+--------------+
| 成员观点面板    | 共同产出编辑器  | 证据与分歧   |
|                |                |              |
+----------------+----------------+--------------+
| 小组讨论区                                      |
+------------------------------------------------+
```

区域说明：

- 成员观点面板：展示每位成员当前观点、证据、不确定点
- 共同产出编辑器：Markdown 文档
- 证据与分歧：证据卡片、分歧卡片、决策记录
- 讨论区：带 move type 的消息

### 9.10 教师 Dashboard

显示：

- 总体完成率
- 各阶段进度
- 小组状态
- 近期 Evidence Episodes
- 需要关注的小组
- 需要关注的学生

## 10. API 草案

### 10.1 Auth

```txt
POST /auth/login
POST /auth/logout
GET  /auth/me
```

### 10.2 Courses

```txt
GET    /courses
POST   /courses
GET    /courses/:courseId
POST   /courses/:courseId/classes
POST   /classes/:classId/groups
POST   /groups/:groupId/members
```

### 10.3 Tasks

```txt
GET    /tasks
POST   /tasks
GET    /tasks/:taskId
PATCH  /tasks/:taskId
POST   /tasks/:taskId/materials
GET    /tasks/:taskId/materials
```

### 10.4 Personal Inquiry

```txt
GET   /tasks/:taskId/my-inquiry
POST  /tasks/:taskId/my-inquiry
PATCH /tasks/:taskId/my-inquiry
```

### 10.5 Artifacts

```txt
GET   /tasks/:taskId/my-artifact
POST  /tasks/:taskId/artifacts
GET   /artifacts/:artifactId
POST  /artifacts/:artifactId/versions
GET   /artifacts/:artifactId/versions
POST  /artifact-versions/:versionId/comprehensibility-check
```

### 10.6 Peer Understanding and Feedback

```txt
GET  /tasks/:taskId/peer-artifacts
POST /artifacts/:artifactId/understandings
POST /artifacts/:artifactId/feedback
GET  /tasks/:taskId/my-feedback
```

### 10.7 Revisions

```txt
POST /artifacts/:artifactId/revisions
GET  /artifacts/:artifactId/revisions
```

### 10.8 Group Workspace

```txt
GET   /tasks/:taskId/my-group-workspace
GET   /workspaces/:workspaceId
PATCH /workspaces/:workspaceId
POST  /workspaces/:workspaceId/messages
POST  /workspaces/:workspaceId/evidence
POST  /workspaces/:workspaceId/disagreements
PATCH /disagreements/:disagreementId
POST  /workspaces/:workspaceId/decisions
POST  /workspaces/:workspaceId/shared-artifact/versions
POST  /workspaces/:workspaceId/contribution-links
```

### 10.9 Teacher Dashboard

```txt
GET /teacher/tasks/:taskId/dashboard
GET /teacher/tasks/:taskId/groups
GET /teacher/tasks/:taskId/groups/:groupId
GET /teacher/tasks/:taskId/episodes
POST /teacher/episodes/:episodeId/notes
```

### 10.10 Assist

```txt
GET  /assist/tasks/:taskId/inquiry-prompts
GET  /assist/artifact-versions/:versionId/comprehensibility
GET  /assist/artifacts/:artifactId/peer-understanding
GET  /assist/artifacts/:artifactId/feedback-prompts
GET  /assist/workspaces/:workspaceId/group-summary
POST /assist/tasks/:taskId/detect-episodes
```

## 11. 推荐技术栈

### 11.1 雏形优先方案

为了快速实现后端和简易前端，推荐：

- 前端：Next.js + React + TypeScript
- 样式：Tailwind CSS
- 后端：Next.js API Routes 或 NestJS
- 数据库：PostgreSQL
- ORM：Prisma
- 文件存储：本地 uploads，后续切换 S3 / MinIO
- 认证：NextAuth 或自定义 JWT

如果想更快做出可跑通雏形，可以采用单仓 Next.js 全栈：

```txt
app/                 前端页面
app/api/             后端 API
prisma/              数据模型
lib/                 服务层
components/          UI 组件
```

后续再拆分为：

```txt
apps/web
apps/api
packages/db
packages/shared
```

### 11.2 推荐第一版项目结构

```txt
src/
  app/
    student/
    teacher/
    api/
  components/
    layout/
    task/
    inquiry/
    artifact/
    peer/
    group/
    teacher/
  lib/
    auth/
    db/
    services/
      assist/
      evidence/
      dashboard/
  types/
prisma/
  schema.prisma
uploads/
```

## 12. 开发顺序

建议用 vertical slice 方式，从完整流程跑通开始。

### Phase 1：基础骨架

- 初始化项目
- 用户角色
- 课程 / 班级 / 小组
- 教师创建任务
- 学生查看任务

### Phase 2：个人探究闭环

- 材料阅读
- 个人预探究
- 个人 artifact
- 可理解性 checklist
- artifact 版本管理

### Phase 3：同伴理解与反馈

- 查看同伴作品
- 同伴理解检测
- 结构化反馈
- 学生查看收到的反馈

### Phase 4：修正闭环

- 创建新 artifact 版本
- 填写修正理由
- 关联同伴反馈
- 生成基础 Evidence Episodes

### Phase 5：小组协作空间

- 成员观点面板
- 小组 Markdown 共同文档
- 小组讨论
- 证据卡片
- 分歧卡片
- 决策记录

### Phase 6：教师 Dashboard

- 班级进度
- 小组进度
- Evidence Episodes
- 教师反馈

### Phase 7：AI 接入准备

- 完成 Mock Assist Service
- 所有前端提示通过 Assist API 获取
- 后续替换 LLM provider

## 13. 雏形验收标准

第一版雏形完成时，应能跑通以下故事：

1. 教师创建课程、班级、小组和探究任务。
2. 教师上传材料并设置指导问题。
3. 学生进入任务，完成个人预探究。
4. 学生创建个人作品，并通过可理解性检查后发布。
5. 小组成员查看彼此作品，完成理解检测。
6. 小组成员提交结构化反馈。
7. 学生根据反馈修正个人作品，并说明修正理由。
8. 小组进入协作空间，添加证据、讨论、分歧和共同产出。
9. 系统根据规则生成基础 Evidence Episodes。
10. 教师在 Dashboard 中看到各组进度和关键学习事件。

## 14. 当前最重要的设计原则

1. 不把系统做成聊天工具。
2. 不把 AI 做成答案生成器。
3. 不只保存最终作品，要保存过程轨迹。
4. 每个阶段都要有明确 artifact。
5. 每次修正都要有 rationale。
6. 小组共同产出要能追踪个人贡献来源。
7. 教师看到的是学习证据，不是原始数据堆。
8. AI 先作为接口存在，雏形阶段用 Mock 实现。

