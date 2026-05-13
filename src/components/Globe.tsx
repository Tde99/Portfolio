'use client'

import { useEffect, useRef } from 'react'

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    let animationFrameId: number
    let renderer: any
    let scene: any
    let camera: any
    let controls: any
    let model: any
    let resizeObserver: ResizeObserver

    const init = async () => {
      if (!canvasRef.current) return

      const THREE = await import('three')
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader')
      const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls')

      scene = new THREE.Scene()
      camera = new THREE.PerspectiveCamera(
        45,
        canvasRef.current.clientWidth / canvasRef.current.clientHeight,
        0.1,
        1000
      )
      camera.position.set(0, 0, 6)

      renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true,
        antialias: true,
      })

      renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight)
      renderer.setPixelRatio(window.devicePixelRatio)
      renderer.outputColorSpace = THREE.SRGBColorSpace

      controls = new OrbitControls(camera, renderer.domElement)
      controls.enableDamping = true
      controls.dampingFactor = 0.05
      controls.enableZoom = false
      controls.enablePan = false
      controls.enableRotate = true

      const ambient = new THREE.AmbientLight(0xffffff, 1.8)
      scene.add(ambient)

      const cyanLight = new THREE.PointLight(0x00eaff, 3)
      cyanLight.position.set(4, 4, 6)
      scene.add(cyanLight)

      const whiteLight = new THREE.DirectionalLight(0xffffff, 2)
      whiteLight.position.set(3, 3, 5)
      scene.add(whiteLight)

      const loader = new GLTFLoader()
      loader.load(
        '/assets/models/world.glb',
        (gltf) => {
          model = gltf.scene
          model.scale.set(0.35, 0.35, 0.35)
          model.position.set(0, 0, 0)

          model.traverse((child: any) => {
            if (child.isMesh && child.material) {
              child.material.metalness = 0.1
              child.material.roughness = 0.6
              child.material.needsUpdate = true
            }
          })

          scene.add(model)
        },
        undefined,
        (error) => {
          console.error('GLB model could not be loaded:', error)
        }
      )

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate)
        if (model) {
          model.rotation.y += 0.003
        }
        controls.update()
        renderer.render(scene, camera)
      }

      animate()

      resizeObserver = new ResizeObserver(() => {
        if (!canvasRef.current) return
        camera.aspect = canvasRef.current.clientWidth / canvasRef.current.clientHeight
        camera.updateProjectionMatrix()
        renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight)
      })

      if (canvasRef.current) {
        resizeObserver.observe(canvasRef.current)
      }
    }

    init()

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
      if (resizeObserver && canvasRef.current) resizeObserver.unobserve(canvasRef.current)
      if (renderer) renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} id="globeCanvas" className="globe-canvas" />
}
