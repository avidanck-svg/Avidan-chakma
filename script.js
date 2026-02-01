const container = document.getElementById("three-container");

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2f3a44);

// Camera
const camera = new THREE.PerspectiveCamera(
  60,
  container.clientWidth / container.clientHeight,
  0.1,
  1000
);
camera.position.set(0, 2, 6);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
container.appendChild(renderer.domElement);

// Controls (rotate car freely)
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// Light
scene.add(new THREE.AmbientLight(0xffffff, 0.6));
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 5);
scene.add(dirLight);

// --- CAR (placeholder geometry → later replace with Supra GLB)
const carMaterial = new THREE.MeshStandardMaterial({
  color: 0x000000,
  metalness: 0.6,
  roughness: 0.3
});
const car = new THREE.Mesh(
  new THREE.BoxGeometry(3, 1, 1.5),
  carMaterial
);
scene.add(car);

// --- CLOTH COVER
const clothMaterial = new THREE.MeshStandardMaterial({
  color: 0xdedede,
  transparent: true
});
const cloth = new THREE.Mesh(
  new THREE.BoxGeometry(3.2, 1.4, 1.7),
  clothMaterial
);
cloth.position.y = 0.3;
scene.add(cloth);

// Reveal animation
document.getElementById("revealBtn").onclick = () => {
  const interval = setInterval(() => {
    cloth.position.y += 0.05;
    cloth.material.opacity -= 0.03;
    if (cloth.material.opacity <= 0) {
      scene.remove(cloth);
      clearInterval(interval);
    }
  }, 30);
};

// Animate
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();
