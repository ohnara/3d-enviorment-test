import './style.css';

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';


// Popup timer (SAFE)
setTimeout(function () {
  const popup = document.getElementById("popup");
  if (popup) popup.style.display = "none";
}, 3000);


// Scene
const scene = new THREE.Scene();


// Camera (safer position)
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 0, 50);


// Label renderer
const labelRenderer = new CSS2DRenderer();
labelRenderer.setSize(window.innerWidth, window.innerHeight);
labelRenderer.domElement.style.position = 'absolute';
labelRenderer.domElement.style.top = '0px';
labelRenderer.domElement.style.pointerEvents = 'none';
labelRenderer.domElement.style.zIndex = '1';
document.body.appendChild(labelRenderer.domElement);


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


// LIGHTS (boosted slightly for visibility)
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 2);
pointLight.position.set(10, 10, 10);
scene.add(pointLight);


// GLTF Loader
const loader = new GLTFLoader();

let frog;


// FROG (with debug log + safe label)
loader.load('/models/frog.glb', (gltf) => {
  console.log("frog loaded");

  frog = gltf.scene;
  scene.add(frog);

  frog.scale.set(12, 15, 15);
  frog.position.set(25, -20, -5);

  const div = document.createElement('div');
  div.textContent = 'help';
  div.style.color = 'green';

  const label = new CSS2DObject(div);
  

  frog.add(label);
});


// BRICKS / CV (unchanged but safe)
let brick2;

loader.load('/models/brick2.glb', (gltf) => {
  brick2 = gltf.scene;
  scene.add(brick2);
  brick2.scale.set(4, 4, 4);
  brick2.position.set(-15, -10, -10);
});

let cv;

loader.load('/models/cv.glb', (gltf) => {
  cv = gltf.scene;
  scene.add(cv);
  cv.scale.set(10, 12, 15);
  cv.position.set(-10, 5, 5);
});

let brick1;

loader.load('/models/brick1.glb', (gltf) => {
  brick1 = gltf.scene;
  scene.add(brick1);
  brick1.scale.set(1, 1, 1);
  brick1.position.set(10, 10, 10);
});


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


// Torus
const torusGeometry = new THREE.TorusGeometry(8, 0.1);
const torusMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });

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

  if (frog) frog.rotation.x += 0.001;
  if (brick2) {
    brick2.rotation.x += 0.001;
    brick2.rotation.y += 0.001;
    brick2.rotation.z += 0.001;
  }
  if (cv) {
    cv.rotation.x += 0.001;
    cv.rotation.y += 0.001;
    cv.rotation.z += 0.001;
  }
  if (brick1) {
    brick1.rotation.x += 0.001;
    brick1.rotation.y += 0.001;
    brick1.rotation.z += 0.001;
  }

  Torus.rotation.x += 0.01;
  Torus2.rotation.y += 0.01;
  Torus3.rotation.z += 0.01;
  Torus4.rotation.x += 0.01;

  controls.update();

  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);
}

animate();