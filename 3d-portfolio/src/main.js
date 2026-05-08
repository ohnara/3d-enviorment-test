import './style.css';

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.setZ(60);

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);

// Background
scene.background = new THREE.Color(0x000000);

// LIGHTS (GLTF ready)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 1);
pointLight.position.set(10, 10, 10);
scene.add(pointLight);

// GLTF Loader (ready for later)
const loader = new GLTFLoader();

/*
loader.load('/model.glb', (gltf) => {
  scene.add(gltf.scene);
});
*/

// Stars
const starGeometry = new THREE.SphereGeometry(0.25, 3, 3);
const starMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });

function addStar() {
  const star = new THREE.Mesh(starGeometry, starMaterial);

  const [x, y, z] = Array(3)
    .fill()
    .map(() => THREE.MathUtils.randFloatSpread(500));

  star.position.set(x, y, z);
  scene.add(star);
}

Array(1000).fill().forEach(addStar);

// Torus (shared geometry/material)
const torusGeometry = new THREE.TorusGeometry(8, 0.1);
const torusMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });

// Multiple torus
const Torus = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(Torus);

const Torus2 = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(Torus2);

const Torus3 = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(Torus3);

const Torus4 = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(Torus4);

// Animate
function animate() {
  requestAnimationFrame(animate);

  Torus.rotation.x += 0.01;
  Torus2.rotation.y += 0.01;
  Torus3.rotation.z += 0.01;
  Torus4.rotation.x += 0.01;

  controls.update();
  renderer.render(scene, camera);
}

animate();