import {
  AmbientLight,
  Color,
  DirectionalLight,
  Group,
  Mesh,
  MeshStandardMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PMREMGenerator,
  Quaternion,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// Loaded on demand by RingModel, so three.js never blocks the first paint.
// Built by scripts/chopstick-ring-model.py from the CAD sheets, in millimetres
// with the hinge at the origin.
const MODEL = "/models/chopstick-ring.glb";

const COLORS: Record<string, string> = {
  bracket: "#4b4c54",
  arm: "#4b4c54",
  ring: "#e4dfd2",
  pin: "#a4a5ad",
};

const X = new Vector3(1, 0, 0);
const Y = new Vector3(0, 1, 0);
const Z = new Vector3(0, 0, 1);

export type RingScene = {
  setOpen: (open: boolean, instant?: boolean) => void;
  /** Turn by radians, as if dragged right and down. */
  turn: (right: number, down: number) => void;
  /** Keep turning after a flick, in radians per second. */
  coast: (right: number, down: number) => void;
  dispose: () => void;
};

export async function createRingScene(canvas: HTMLCanvasElement): Promise<RingScene> {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = NeutralToneMapping;

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 10, 2000);

  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.environment = environment;
  scene.environmentIntensity = 0.7;

  scene.add(new AmbientLight("#ffffff", 0.15));
  const key = new DirectionalLight("#ffffff", 4.2);
  key.position.set(-160, 300, 90);
  // The pink the prototype photos are lit with, which is also the site accent.
  const pink = new DirectionalLight(new Color("#ff2fae"), 9);
  pink.position.set(120, -220, 90);
  scene.add(key, pink);

  const gltf = await new GLTFLoader().loadAsync(MODEL);
  const model = gltf.scene;
  model.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    const name = node.name in COLORS ? node.name : (node.parent?.name ?? "");
    node.material = new MeshStandardMaterial({ color: COLORS[name] ?? COLORS.arm, roughness: 0.42 });
  });
  const arm = model.getObjectByName("arm");

  // `held` carries every turn the visitor makes; `model` slides inside it so
  // the object stays centred while its length changes.
  const held = new Group();
  held.add(model);
  scene.add(held);
  held.quaternion
    .setFromAxisAngle(Z, 0.8)
    .multiply(new Quaternion().setFromAxisAngle(X, 0.5))
    .multiply(new Quaternion().setFromAxisAngle(Y, -0.42));

  let open = 0;
  let openTarget = 0;
  let openSpeed = 0;
  let spinRight = 0;
  let spinDown = 0;
  let frame = 0;
  let last = 0;
  const step = new Quaternion();

  const rotate = (right: number, down: number) => {
    held.quaternion.premultiply(step.setFromAxisAngle(Y, right));
    held.quaternion.premultiply(step.setFromAxisAngle(X, down));
    held.quaternion.normalize();
  };

  const draw = () => {
    if (arm) arm.rotation.z = (1 - open) * Math.PI;
    model.position.set(75 - 125 * open, 6 + 3 * open, 0);
    renderer.render(scene, camera);
  };

  // Runs only while something is moving, then stops.
  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;

    openSpeed += ((openTarget - open) * 70 - openSpeed * 16.5) * dt;
    open += openSpeed * dt;
    const drag = Math.exp(-3.2 * dt);
    rotate(spinRight * dt, spinDown * dt);
    spinRight *= drag;
    spinDown *= drag;

    const folding = Math.abs(openTarget - open) > 0.0005 || Math.abs(openSpeed) > 0.002;
    if (!folding) {
      open = openTarget;
      openSpeed = 0;
    }
    const spinning = Math.hypot(spinRight, spinDown) > 0.01;
    draw();
    frame = folding || spinning ? requestAnimationFrame(tick) : 0;
  };

  const run = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Far enough back that the full 208 mm fits at any angle it's turned to.
    const half = Math.tan((camera.fov * Math.PI) / 360) * Math.min(1, camera.aspect);
    camera.position.z = 106 / half;
    camera.updateProjectionMatrix();
    draw();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    setOpen(next, instant) {
      openTarget = next ? 1 : 0;
      if (instant) {
        open = openTarget;
        openSpeed = 0;
        draw();
      } else run();
    },
    turn(right, down) {
      spinRight = 0;
      spinDown = 0;
      rotate(right, down);
      if (!frame) draw();
    },
    coast(right, down) {
      spinRight = right;
      spinDown = down;
      run();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      model.traverse((node) => {
        if (!(node instanceof Mesh)) return;
        node.geometry.dispose();
        (node.material as MeshStandardMaterial).dispose();
      });
      environment.dispose();
      renderer.dispose();
    },
  };
}
