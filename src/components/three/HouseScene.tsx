"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, PerformanceMonitor, Stars } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type Props = {
  /** 0 = day, 1 = night */
  night: number;
  /** number of panels to show on the roofs */
  panels?: number;
  /** slow turntable rotation */
  spin?: boolean;
  /** follows the pointer a little */
  parallax?: boolean;
  className?: string;
};

const C = {
  plaster: new THREE.Color("#ece6da"),
  stone: new THREE.Color("#c8b48f"),
  brick: new THREE.Color("#b4643c"),
  trim: new THREE.Color("#3b4350"),
  glassDay: new THREE.Color("#355070"),
  glassNight: new THREE.Color("#ffc25c"),
  panel: new THREE.Color("#ffffff"),
  frame: new THREE.Color("#c7ccd3"),
  grassDay: new THREE.Color("#7c9a55"),
  grassNight: new THREE.Color("#1f2d3a"),
  signal: new THREE.Color("#35d0e0"),
  sun: new THREE.Color("#ffb020"),
};

// Panel slots: upper roof first, then the lower terrace.
function panelSlots() {
  const slots: [number, number, number][] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) slots.push([-2.0 + c * 1.0, 6.8, -1.75 + r * 1.4]);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 7; c++) slots.push([-3.0 + c * 1.0, 3.8, 2.0 + r * 1.35]);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) slots.push([-3.0 + c * 1.0, 3.8, -2.6 + r * 1.3]);
  return slots;
}
export const MAX_PANELS = panelSlots().length;

let cellTex: THREE.CanvasTexture | null = null;
function getCellTexture() {
  if (cellTex || typeof document === "undefined") return cellTex;
  const c = document.createElement("canvas");
  c.width = 128; c.height = 192;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 128, 192);
  grad.addColorStop(0, "#2a4f9a"); grad.addColorStop(1, "#142a5c");
  g.fillStyle = grad; g.fillRect(0, 0, 128, 192);
  g.strokeStyle = "rgba(200,220,255,.35)"; g.lineWidth = 1.5;
  for (let x = 0; x <= 128; x += 21.3) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 192); g.stroke(); }
  for (let y = 0; y <= 192; y += 19.2) { g.beginPath(); g.moveTo(0, y); g.lineTo(128, y); g.stroke(); }
  cellTex = new THREE.CanvasTexture(c);
  cellTex.colorSpace = THREE.SRGBColorSpace;
  cellTex.anisotropy = 4;
  return cellTex;
}

function Panel({ position, index }: { position: [number, number, number]; index: number }) {
  const ref = useRef<THREE.Group>(null);
  const born = useRef<number | null>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    if (born.current === null) born.current = clock.elapsedTime + index * 0.04;
    const t = THREE.MathUtils.clamp((clock.elapsedTime - born.current) / 0.5, 0, 1);
    const e = 1 - Math.pow(1 - t, 3);
    ref.current.scale.setScalar(Math.max(e, 0.0001));
    ref.current.position.y = position[1] + (1 - e) * 1.2;
    ref.current.position.x = position[0];
    ref.current.position.z = position[2];
  });
  return (
    <group ref={ref} position={position} rotation={[-0.5, 0, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.92, 0.04, 1.25]} />
        <meshStandardMaterial color={C.frame} metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.025, 0]}>
        <boxGeometry args={[0.86, 0.01, 1.19]} />
        <meshStandardMaterial color={C.panel} map={getCellTexture()} emissiveMap={getCellTexture()} emissive="#ffffff" emissiveIntensity={0.3} metalness={0.25} roughness={0.35} />
      </mesh>
      {/* mounting rail */}
      <mesh position={[0, -0.08, -0.35]}>
        <boxGeometry args={[0.95, 0.12, 0.06]} />
        <meshStandardMaterial color="#9aa1aa" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Cam({ position, yaw, nightRef, phase }: { position: [number, number, number]; yaw: number; nightRef: React.RefObject<number>; phase: number }) {
  const head = useRef<THREE.Group>(null);
  const coneMat = useRef<THREE.MeshBasicMaterial>(null);
  const led = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(({ clock }) => {
    const n = nightRef.current ?? 0;
    if (head.current) head.current.rotation.y = yaw + Math.sin(clock.elapsedTime * 0.5 + phase) * 0.45;
    if (coneMat.current) coneMat.current.opacity = 0.05 + n * 0.2;
    if (led.current) led.current.color.set(Math.sin(clock.elapsedTime * 3 + phase) > 0 ? "#ff3b3b" : "#550000");
  });
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[0.12, 0.25, 0.12]} />
        <meshStandardMaterial color="#d9dde2" />
      </mesh>
      <group ref={head} position={[0, 0.05, 0]}>
        <group rotation={[0.35, 0, 0]}>
          <mesh position={[0, 0, 0.22]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.12, 0.45, 16]} />
            <meshStandardMaterial color="#f3f4f6" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.45]}>
            <circleGeometry args={[0.08, 16]} />
            <meshStandardMaterial color="#0a0f18" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0.06, 0.1, 0.36]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshBasicMaterial ref={led} color="#ff3b3b" />
          </mesh>
          <mesh position={[0, 0, 0.45 + 2.6]} rotation={[-Math.PI / 2, 0, 0]}>
            <coneGeometry args={[1.5, 5.2, 32, 1, true]} />
            <meshBasicMaterial ref={coneMat} color={C.signal} transparent opacity={0.1} depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function EnergyFlow({ nightRef }: { nightRef: React.RefObject<number> }) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 6.7, -0.3),
        new THREE.Vector3(2.9, 6.5, -0.3),
        new THREE.Vector3(3.3, 4.5, 0.6),
        new THREE.Vector3(3.6, 2.0, 1.9),
        new THREE.Vector3(3.6, 1.2, 3.1),
      ]),
    []
  );
  const count = 14;
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const mats = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  useFrame(({ clock }) => {
    const day = 1 - (nightRef.current ?? 0);
    for (let i = 0; i < count; i++) {
      const m = refs.current[i];
      if (!m) continue;
      const t = (clock.elapsedTime * 0.18 + i / count) % 1;
      m.position.copy(curve.getPointAt(t));
      const mat = mats.current[i];
      if (mat) mat.opacity = day * Math.sin(t * Math.PI);
    }
  });
  return (
    <group>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i} ref={(el) => { refs.current[i] = el; }}>
          <sphereGeometry args={[0.07, 10, 10]} />
          <meshBasicMaterial ref={(el) => { mats.current[i] = el; }} color={C.sun} transparent depthWrite={false} />
        </mesh>
      ))}
      {/* inverter box on the wall */}
      <mesh position={[3.62, 1.2, 3.1]} castShadow>
        <boxGeometry args={[0.12, 0.7, 0.5]} />
        <meshStandardMaterial color="#f5f5f2" />
      </mesh>
    </group>
  );
}

function Windows({ nightRef }: { nightRef: React.RefObject<number> }) {
  const sharedWindowMat = useMemo(() => new THREE.MeshStandardMaterial({ color: C.glassDay, metalness: 0.4, roughness: 0.15 }), []);
  useFrame(() => {
    const n = nightRef.current ?? 0;
    sharedWindowMat.color.copy(C.glassDay).lerp(C.glassNight, n);
    sharedWindowMat.emissive.copy(C.glassNight);
    sharedWindowMat.emissiveIntensity = n * 1.3;
  });
  const win = (p: [number, number, number], s: [number, number], ry = 0) => (
    <mesh position={p} rotation={[0, ry, 0]} key={p.join()} material={sharedWindowMat}>
      <planeGeometry args={s} />
    </mesh>
  );
  return (
    <group>
      {/* ground floor front */}
      {win([-2.2, 1.5, 3.01], [1.8, 1.6])}
      {win([1.2, 1.3, 3.01], [1.1, 2.2])}
      {/* first floor front */}
      {win([-0.9, 4.9, 2.01], [2.6, 1.5])}
      {win([1.6, 4.9, 2.01], [1.0, 1.5])}
      {/* sides */}
      {win([4.01, 1.5, 0.2], [1.6, 1.4], Math.PI / 2)}
      {win([2.76, 4.9, -0.6], [1.4, 1.3], Math.PI / 2)}
      {win([-4.01, 1.5, -0.5], [1.6, 1.4], -Math.PI / 2)}
    </group>
  );
}

function House({ nightRef, panels }: { nightRef: React.RefObject<number>; panels: number }) {
  const slots = useMemo(panelSlots, []);
  const shown = slots.slice(0, Math.min(panels, slots.length));
  const ground = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(() => {
    if (ground.current) ground.current.color.copy(C.grassDay).lerp(C.grassNight, nightRef.current ?? 0);
  });

  const wall = (p: [number, number, number], s: [number, number, number], color = C.plaster) => (
    <mesh position={p} castShadow receiveShadow key={p.join()}>
      <boxGeometry args={s} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
  );

  return (
    <group position={[0, -1.5, 0]}>
      {/* plot */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[10.5, 64]} />
        <meshStandardMaterial ref={ground} color={C.grassDay} roughness={1} />
      </mesh>
      {/* driveway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.6, 0.01, 5.2]} receiveShadow>
        <planeGeometry args={[3.2, 4.4]} />
        <meshStandardMaterial color="#9a958c" roughness={1} />
      </mesh>

      {/* boundary wall with gate opening */}
      {wall([-3.1, 0.7, 7.3], [8.2, 1.4, 0.25])}
      {wall([5.85, 0.7, 7.3], [2.7, 1.4, 0.25])}
      {wall([-7.1, 0.7, 0], [0.25, 1.4, 14.6])}
      {wall([7.1, 0.7, 0], [0.25, 1.4, 14.6])}
      {wall([0, 0.7, -7.3], [14.2, 1.4, 0.25])}
      {/* gate pillars + gate */}
      {wall([1.0, 1.0, 7.3], [0.45, 2.0, 0.45], C.stone)}
      {wall([4.5, 1.0, 7.3], [0.45, 2.0, 0.45], C.stone)}
      <mesh position={[2.75, 0.85, 7.3]} castShadow>
        <boxGeometry args={[3.05, 1.7, 0.08]} />
        <meshStandardMaterial color="#262c35" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* ground floor */}
      {wall([0, 1.6, 0], [8, 3.2, 6])}
      {/* stone cladding band on the front */}
      {wall([2.9, 1.6, 3.02], [2.2, 3.2, 0.06], C.stone)}
      {/* brick accent */}
      {wall([-2.2, 2.75, 3.03], [2.8, 0.5, 0.05], C.brick)}
      {/* door */}
      <mesh position={[2.9, 1.1, 3.06]}>
        <planeGeometry args={[1.1, 2.2]} />
        <meshStandardMaterial color="#5a3a24" roughness={0.6} />
      </mesh>
      {/* roof slab + parapet */}
      {wall([0, 3.3, 0], [8.4, 0.2, 6.4], C.trim)}
      {wall([0, 3.6, 3.15], [8.4, 0.4, 0.1])}
      {wall([-4.15, 3.6, 0], [0.1, 0.4, 6.4])}
      {wall([4.15, 3.6, 0], [0.1, 0.4, 6.4])}

      {/* first floor, set back */}
      {wall([0, 4.85, -0.5], [5.5, 2.9, 5])}
      {wall([0, 6.4, -0.5], [5.9, 0.2, 5.4], C.trim)}
      {wall([0, 6.7, 2.15], [5.9, 0.45, 0.1])}
      {wall([0, 6.7, -3.15], [5.9, 0.45, 0.1])}
      {wall([-2.9, 6.7, -0.5], [0.1, 0.45, 5.4])}
      {wall([2.9, 6.7, -0.5], [0.1, 0.45, 5.4])}

      {/* rooftop water tank */}
      <mesh position={[2.15, 7.15, -2.4]} castShadow>
        <cylinderGeometry args={[0.45, 0.45, 1.1, 24]} />
        <meshStandardMaterial color="#1d1f22" roughness={0.5} />
      </mesh>

      <Windows nightRef={nightRef} />

      {shown.map((p, i) => (
        <Panel key={i} position={p} index={i} />
      ))}

      <EnergyFlow nightRef={nightRef} />

      {/* cameras: two corners, gate pillars */}
      <Cam position={[3.95, 2.9, 2.95]} yaw={0.6} nightRef={nightRef} phase={0} />
      <Cam position={[-3.95, 2.9, 2.95]} yaw={-0.6} nightRef={nightRef} phase={1.3} />
      <Cam position={[1.0, 2.15, 7.45]} yaw={0.2} nightRef={nightRef} phase={2.1} />
      <Cam position={[-3.95, 2.9, -2.95]} yaw={-2.4} nightRef={nightRef} phase={3.4} />

      {/* tree */}
      <group position={[-5.3, 0, 4.8]}>
        <mesh position={[0, 1, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.18, 2, 8]} />
          <meshStandardMaterial color="#5b4636" />
        </mesh>
        <mesh position={[0, 2.6, 0]} castShadow>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshStandardMaterial color="#4e7a3d" flatShading roughness={1} />
        </mesh>
      </group>
      <group position={[5.6, 0, -5]}>
        <mesh position={[0, 0.9, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.15, 1.8, 8]} />
          <meshStandardMaterial color="#5b4636" />
        </mesh>
        <mesh position={[0, 2.2, 0]} castShadow>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#5d8a45" flatShading roughness={1} />
        </mesh>
      </group>
    </group>
  );
}

function Rig({ night, spin, parallax, panels }: Required<Omit<Props, "className">>) {
  const nightRef = useRef(night);
  const group = useRef<THREE.Group>(null);
  const sun = useRef<THREE.DirectionalLight>(null);
  const amb = useRef<THREE.AmbientLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const sunBall = useRef<THREE.Mesh>(null);
  const moon = useRef<THREE.Mesh>(null);
  const stars = useRef<THREE.Group>(null);

  useFrame(({ pointer, clock }, dt) => {
    nightRef.current = THREE.MathUtils.damp(nightRef.current, night, 2.2, dt);
    const n = nightRef.current;
    if (group.current) {
      const base = spin ? clock.elapsedTime * 0.06 : 0;
      const px = parallax ? pointer.x * 0.25 : 0;
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, -0.35 + base + px, 3, dt);
    }
    // sun sinks behind the house as night falls
    const a = THREE.MathUtils.lerp(0.9, -0.35, n);
    const sx = Math.cos(a) * 22 - 6;
    const sy = Math.sin(a) * 22;
    if (sun.current) {
      sun.current.position.set(sx, Math.max(sy, 2), 10);
      sun.current.intensity = 2.6 * (1 - n) + 0.35 * n;
      sun.current.color.set(n > 0.5 ? "#9fb8ff" : "#fff1d6");
    }
    if (sunBall.current) {
      sunBall.current.position.set(sx, sy, -18);
      sunBall.current.visible = n < 0.92;
    }
    if (moon.current) {
      moon.current.position.set(-12, THREE.MathUtils.lerp(-6, 13, n), -20);
    }
    if (amb.current) amb.current.intensity = 0.55 * (1 - n) + 0.18 * n;
    if (hemi.current) hemi.current.intensity = 0.8 * (1 - n) + 0.3 * n;
    if (stars.current) stars.current.visible = n > 0.35;
  });

  return (
    <>
      <ambientLight ref={amb} intensity={0.5} />
      <hemisphereLight ref={hemi} args={["#cfe3ff", "#3b4a2f", 0.8]} />
      <directionalLight
        ref={sun}
        castShadow
        position={[12, 16, 10]}
        intensity={2.4}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0004}
      />
      <mesh ref={sunBall}>
        <sphereGeometry args={[1.6, 32, 32]} />
        <meshBasicMaterial color="#ffd27a" />
      </mesh>
      <mesh ref={moon}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshBasicMaterial color="#e8eefc" />
      </mesh>
      <group ref={stars} visible={false}>
        <Stars radius={60} depth={30} count={1800} factor={3} fade speed={0.6} />
      </group>
      <group ref={group}>
        <House nightRef={nightRef} panels={panels} />
      </group>
      <ContactShadows position={[0, -1.49, 0]} opacity={0.35} scale={24} blur={2.4} far={8} resolution={256} />
    </>
  );
}

/**
 * The scene only draws while it is on screen. Two always-running WebGL canvases
 * (hero and calculator) were what made the page catch while scrolling.
 * Pixel ratio also drops on its own when a device can't keep up.
 */
export default function HouseScene({ night, panels = 15, spin = true, parallax = true, className }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [dpr, setDpr] = useState(1.5);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    const onVis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={wrap} className={`h-full w-full ${className ?? ""}`}>
      <Canvas
        frameloop={visible ? "always" : "never"}
        shadows
        dpr={dpr}
        camera={{ position: [21, 15, 23], fov: 30, near: 0.1, far: 200 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ camera }) => camera.lookAt(0, 1.2, 0)}
      >
        <PerformanceMonitor onIncline={() => setDpr(Math.min(window.devicePixelRatio, 1.75))} onDecline={() => setDpr(1)} flipflops={3} onFallback={() => setDpr(1)} />
        <Rig night={night} spin={spin} parallax={parallax} panels={panels} />
      </Canvas>
    </div>
  );
}
