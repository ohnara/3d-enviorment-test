import './style.css';

import * as THREE from 'three';

import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import { TextureLoader } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';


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
pointLight.position.set(5,5,5);
pointLight.intensity = 2;


const ambientLight = new THREE.AmbientLight(0xffffff);
scene.add(pointLight, ambientLight);
ambientLight.intensity = 0.5;

// Tools
const lightHelper = new THREE.PointLightHelper(pointLight);
const gridHelper = new THREE.GridHelper(0, 0);
scene.add(lightHelper, gridHelper);

const controls = new OrbitControls(camera, renderer.domElement);

// Stars
function addStar() {
  const starGemoetry = new THREE.SphereGeometry(0.25, 3, 1);
  const starMaterial = new THREE.MeshStandardMaterial({color: 0xffffff});
  const star = new THREE.Mesh(starGemoetry, starMaterial);

  const [x, y, z] = Array(10).fill().map(() => THREE.MathUtils.randFloatSpread(120));

  star.position.set(x, y, z);
  scene.add(star);
}

Array(200).fill().forEach(addStar);

// Background
const spaceTexture = new THREE.TextureLoader().load("./black.jpg")
scene.background = spaceTexture;

// Character
//const dreTexture = new THREE.TextureLoader().load("./dre.png");
//const dre = new THREE.Mesh(
//  new THREE.BoxGeometry(3,3,3),
// new THREE.MeshBasicMaterial({map: dreTexture})
//);
///
//scene.add(dreTexture);

// Moon
const moonTexture = new THREE.TextureLoader().load("./moon.jpg");
const surfaceTexture = new THREE.TextureLoader().load("./surface.png");

const moon = new THREE.Mesh(
  new THREE.SphereGeometry(3, 32, 32),
  new THREE.MeshStandardMaterial({
    map: moonTexture,
    normalMap: surfaceTexture,
  })

);

moon.position.set(15, 30, 20)

scene.add(moon);


// Animation
function animate() {
  requestAnimationFrame(animate);
 
  Torus.rotation.x += 0.01;
  Torus.rotation.y += 0.001;
  Torus.rotation.z += 0.01;

  controls.update();

  renderer.render(scene, camera);
}

animate();