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

// Geometry
const torusGeometry = new THREE.TorusGeometry(5, 1);
const torusMaterial = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  wireframe: false,
});

const Torus = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(Torus);

// Light
const pointLight = new THREE.PointLight(0xffffff);
pointLight.position.set(5, 5, 5);
pointLight.intensity = 2;

const ambientLight = new THREE.AmbientLight(0xffffff);
ambientLight.intensity = 0.5;

scene.add(pointLight, ambientLight);

// Helpers
const lightHelper = new THREE.PointLightHelper(pointLight);
const gridHelper = new THREE.GridHelper(100, 100);
scene.add(lightHelper, gridHelper);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);

// Stars
function addStar() {
  const starGeometry = new THREE.SphereGeometry(0.25, 3, 1);
  const starMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const star = new THREE.Mesh(starGeometry, starMaterial);

  const [x, y, z] = Array(3)
    .fill()
    .map(() => THREE.MathUtils.randFloatSpread(120));

  star.position.set(x, y, z);
  scene.add(star);
}

Array(200).fill().forEach(addStar);

// Background (MUST be in /public folder)
const spaceTexture = new THREE.TextureLoader().load('/black.jpg');
scene.background = spaceTexture;

// Moon textures (MUST be in /public folder)
const moonTexture = new THREE.TextureLoader().load('/moon.jpg');
const surfaceTexture = new THREE.TextureLoader().load('/surface.png');

const moon = new THREE.Mesh(
  new THREE.SphereGeometry(3, 32, 32),
  new THREE.MeshStandardMaterial({
    map: moonTexture,
    normalMap: surfaceTexture,
  })
);

moon.position.set(15, 30, 20);
scene.add(moon);

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  Torus.rotation.x += 0.01;
  Torus.rotation.y += 0.001;
  Torus.rotation.z += 0.01;

  controls.update();
  renderer.render(scene, camera);
}

animate();