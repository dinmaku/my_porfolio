<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({ reducedMotion: { type: Boolean, default: false }, sectionId: { type: String, default: 'identification' } })
const canvas = ref(null)
let renderer
let animationFrame
let cleanup = () => {}
let setSectionMode = () => {}

onMounted(async () => {
  try {
    const THREE = await import('three')
    if (!canvas.value) return
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.z = 7
    renderer = new THREE.WebGLRenderer({ canvas: canvas.value, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(window.innerWidth, window.innerHeight)

    const nodeCount = window.innerWidth < 680 ? 90 : 180
    const points = new Float32Array(nodeCount * 3)
    for (let index = 0; index < nodeCount; index += 1) {
      points[index * 3] = (Math.random() - 0.5) * 13
      points[index * 3 + 1] = (Math.random() - 0.5) * 8
      points[index * 3 + 2] = (Math.random() - 0.5) * 6
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(points, 3))
    const material = new THREE.PointsMaterial({ color: 0xd8e1e7, size: 0.018, transparent: true, opacity: 0.4 })
    const pointCloud = new THREE.Points(geometry, material)
    scene.add(pointCloud)

    const sectionTargets = {
      identification: (index, total) => ({ x: Math.cos(index / total * Math.PI * 2) * 2.9, y: Math.sin(index / total * Math.PI * 2) * 2.0, z: (index % 9) - 4 }),
      personnel: (index, total) => ({ x: ((index % 18) - 9) * .48, y: ((index % 7) - 3) * .55, z: (index % 9) - 4 }),
      operations: (index, total) => ({ x: Math.sin(index * .75) * 3.2, y: Math.cos(index * .75) * 1.7, z: (index % 12) - 6 }),
      capabilities: (index, total) => ({ x: Math.cos(index * 1.2) * 2.8, y: Math.sin(index * 1.2) * 2.2, z: (index % 10) - 5 }),
      'field-record': (index, total) => ({ x: ((index % 12) - 6) * .62, y: ((index % 3) - 1) * .7, z: (index % 8) - 4 }),
      communication: (index, total) => ({ x: Math.sin(index / total * Math.PI) * 1.1, y: Math.cos(index / total * Math.PI) * 1.1, z: (index % 9) - 4 }),
    }
    const targetPositions = new Float32Array(points)
    setSectionMode = (section) => {
      const getTarget = sectionTargets[section] || sectionTargets.identification
      for (let index = 0; index < nodeCount; index += 1) {
        const target = getTarget(index, nodeCount)
        targetPositions[index * 3] = target.x
        targetPositions[index * 3 + 1] = target.y
        targetPositions[index * 3 + 2] = target.z
      }
    }
    setSectionMode(props.sectionId)

    const linePositions = []
    for (let index = 0; index < nodeCount; index += 1) {
      for (let other = index + 1; other < nodeCount; other += 1) {
        const dx = points[index * 3] - points[other * 3]
        const dy = points[index * 3 + 1] - points[other * 3 + 1]
        const dz = points[index * 3 + 2] - points[other * 3 + 2]
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 1.25) {
          linePositions.push(points[index * 3], points[index * 3 + 1], points[index * 3 + 2], points[other * 3], points[other * 3 + 1], points[other * 3 + 2])
        }
      }
    }
    const lineGeometry = new THREE.BufferGeometry()
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x484c50, transparent: true, opacity: 0.2 })
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial)
    scene.add(lines)

    const pointer = { x: 0, y: 0 }
    const onPointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2
    }
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    const animate = (time) => {
      if (!renderer || document.hidden) return
      const drift = props.reducedMotion ? time * 0.00003 : time * 0.00008
      for (let index = 0; index < nodeCount * 3; index += 1) points[index] += (targetPositions[index] - points[index]) * .012
      geometry.attributes.position.needsUpdate = true
      pointCloud.rotation.y = drift
      lines.rotation.y = drift * 0.8
      camera.position.x += ((props.reducedMotion ? 0 : pointer.x * 0.15) - camera.position.x) * 0.025
      camera.position.y += ((props.reducedMotion ? 0 : -pointer.y * 0.1) - camera.position.y) * 0.025
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
      animationFrame = requestAnimationFrame(animate)
    }
    const onVisibilityChange = () => {
      if (document.hidden) cancelAnimationFrame(animationFrame)
      else animate(performance.now())
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibilityChange)
    cleanup = () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      geometry.dispose(); material.dispose(); lineGeometry.dispose(); lineMaterial.dispose(); renderer.dispose()
    }
    animate(performance.now())
  } catch (error) {
    // The HTML interface remains fully usable when WebGL is unavailable.
    if (canvas.value) canvas.value.hidden = true
  }
})

watch(() => props.sectionId, (section) => setSectionMode(section))

onBeforeUnmount(() => cleanup())
</script>

<template>
  <canvas ref="canvas" class="intelligence-scene" aria-hidden="true"></canvas>
</template>

<style scoped>
.intelligence-scene { inset:0; opacity:.55; pointer-events:none; position:fixed; z-index:-1; }
</style>
