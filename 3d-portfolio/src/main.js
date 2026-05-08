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
renderer.shadowMap.enabled = true
renderer.gammaOutput = true


// Controls
const controls = new OrbitControls(camera, renderer.domElement);

// Background 
const spaceTexture = new THREE.TextureLoader().load('/black.jpg');
scene.background = spaceTexture;

// LIGHTS

const hemiLight = new THREE.HemisphereLight( 0xffffff, 0xffffff, 2 );
hemiLight.color.setHSL( 0.6, 1, 0.6 );
hemiLight.groundColor.setHSL( 0.095, 1, 0.75 );
hemiLight.position.set( 0, 50, 0 );
scene.add( hemiLight );


//

const dirLight = new THREE.DirectionalLight( 0xffffff, 3 );
dirLight.color.setHSL( 0.1, 1, 0.95 );
dirLight.position.set( - 1, 1.75, 1 );
dirLight.position.multiplyScalar( 30 );
scene.add( dirLight );

dirLight.castShadow = true;

dirLight.shadow.mapSize.width = 2048;
				
const d = 50;

dirLight.shadow.camera.left = - d;
dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d;
dirLight.shadow.camera.bottom = - d;

dirLight.shadow.camera.far = 3500;
dirLight.shadow.bias = - 0.0001;

// Tools
// const gridHelper = new THREE.GridHelper(100, 100);	
// scene.add(gridHelper);
// const dirLightHelper = new THREE.DirectionalLightHelper( dirLight, 10 );
// scene.add( dirLightHelper );

const hemiLightHelper = new THREE.HemisphereLightHelper( hemiLight, 10 );
scene.add( hemiLightHelper );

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

// Moon 
const moonTexture = new THREE.TextureLoader().load('/moon.jpg');
const surfaceTexture = new THREE.TextureLoader().load('/surface.png');

const moon = new THREE.Mesh(
  new THREE.SphereGeometry(3, 32, 32),
  new THREE.MeshBasicMaterial({
    map: moonTexture,
    normalMap: surfaceTexture,
  })
);

moon.position.set(15, 30, 20);
scene.add(moon);

// Models
const loader = new GLTFLoader();

let nature;

loader.load(
  "/models/nature.glb",
  (gltf) => {
    nature = gltf.scene;

    scene.add(nature);
  }
);

// Torus
const torusGeometry = new THREE.TorusGeometry(8, 0.1);
const torusMaterial = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  wireframe: false,
});


const Torus = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(Torus);
const Torus2 = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(Torus2);
const Torus3 = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(Torus3);
const Torus4 = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(Torus4);


// Ground
const groundGeometry = new THREE.PlaneGeometry(1000, 1000);
const groundTexture = new THREE.MeshLambertMaterial( { color: 0xffffff } );
const ground = new THREE.Mesh( groundGeometry, groundTexture );
groundTexture.color.setHSL(0.25, 0.7, 0.55);
ground.position.y = - 33;
ground.rotation.x = - Math.PI / 2;
ground.receiveShadow = true;
scene.add( ground );

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  Torus.rotation.x += 0.01;
  Torus.rotation.x -= 0.01;

  Torus2.rotation.y += 0.01;
  Torus2.rotation.x -= 0.01;

  Torus3.rotation.z += 0.01;
  Torus3.rotation.x -= 0.01;

  Torus4.rotation.x += 0.01;
  Torus4.rotation.x -= 0.01;

  controls.update();
  renderer.render(scene, camera);
}

animate();