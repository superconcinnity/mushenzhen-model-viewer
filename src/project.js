import { createScene } from './scene.js'

// Add independent scene factories here. Each receives its own SDK instance.
export function createProject() {
  return {
    id: 'mushenzhen-skp-viewer',
    name: '木神镇模型预览',
    defaultSceneId: 'main',
    scenes: [{ id: 'main', name: '模型预览', createScene }],
  }
}
