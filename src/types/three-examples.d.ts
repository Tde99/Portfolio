declare module 'three/examples/jsm/loaders/GLTFLoader' {
  import { Loader } from 'three'
  import { Group } from 'three'
  export class GLTFLoader extends Loader {
    load(
      url: string,
      onLoad: (gltf: { scene: Group }) => void,
      onProgress?: (event: ProgressEvent<EventTarget>) => void,
      onError?: (event: ErrorEvent) => void
    ): void
  }
}

declare module 'three/examples/jsm/controls/OrbitControls' {
  import { MOUSE, TOUCH, Vector3, PerspectiveCamera, EventDispatcher } from 'three'
  import { OrthographicCamera, Camera, Renderer } from 'three'
  import { Event } from 'three'

  export interface OrbitControls extends EventDispatcher {
    object: Camera
    target: Vector3
    enabled: boolean
    enableDamping: boolean
    dampingFactor: number
    enableZoom: boolean
    enableRotate: boolean
    enablePan: boolean
    mouseButtons: { LEFT: MOUSE; MIDDLE: MOUSE; RIGHT: MOUSE }
    touches: { ONE: TOUCH; TWO: TOUCH }
    update(): boolean
    dispose(): void
  }

  export class OrbitControls {
    constructor(object: PerspectiveCamera, domElement: HTMLElement)
    object: PerspectiveCamera
    target: Vector3
    enabled: boolean
    enableDamping: boolean
    dampingFactor: number
    enableZoom: boolean
    enableRotate: boolean
    enablePan: boolean
    mouseButtons: { LEFT: MOUSE; MIDDLE: MOUSE; RIGHT: MOUSE }
    touches: { ONE: TOUCH; TWO: TOUCH }
    update(): boolean
    dispose(): void
  }
}
