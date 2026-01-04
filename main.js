let scene, camera, renderer;
let flashlight, battery = 100;
let keys = {};

init();
animate();

function init() {
  scene = new THREE.Scene();
  renderer.setClearColor(0x202020, 1);
  scene.fog = new THREE.Fog(0x000000, 1, 10);

  camera = new THREE.PerspectiveCamera(75, innerWidth/innerHeight, 0.1, 100);
  camera.position.y = 1.6;

  renderer = new THREE.WebGLRenderer();
  renderer.setSize(innerWidth, innerHeight);
  document.body.appendChild(renderer.domElement);

  const corridor = new THREE.Mesh(
    new THREE.BoxGeometry(20,3,3),
    new THREE.MeshStandardMaterial({ color:0x444444 })
  );
  scene.add(corridor);
  
flashlight = new THREE.SpotLight(0xffffff, 4, 20, Math.PI / 4, 0.3);
flashlight.position.set(0, 0, 0);
flashlight.target.position.set(0, 0, -1);

camera.add(flashlight);
camera.add(flashlight.target);
scene.add(camera);



  
  const hemi = new THREE.HemisphereLight(0xffffff, 0x080820, 1);
scene.add(hemi);
  

  document.addEventListener("keydown", e => keys[e.key]=true);
  document.addEventListener("keyup", e => keys[e.key]=false);
  document.addEventListener("mousemove", look);
}

let yaw = 0, pitch = 0;
function look(e){
  yaw -= e.movementX * 0.002;
  pitch -= e.movementY * 0.002;
  pitch = Math.max(-1.5, Math.min(1.5, pitch));
  camera.rotation.set(pitch, yaw, 0);
}

function animate(){
  requestAnimationFrame(animate);

  if (battery > 0) {
    battery -= 0.02;
    document.getElementById("battery").textContent = battery.toFixed(0);
  } else {
    flashlight.intensity = 0;
  }

  if(keys["w"]) camera.translateZ(-0.05);
  if(keys["s"]) camera.translateZ(0.05);
  if(keys["a"]) camera.translateX(-0.05);
  if(keys["d"]) camera.translateX(0.05);

  renderer.render(scene, camera);
  const testBox = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0xff0000 })
);
testBox.position.set(0, 1.6, -3);
scene.add(testBox);
}
