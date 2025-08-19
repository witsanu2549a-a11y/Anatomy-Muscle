// สร้าง Scene
const scene = new THREE.Scene();

// กล้อง
const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.set(0, 1.5, 4);

// Renderer สำหรับ 3D
const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight * 0.9);
document.getElementById("container").appendChild(renderer.domElement);

// Renderer สำหรับ Label
const labelRenderer = new THREE.CSS2DRenderer();
labelRenderer.setSize(window.innerWidth, window.innerHeight * 0.9);
labelRenderer.domElement.style.position = 'absolute';
labelRenderer.domElement.style.top = '10%';
labelRenderer.domElement.style.left = '0';
document.getElementById("container").appendChild(labelRenderer.domElement);

// แสง
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 5, 5).normalize();
scene.add(light);

// 🔹 แทนที่โมเดล 3D จริงด้วย Sphere / Cube (ทดสอบก่อน)
const body = new THREE.SphereGeometry(1, 32, 32);
const bodyMat = new THREE.MeshPhongMaterial({color: 0xcc4444, wireframe: false});
const bodyMesh = new THREE.Mesh(body, bodyMat);
scene.add(bodyMesh);

// ฟังก์ชันสร้าง Label
function createLabel(text, position) {
  const div = document.createElement('div');
  div.className = 'label';
  div.textContent = text;
  const label = new THREE.CSS2DObject(div);
  label.position.set(...position);
  scene.add(label);
}

// 🔹 ตัวอย่างป้ายบอกกล้ามเนื้อ
createLabel("Biceps (กล้ามเนื้อไบเซปส์)", [0.6, 0.2, 0.8]);
createLabel("Triceps (กล้ามเนื้อไตรเซปส์)", [-0.6, 0.2, 0.8]);

// Loop การ Render
function animate() {
  requestAnimationFrame(animate);
  bodyMesh.rotation.y += 0.01; // หมุนให้ดูรอบ ๆ
  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);
}
animate();

// Responsive
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / (window.innerHeight*0.9);
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight*0.9);
  labelRenderer.setSize(window.innerWidth, window.innerHeight*0.9);
});
