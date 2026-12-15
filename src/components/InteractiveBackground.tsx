'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const waveVertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;

  varying float vElevation;
  varying vec2 vUv;

  float waveField(vec3 p, float t) {
    float w1 = sin(p.x * 1.1 + t * 0.55 + uScroll * 2.4) * cos(p.y * 1.0 + t * 0.4) * 0.44;
    float w2 = sin(p.x * 2.1 - p.y * 1.7 + t * 0.8) * 0.16;
    float w3 = cos(length(p.xy - uMouse * 2.6) * 2.0 - t * 1.2) * 0.24;
    return w1 + w2 + w3;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float dist = length(pos.xy - uMouse * 2.6);
    float mousePull = exp(-dist * 0.5) * 0.42;

    float elevation = waveField(pos, uTime) + mousePull;
    pos.z += elevation;

    vElevation = elevation;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const waveFragmentShader = /* glsl */ `
  uniform float uScroll;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vec3 deepCanvas = vec3(0.008, 0.0, 0.012);     // #020003
    vec3 indigoCore = vec3(0.153, 0.176, 0.467);   // #272D77
    vec3 indigoGlow = vec3(0.494, 0.525, 0.961);   // #7E86F5
    vec3 pureWhite  = vec3(0.996, 0.988, 1.0);     // #FEFCFF

    float h = clamp((vElevation + 0.55) * 0.85, 0.0, 1.0);

    vec3 color = mix(deepCanvas, indigoCore, smoothstep(0.08, 0.65, h));
    color = mix(color, indigoGlow, smoothstep(0.62, 0.94, h) * 0.65);
    color = mix(color, pureWhite, smoothstep(0.9, 1.0, h) * 0.14);

    // Fine luminous contour lines
    float gridX = abs(fract(vUv.x * 34.0 - 0.5) - 0.5) / fwidth(vUv.x * 34.0);
    float gridY = abs(fract(vUv.y * 34.0 - 0.5) - 0.5) / fwidth(vUv.y * 34.0);
    float line = 1.0 - min(min(gridX, gridY), 1.0);
    color += indigoGlow * line * (0.08 + h * 0.14);

    // Radial edge fade
    float edgeFade = 1.0 - smoothstep(0.26, 0.52, length(vUv - 0.5));
    // Stronger in hero, subtle below so text & cards stay super readable
    float scrollAttenuation = mix(0.78, 0.34, smoothstep(0.05, 0.32, uScroll));
    float alpha = edgeFade * (0.28 + h * 0.45) * scrollAttenuation;

    gl_FragColor = vec4(color, alpha);
  }
`

export default function InteractiveBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x020003, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    )
    camera.position.set(0, 1.0, 4.8)

    // 1. Displaced volumetric shader wave mesh
    const planeGeo = new THREE.PlaneGeometry(13, 8.5, 110, 75)
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    }
    const planeMat = new THREE.ShaderMaterial({
      vertexShader: waveVertexShader,
      fragmentShader: waveFragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    const waveMesh = new THREE.Mesh(planeGeo, planeMat)
    waveMesh.rotation.x = -Math.PI * 0.35
    waveMesh.position.set(0, -0.45, -0.5)
    scene.add(waveMesh)

    // 2. Deep interactive star / particle field across the whole viewport
    const particleCount = 260
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const cIndigo = new THREE.Color('#7E86F5')
    const cDeep = new THREE.Color('#4E56B8')
    const cWhite = new THREE.Color('#FEFCFF')

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.0

      const r = Math.random()
      const mixed =
        r > 0.72
          ? cWhite
          : r > 0.35
          ? cIndigo
          : cDeep
      colors[i * 3] = mixed.r
      colors[i * 3 + 1] = mixed.g
      colors[i * 3 + 2] = mixed.b
    }

    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const particleMat = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Smooth pointer + full-page scroll tracking (0 -> 1)
    const targetMouse = new THREE.Vector2(0, 0)
    const currentMouse = new THREE.Vector2(0, 0)
    let targetScroll = 0
    let currentScroll = 0

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      )
      targetScroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
    }

    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    onScroll()
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    let rafId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      currentMouse.lerp(targetMouse, 0.045)
      currentScroll += (targetScroll - currentScroll) * 0.055

      uniforms.uTime.value = elapsed
      uniforms.uMouse.value.copy(currentMouse)
      uniforms.uScroll.value = currentScroll

      // Wave mesh slowly shifts angle & perspective as you travel down the page
      waveMesh.rotation.x = -Math.PI * 0.35 + currentScroll * 0.42
      waveMesh.rotation.z = currentMouse.x * 0.09 + currentScroll * 0.35
      waveMesh.position.y = -0.45 + Math.sin(currentScroll * Math.PI) * 0.55

      // Particles drift smoothly with time, pointer, and scroll depth
      particles.rotation.y = elapsed * 0.03 + currentMouse.x * 0.1 + currentScroll * 0.9
      particles.rotation.x = currentMouse.y * 0.06 + currentScroll * 0.35
      particles.position.y = currentScroll * 1.4

      camera.position.x = currentMouse.x * 0.35
      camera.position.y = 1.0 + currentMouse.y * 0.22 - currentScroll * 0.3
      camera.position.z = 4.8 + Math.sin(currentScroll * Math.PI) * 0.7
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      planeGeo.dispose()
      planeMat.dispose()
      particleGeo.dispose()
      particleMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      />
      {/* Subtle dark center scrim so body copy stays crisp over the 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_70%_65%_at_50%_45%,rgba(2,0,3,0.68)_0%,rgba(2,0,3,0.38)_65%,rgba(2,0,3,0.55)_100%)]"
      />
    </>
  )
}
