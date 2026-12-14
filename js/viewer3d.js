/* Visualizzatore 3D dei gioielli (three.js): si ruota col dito o col mouse. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function mount(el, url) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  el.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;touch-action:none;cursor:grab';

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.001, 10);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.07;
  controls.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.autoRotateSpeed = 2.2;
  controls.enablePan = false;
  controls.addEventListener('start', () => { controls.autoRotate = false; });

  let raf = 0, alive = true;
  const resize = () => {
    const w = el.clientWidth || 400, h = el.clientHeight || 400;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(el); resize();

  new GLTFLoader().load(url, gltf => {
    if (!alive) return;
    const obj = gltf.scene; scene.add(obj);
    const box = new THREE.Box3().setFromObject(obj), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    obj.position.sub(c);
    const r = Math.max(size.x, size.y, size.z);
    const dist = (r / 2) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 1.9;
    camera.position.set(dist * 0.45, dist * 0.32, dist * 0.85);
    controls.minDistance = dist * 0.5; controls.maxDistance = dist * 2;
    controls.update();
  });

  const loop = () => { if (!alive) return; controls.update(); renderer.render(scene, camera); raf = requestAnimationFrame(loop); };
  loop();

  return {
    destroy() {
      alive = false; cancelAnimationFrame(raf); ro.disconnect(); controls.dispose();
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose()); } });
      pmrem.dispose(); renderer.dispose(); renderer.domElement.remove();
    }
  };
}

/* Anello fermo al centro che ruota su se stesso mentre si scorre la pagina. */
export function mountScroll(el, url, getAngle, onReady) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setClearColor(0x000000, 0);
  el.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(2, 3, 4); scene.add(key);
  const camera = new THREE.PerspectiveCamera(26, 1, 0.001, 10);
  const pivot = new THREE.Group(); scene.add(pivot);
  const resize = () => { const w = el.clientWidth || 400, h = el.clientHeight || 400; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  const ro = new ResizeObserver(resize); ro.observe(el); resize();
  new GLTFLoader().load(url, gltf => {
    const obj = gltf.scene; pivot.add(obj);
    const box = new THREE.Box3().setFromObject(obj), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    obj.position.sub(c);
    const r = Math.max(size.x, size.y, size.z);
    const tv = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), dist = (r / 2) / Math.min(tv, tv * camera.aspect) * 1.3;
    camera.position.set(0, dist * 0.16, dist); camera.lookAt(0, 0, 0);
    if (onReady) onReady();
  });
  let alive = true, raf = 0, shown = 0;
  const loop = () => { if (!alive) return; const t = getAngle(); shown += (t - shown) * 0.12; pivot.rotation.y = shown; renderer.render(scene, camera); raf = requestAnimationFrame(loop); };
  loop();
  return { destroy() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); pmrem.dispose(); renderer.dispose(); renderer.domElement.remove(); } };
}
