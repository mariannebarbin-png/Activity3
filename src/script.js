import * as THREE from 'three'

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Objects
 */
/*const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)*/

const group = new THREE.Group()
group.scale.y = 2
group.rotation.y = 0.2
scene.add(group)

const circle1 = new THREE.Mesh
(
    new THREE.CircleGeometry(0.7,32,),
    new THREE.MeshBasicMaterial({ color: 0xffb7a1 })
)
circle1.position.x = -1.5
group.add(circle1)

const circle2 = new THREE.Mesh
(
    new THREE.CircleGeometry(0.7,32,),
    new THREE.MeshBasicMaterial({ color: 0xefbc68})
)
circle2.position.x = 0
group.add(circle2)

const circle3 = new THREE.Mesh
(
    new THREE.CircleGeometry(0.7,32,),
    new THREE.MeshBasicMaterial({ color: 0x919f81 })
)
circle3.position.x = 1.5
group.add(circle3)


/**
 * Sizes
 */
const sizes = {
    width: 800,
    height: 600
}

//axis helper
const axesHelper = new THREE.AxesHelper(2)
scene.add(axesHelper)

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3
scene.add(camera)

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)