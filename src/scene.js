import * as THREE from 'three'

export async function createScene({ asset }) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0xe9edf2)

  const model = await asset.loadModel('/models/mushenzhen-all-annotations-removed.glb')
  const root = model.object
  root.name = '木神镇模型'
  // OpenSKP 的实例化导出使用毫米坐标，转换为 glTF 标准的米。
  root.scale.multiplyScalar(0.001)
  scene.add(root)

  const bounds = new THREE.Box3().setFromObject(root)
  if (bounds.isEmpty()) throw new Error('模型已加载，但没有可显示的几何体')
  const center = bounds.getCenter(new THREE.Vector3())
  const size = bounds.getSize(new THREE.Vector3())
  const radius = Math.max(size.length() * 0.5, 1)

  const camera = new THREE.PerspectiveCamera(55, 1, Math.max(radius / 10000, 0.001), radius * 100)
  camera.name = '场地总览相机'
  camera.position.copy(center).add(new THREE.Vector3(-1.15, 0.75, -1.35).normalize().multiplyScalar(radius * 2.25))
  camera.lookAt(center)
  const interiorCamera = new THREE.PerspectiveCamera(58, 1, 0.03, radius * 100)
  interiorCamera.name = '内部巡检相机'
  interiorCamera.position.set(24, 1.8, -8)
  interiorCamera.lookAt(24, 2.5, -24)
  scene.add(camera, interiorCamera)

  const ambient = new THREE.HemisphereLight(0xf4f8ff, 0x7b746b, 2.2)
  ambient.name = '环境光 · 柔和'
  const key = new THREE.DirectionalLight(0xfff4e6, 2.8)
  key.name = '主光 · 斜上方'
  key.position.copy(center).add(new THREE.Vector3(1, 1.6, 0.8).multiplyScalar(radius * 2))
  key.target.position.copy(center)
  const fill = new THREE.DirectionalLight(0xdde9ff, 1.1)
  fill.name = '补光 · 冷色'
  fill.position.copy(center).add(new THREE.Vector3(-1.2, 0.5, -1).multiplyScalar(radius * 2))
  fill.target.position.copy(center)
  scene.add(ambient, key, key.target, fill, fill.target)

  const materialNames = new Map()
  root.traverse((object) => {
    if (!object.isMesh) return
    object.frustumCulled = true
    for (const material of [object.material].flat()) {
      if (!material) continue
      const current = material.name?.trim()
      if (current && !/^Material[._ ]?\d*$/i.test(current) && current !== '未命名材质' && current !== 'Unnamed Material') continue
      const part = object.name?.trim() || '构件'
      const index = (materialNames.get(part) || 0) + 1
      materialNames.set(part, index)
      material.name = `${part} · 材质 ${index}`
    }
  })

  asset.register('mushenzhen_model', root, { name: '木神镇模型' })
  asset.register('camera_main', camera, { name: '场地总览相机' })
  asset.register('camera_interior', interiorCamera, { name: '内部巡检相机' })

  const shots = [
    { id: 'site_overview', name: '场地总览', camera: 'camera_main', position: camera.position.toArray(), lookAt: center.toArray() },
    { id: 'interior_entry', name: '内部巡检 · 入口', camera: 'camera_interior', position: [24, 1.8, -4.5], lookAt: [24, 2.5, -18] },
    { id: 'interior_center', name: '内部巡检 · 中央区域', camera: 'camera_interior', position: [24, 1.8, -8], lookAt: [24, 2.5, -25] },
    { id: 'interior_side', name: '内部巡检 · 副厅与搭建', camera: 'camera_interior', position: [12, 1.8, -25], lookAt: [30, 2.3, -22] },
    { id: 'interior_ceiling', name: '内部巡检 · 顶部结构与管线', camera: 'camera_interior', position: [24, 2.2, -20], lookAt: [30, 7.2, -20] },
    { id: 'interior_return', name: '内部巡检 · 回望入口', camera: 'camera_interior', position: [40, 1.8, -28], lookAt: [18, 2.5, -8] },
  ]
  for (const shot of shots) {
    asset.registerShot(shot.id, {
      name: shot.name,
      camera: shot.camera,
      duration: 4,
      keyframes: [
        { time: 0, position: shot.position, lookAt: shot.lookAt },
        { time: 4, position: shot.position, lookAt: shot.lookAt },
      ],
    })
  }
  asset.registerTrack('camera_tour', {
    name: '场地与内部巡检',
    clips: shots.map((shot) => ({ shotId: shot.id })),
  })

  return {
    scene,
    camera: interiorCamera,
    dispose() {
      scene.traverse((object) => {
        object.geometry?.dispose()
        for (const material of [object.material].flat()) material?.dispose()
      })
    },
  }
}
