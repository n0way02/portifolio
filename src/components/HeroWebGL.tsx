'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const waveVertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;

  varying float vElevation;
  varying vec2 vUv;

  // Compact simplex-style 3D wave field
  float waveField(vec3 p, float t) {
    float w1 = sin(p.x * 1.15 + t * 0.65) * cos(p.y * 1.05 + t * 0.45) * 0.42;
    float w2 = sin(p.x * 2.3 - p.y * 1.8 + t * 0.9) * 0.16;
    float w3 = cos(length(p.xy - uMouse * 2.2) * 2.1 - t * 1.25) * 0.22;
    return w1 + w2 + w3;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float dist = length(pos.xy - uMouse * 2.4);
    float mousePull = exp(-dist * 0.55) * 0.38;

    float elevation = waveField(pos, uTime) + mousePull;
    pos.z += elevation;
    pos.y -= uScroll * 0.65;

    vElevation = elevation;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const waveFragmentShader = /* glsl */ `
  uniform float uTime;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vec3 deepCanvas = vec3(0.008, 0.0, 0.012);     // #020003
    vec3 indigoCore = vec3(0.153, 0.176, 0.467);   // #272D77
    vec3 indigoGlow = vec3(0.494, 0.525, 0.961);   // #7E86F5
    vec3 pureWhite  = vec3(0.996, 0.988, 1.0);     // #FEFCFF

    float h = clamp((vElevation + 0.55) * 0.85, 0.0, 1.0);

    vec3 color = mix(deepCanvas, indigoCore, smoothstep(0.05, 0.62, h));
    color = mix(color, indigoGlow, smoothstep(0.58, 0.92, h) * 0.85);
    color = mix(color, pureWhite, smoothstep(0.88, 1.0, h) * 0.35);

    // Fine wireframe-like luminous contour lines
    float gridX = abs(fract(vUv.x * 32.0 - 0.5) - 0.5) / fwidth(vUv.x * 32.0);
    float gridY = abs(fract(vUv.y * 32.0 - 0.5) - 0.5) / fwidth(vUv.y * 32.0);
    float line = 1.0 - min(min(gridX, gridY), 1.0);
    color += indigoGlow * line * (0.12 + h * 0.22);

    // Radial edge fade so mesh melts cleanly into #020003
    float edgeFade = 1.0 - smoothstep(0.28, 0.52, length(vUv - 0.5));
    float alpha = edgeFade * (0.35 + h * 0.55);

    gl_FragColor = vec4(color, alpha);
  }
`

export default function HeroWebGL() {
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
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setClearColor(0x020003, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    )
    camera.position.set(0, 1.1, 4.6)
    camera.lookAt(0, 0, 0)

    // 1. Displaced volumetric shader wave mesh
    const planeGeo = new THREE.PlaneGeometry(11, 7, 110, 70)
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
    waveMesh.rotation.x = -Math.PI * 0.34
    waveMesh.position.set(0.4, -0.35, -0.4)
    scene.add(waveMesh)

    // 2. Subtle floating depth particles in #7E86F5 and #FEFCFF
    const particleCount = 160
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const cIndigo = new THREE.Color('#7E86F5')
    const cWhite = new THREE.Color('#FEFCFF')

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 0.5

      const mixed = cIndigo.clone().lerp(cWhite, Math.random() * 0.45)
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
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Smooth pointer + scroll tracking
    const targetMouse = new THREE.Vector2(0, 0)
    const currentMouse = new THREE.Vector2(0, 0)
    let targetScroll = 0
    let currentScroll = 0

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    const onScroll = () => {
      targetScroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5)
    }

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    let rafId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      currentMouse.lerp(targetMouse, 0.05)
      currentScroll += (targetScroll - currentScroll) * 0.06

      uniforms.uTime.value = elapsed
      uniforms.uMouse.value.copy(currentMouse)
      uniforms.uScroll.value = currentScroll

      waveMesh.rotation.z = currentMouse.x * 0.08
      particles.rotation.y = elapsed * 0.035 + currentMouse.x * 0.08
      particles.rotation.x = currentMouse.y * 0.05

      camera.position.x = currentMouse.x * 0.28
      camera.position.y = 1.1 + currentMouse.y * 0.16 - currentScroll * 0.35
      camera.lookAt(0, -currentScroll * 0.25, 0)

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
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  )
}
