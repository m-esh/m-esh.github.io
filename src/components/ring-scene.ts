import {
  AmbientLight,
  Box3,
  BufferGeometry,
  Color,
  DirectionalLight,
  Group,
  Mesh,
  MeshStandardMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PMREMGenerator,
  Quaternion,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// Loaded on demand by RingModel, so three.js never blocks the first paint.
// Built by scripts/chopstick-ring-model.py from the CAD sheets, in millimetres
// with the hinge at the origin.
const MODEL = "/models/chopstick-ring.glb";

const COLORS = {
  bracket: "#4b4c54",
  arm: "#4b4c54",
  ring: "#e4dfd2",
  pin: "#a4a5ad",
  bushing: "#a4a5ad",
};

export type RingPart = keyof typeof COLORS;

// How far each part slides out when the ring is taken apart, in millimetres.
// Each one leaves the way it was really assembled.
const APART: Record<RingPart, Vector3> = {
  bracket: new Vector3(0, 0, 0),
  arm: new Vector3(26, 0, 0),
  ring: new Vector3(0, -16, 0),
  pin: new Vector3(0, 0, 30),
  bushing: new Vector3(0, 0, -30),
};

// A finger is wider than the pin, so a tap that just misses still counts.
const NEARBY = [0, 7, 14];

const X = new Vector3(1, 0, 0);
const Y = new Vector3(0, 1, 0);
const Z = new Vector3(0, 0, 1);

export type RingScene = {
  setOpen: (open: boolean, instant?: boolean) => void;
  setApart: (apart: boolean, instant?: boolean) => void;
  /** The part under a point in the viewport, if any. */
  partAt: (clientX: number, clientY: number) => RingPart | null;
  highlight: (part: RingPart | null) => void;
  /** Turn by radians, as if dragged right and down. */
  turn: (right: number, down: number) => void;
  /** Keep turning after a flick, in radians per second. */
  coast: (right: number, down: number) => void;
  dispose: () => void;
};

type Options = {
  /** Resting angle: turns about Z, then X, then Y, in radians. */
  pose?: [number, number, number];
  /** Keep the parts filling the canvas as they turn and separate. */
  fit?: boolean;
};

/** A critically damped value that chases its target. */
class Spring {
  value = 0;
  target = 0;
  private speed = 0;

  step(dt: number) {
    this.speed += ((this.target - this.value) * 70 - this.speed * 16.5) * dt;
    this.value += this.speed * dt;
    if (Math.abs(this.target - this.value) < 0.0005 && Math.abs(this.speed) < 0.002) this.jump();
  }
  jump() {
    this.value = this.target;
    this.speed = 0;
  }
  get moving() {
    return this.value !== this.target || this.speed !== 0;
  }
}

export async function createRingScene(
  canvas: HTMLCanvasElement,
  { pose = [0.8, 0.5, -0.42], fit = false }: Options = {}
): Promise<RingScene> {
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

  type PartMesh = Mesh<BufferGeometry, MeshStandardMaterial>;
  const meshes = new Map<RingPart, PartMesh>();
  const gltf = await new GLTFLoader().loadAsync(MODEL);
  const model = gltf.scene;
  model.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    const name = (node.name in COLORS ? node.name : node.parent?.name) as RingPart;
    node.material = new MeshStandardMaterial({
      color: COLORS[name],
      roughness: 0.42,
      emissive: "#ff2fae",
      emissiveIntensity: 0,
    });
    node.geometry.computeBoundingBox();
    meshes.set(name, node as PartMesh);
  });

  // `held` carries every turn the visitor makes; `model` slides inside it so
  // the object stays centred while its length changes.
  const held = new Group();
  held.add(model);
  scene.add(held);
  held.quaternion
    .setFromAxisAngle(Z, pose[0])
    .multiply(new Quaternion().setFromAxisAngle(X, pose[1]))
    .multiply(new Quaternion().setFromAxisAngle(Y, pose[2]));

  const open = new Spring();
  const apart = new Spring();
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

  const slope = Math.tan((camera.fov * Math.PI) / 360);
  const bounds = new Box3();
  const box = new Box3();

  // Centre the parts in view and back the camera off just far enough to show
  // every corner. Centring depends on distance, so it takes a few passes.
  const frameParts = () => {
    bounds.makeEmpty();
    for (const mesh of meshes.values()) {
      mesh.updateMatrix();
      bounds.union(box.copy(mesh.geometry.boundingBox!).applyMatrix4(mesh.matrix));
    }
    bounds.getCenter(model.position).negate();
    held.updateMatrixWorld(true);

    const corners: Vector3[] = [];
    for (const mesh of meshes.values()) {
      const { min, max } = mesh.geometry.boundingBox!;
      for (let i = 0; i < 8; i++) {
        const corner = new Vector3(i & 1 ? max.x : min.x, i & 2 ? max.y : min.y, i & 4 ? max.z : min.z);
        corners.push(corner.applyMatrix4(mesh.matrixWorld));
      }
    }
    const across = slope * camera.aspect;
    let [x, y, z] = [0, 0, 0];
    for (let pass = 0; pass < 4; pass++) {
      z = Math.max(
        ...corners.map((c) => c.z + 1.06 * Math.max(Math.abs(c.x - x) / across, Math.abs(c.y - y) / slope))
      );
      const xs = corners.map((c) => (c.x - x) / (z - c.z));
      const ys = corners.map((c) => (c.y - y) / (z - c.z));
      x += ((Math.min(...xs) + Math.max(...xs)) / 2) * z;
      y += ((Math.min(...ys) + Math.max(...ys)) / 2) * z;
    }
    camera.position.set(x, y, z);
  };

  const draw = () => {
    for (const [name, mesh] of meshes) mesh.position.copy(APART[name]).multiplyScalar(apart.value);
    const arm = meshes.get("arm");
    if (arm) arm.rotation.z = (1 - open.value) * Math.PI;
    if (fit) frameParts();
    else model.position.set(75 - 125 * open.value, 6 + 3 * open.value, 0);
    renderer.render(scene, camera);
  };

  // Runs only while something is moving, then stops.
  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;

    open.step(dt);
    apart.step(dt);
    const drag = Math.exp(-3.2 * dt);
    rotate(spinRight * dt, spinDown * dt);
    spinRight *= drag;
    spinDown *= drag;

    const spinning = Math.hypot(spinRight, spinDown) > 0.01;
    draw();
    frame = open.moving || apart.moving || spinning ? requestAnimationFrame(tick) : 0;
  };

  const run = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const setSpring = (spring: Spring, to: boolean, instant?: boolean) => {
    spring.target = to ? 1 : 0;
    if (!instant) return run();
    spring.jump();
    draw();
  };

  const raycaster = new Raycaster();
  const partAt = (clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    for (const radius of NEARBY) {
      for (let i = 0; i < (radius ? 8 : 1); i++) {
        const angle = (i * Math.PI) / 4;
        const x = clientX + radius * Math.cos(angle) - rect.left;
        const y = clientY + radius * Math.sin(angle) - rect.top;
        raycaster.setFromCamera(
          new Vector2((x / rect.width) * 2 - 1, 1 - (y / rect.height) * 2),
          camera
        );
        const [hit] = raycaster.intersectObjects([...meshes.values()], false);
        for (const [name, mesh] of meshes) if (hit?.object === mesh) return name;
      }
    }
    return null;
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Far enough back that the full 208 mm fits at any angle it's turned to.
    camera.position.z = 106 / (slope * Math.min(1, camera.aspect));
    camera.updateProjectionMatrix();
    draw();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    setOpen: (next, instant) => setSpring(open, next, instant),
    setApart: (next, instant) => setSpring(apart, next, instant),
    partAt,
    highlight(part) {
      for (const [name, mesh] of meshes) {
        // The light is already pink, so dimming the rest reads better than a glow.
        const dim = part !== null && name !== part;
        mesh.material.color.set(COLORS[name]).multiplyScalar(dim ? 0.2 : 1);
        mesh.material.emissiveIntensity = name === part ? 0.3 : 0;
      }
      if (!frame) draw();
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
      for (const mesh of meshes.values()) {
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
      environment.dispose();
      renderer.dispose();
    },
  };
}
