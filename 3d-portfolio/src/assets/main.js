import "/src/style.css";

import * as THREE from "/node_modules/.vite/deps/three.js?v=18e5040d";
import { OrbitControls } from "/node_modules/.vite/deps/three_examples_jsm_controls_OrbitControls__js.js?v=18e5040d";
import { GLTFLoader } from "/node_modules/.vite/deps/three_examples_jsm_loaders_GLTFLoader__js.js?v=18e5040d";
import { FontLoader } from "/node_modules/.vite/deps/three_examples_jsm_loaders_FontLoader__js.js?v=18e5040d";
import { TextGeometry } from "/node_modules/.vite/deps/three_examples_jsm_geometries_TextGeometry__js.js?v=18e5040d";

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.setZ(30);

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

// Text

const fontLoader = new FontLoader();

fontLoader.load(
  'https://threejs.org/examples/fonts/helvetiker_regular.typeface.json',
  (font) => {
    const textGeometry = new TextGeometry('TESST', {
      font: font,
      size: 1,
      depth: 0.05,
    });

    const textMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x333333
    });

    const text = new THREE.Mesh(textGeometry, textMaterial);

    text.scale.set(5, 0.5, 0.5);
    text.position.set(-6, 0, 0);
    text.rotation.y = 0.3;

    scene.add(text);
  }
);

// Floating Things

let frog;

loader.load('/models/frog.glb', (gltf) => {
  frog = gltf.scene;
  scene.add(frog);

  // scale (set once)
  frog.scale.set(12, 15, 15);
  frog.position.set(25,-20 ,-5)
});

let brick2;

loader.load('/models/brick2.glb', (gltf) => {
  brick2 = gltf.scene;
  scene.add(brick2);

  // scale (set once)
  brick2.scale.set(4, 4, 4);
  brick2.position.set(-15,-10 ,-10)
});

let cv;

loader.load('/models/cv.glb', (gltf) => {
  cv = gltf.scene;
  scene.add(cv);

  // scale (set once)
  cv.scale.set(10, 12, 15);
  cv.position.set(-10,5 ,5)
  
  
});
let brick1;
loader.load('/models/brick1.glb', (gltf) => {
  brick1 = gltf.scene;
  scene.add(brick1);

  // scale (set once)
  brick1.scale.set(1, 1, 1);
  brick1.position.set(10,10 ,10)
  brick1.translateZ(10)
 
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

  if (frog) {
    frog.rotation.x += 0.001; // constant rotation
  }
  if (brick2) {
    brick2.rotation.y += 0.001;
    brick2.rotation.z += 0.001;
    brick2.rotation.x += 0.001; // constant rotation
  }
    if (cv) {
    cv.rotation.y += 0.001;
    cv.rotation.z += 0.001;
    cv.rotation.x += 0.001; // constant rotation
  }
  if (brick1) {
    brick1.rotation.y += 0.001;
    brick1.rotation.z += 0.001;
    brick1.rotation.x += 0.001; // constant rotation
  }

  Torus.rotation.x += 0.01;
  Torus2.rotation.y += 0.01;
  Torus3.rotation.z += 0.01;
  Torus4.rotation.x += 0.01;

  controls.update();
  renderer.render(scene, camera);
}

animate();