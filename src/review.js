// Inspect actual content screenshots and task-specific behavior before passing this review.
// Content changes invalidate old evidence: return to pending and recheck affected states.
// Evidence identifies real screenshots/check results; it is not an aesthetic score from the SDK.
export const review = {
  status: 'passed',
  checks: [
    {
      name: '白色标牌及全部既有标注整组删除',
      status: 'passed',
      evidence: 'sign-removal-report.json：新增删除根节点 87254 的白色标牌，包含面板和两根细支杆，共 11 个层级节点、7 次网格放置、408 个三角形；此前的小活动区吊顶、小房子和 8 个彩色人物删除均保留。',
    },
    {
      name: '标牌正反面与总览检查',
      status: 'passed',
      evidence: 'sign-close-after.png 与 sign-reverse-after.png：标牌面板和支杆均无残留，地面正常；clutter-overview-after.png：外围小房子、彩色人物和标牌均已清空，建筑保持原样。',
    },
    {
      name: '模型资源与材质检查',
      status: 'passed',
      evidence: '独立浏览器实际加载新版 GLB：3991 个实例化网格、45030 次放置、10688308 个三角形；场景与资产材质列表各 221 项，名称均非空，控制台无加载或解码错误。',
    },
  ],
  limitations: ['当前为删除小活动区吊顶、外围小房子、8 个彩色比例人物及白色标牌后的 GLB 与预览；原 SketchUp 文件未改写，原生参数、动态组件和图层编辑未迁移。'],
}
