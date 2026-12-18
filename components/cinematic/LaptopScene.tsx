"use client";

import { RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { CanvasTexture, Color, Group, MeshBasicMaterial, Object3D, PerspectiveCamera, SRGBColorSpace, Texture, TextureLoader, type InstancedMesh } from "three";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, type MutableRefObject } from "react";

type MotionState = { value: number };

type LaptopSceneProps = {
  motion: MutableRefObject<MotionState>;
  onReady: (invalidate: () => void) => void;
  onContextLost: () => void;
};

function ContextLossFallback({ onContextLost }: { onContextLost: () => void }) {
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    const canvas = gl.domElement;
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onContextLost();
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);
    return () => canvas.removeEventListener("webglcontextlost", handleContextLost);
  }, [gl, onContextLost]);

  return null;
}

function mix(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

function smoothstep(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function drawScreen(canvas: HTMLCanvasElement, selectedWork: boolean) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const width = canvas.width;
  const height = canvas.height;

  context.fillStyle = "#080d0e";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#d4f29a";
  context.fillRect(78, 164, 82, 5);
  context.font = "500 24px 'IBM Plex Mono', monospace";
  context.fillText(selectedWork ? "03 / FEATURED ENGINEERING" : "SAKITH / PORTFOLIO", 78, 198);

  if (selectedWork) {
    context.fillStyle = "#f4f6f0";
    context.font = "700 112px 'DM Sans Variable', 'DM Sans', sans-serif";
    context.fillText("SELECTED", 72, 332);
    context.fillText("WORK.", 72, 438);
    context.fillStyle = "#a6b5b0";
    context.font = "400 23px 'DM Sans Variable', 'DM Sans', sans-serif";
    context.fillText("Carefully engineered. Thoughtfully experienced.", 80, 493);
  } else {
    const light = context.createRadialGradient(1120, 260, 0, 1120, 260, 820);
    light.addColorStop(0, "#25403a");
    light.addColorStop(1, "#080d0e");
    context.fillStyle = light;
    context.fillRect(400, 0, 1040, height);
    context.fillStyle = "#f4f6f0";
    context.font = "700 164px 'DM Sans Variable', sans-serif";
    context.fillText("S A K I T H", 70, 486);
    context.fillStyle = "#d4f29a";
    context.font = "500 42px 'IBM Plex Mono', monospace";
    context.fillText("BUILD. BREAK. BETTER.", 82, 606);
  }
}

function LaptopModel({ motion, invalidate, onReady }: {
  motion: MutableRefObject<MotionState>;
  invalidate: () => void;
  onReady: LaptopSceneProps["onReady"];
}) {
  const root = useRef<Group>(null);
  const lid = useRef<Group>(null);
  const introMaterial = useRef<MeshBasicMaterial>(null);
  const workMaterial = useRef<MeshBasicMaterial>(null);
  const keyboard = useRef<InstancedMesh>(null);
  const capturedTexture = useRef<Texture | null>(null);
  const keyPositions = useMemo(() => Array.from({ length: 65 }, (_, index) => {
    const row = Math.floor(index / 13);
    const column = index % 13;
    return { x: -1.39 + column * 0.232, z: -0.65 + row * 0.18, space: row === 4 && column === 6 };
  }).filter(({ x, z, space }) => z < 0 || Math.abs(x) > 0.6 || space), []);
  const screenCanvas = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1440;
    canvas.height = 900;
    drawScreen(canvas, false);
    return canvas;
  }, []);
  const screenTexture = useMemo(() => {
    const texture = new CanvasTexture(screenCanvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
  }, [screenCanvas]);

  useLayoutEffect(() => {
    const mesh = keyboard.current;
    if (!mesh) return;
    const key = new Object3D();
    keyPositions.forEach(({ x, z, space }, index) => {
      key.position.set(x, 0.036, z);
      key.scale.x = space ? 6.4 : 1;
      key.updateMatrix();
      mesh.setMatrixAt(index, key.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [keyPositions]);

  useEffect(() => {
    let disposed = false;
    const textureLoader = new TextureLoader();
    const markReady = () => {
      if (!disposed) {
        invalidate();
        onReady(invalidate);
      }
    };
    textureLoader.load(
      "/assets/projects-header.png",
      (texture) => {
        if (disposed) {
          texture.dispose();
          return;
        }
        texture.colorSpace = SRGBColorSpace;
        texture.anisotropy = 4;
        capturedTexture.current = texture;
        if (workMaterial.current) {
          workMaterial.current.map = texture;
          workMaterial.current.needsUpdate = true;
        }
        markReady();
      },
      undefined,
      () => {
        if (disposed) return;
        drawScreen(screenCanvas, true);
        screenTexture.needsUpdate = true;
        markReady();
      },
    );
    return () => {
      disposed = true;
      screenTexture.dispose();
      capturedTexture.current?.dispose();
    };
  }, [invalidate, onReady, screenCanvas, screenTexture]);

  useFrame(({ camera, size }) => {
    if (!root.current || !lid.current || !(camera instanceof PerspectiveCamera)) return;
    const p = motion.current.value;
    const intro = smoothstep(p / 0.52);
    const open = smoothstep((p - 0.36) / 0.31);
    const push = smoothstep((p - 0.67) / 0.25);
    const aspect = size.width / size.height;
    const fit = Math.min(1.18, aspect / 1.6);
    const scale = mix(0.61, 0.77, intro) * fit;
    const offset = Math.min(1.32, aspect * 0.66);
    const model = root.current;
    model.position.set(offset * (1 - push), mix(0.39, -0.08, intro), 0);
    model.rotation.set(0, mix(-0.34, -0.16, intro) * (1 - push), 0);
    model.scale.setScalar(scale);
    lid.current.rotation.x = mix(-0.76, -0.08, open) * (1 - push);

    // At the end of the dolly one texture pixel spans one CSS pixel. Extend
    // the quiet outer gutters for large windows without stretching the type.
    const pixel = 1.93 * scale / 900;
    const cover = Math.max(1, size.width / 1440, size.height / 900) + 0.01;
    const expand = mix(1, cover, push);
    lid.current.scale.set(expand, expand, 1);
    const texture = capturedTexture.current;
    if (texture && workMaterial.current) {
      texture.repeat.set(expand, expand);
      const gutter = Math.max(Math.min(size.width * 0.052, 80), (size.width - 1286) / 2);
      texture.offset.set((1 - expand) / 2 + push * ((size.width - 1440) / 2 + 77 - gutter) / 1440,
        (1 - expand) / 2 + push * (900 - size.height) / 1800);
      // Dim the workspace before the project text appears on the same glass.
      introMaterial.current?.color.setScalar(1 - smoothstep((p - 0.56) / 0.05) * 0.99);
      workMaterial.current.opacity = smoothstep((p - 0.60) / 0.07);
    }

    camera.fov = 36 - 3 * push;
    const distance = size.height * pixel / (2 * Math.tan(camera.fov * Math.PI / 360));
    const displayZ = scale * (-0.98 + 0.059);
    const centerY = model.position.y + scale * (1.02 * expand + 0.04);
    camera.position.set(0, mix(2.35, centerY, push), mix(5.8, displayZ + distance, push));
    camera.lookAt(0, mix(0.7, centerY, push), displayZ * push);
    camera.updateProjectionMatrix();
  });

  return (
    <group ref={root}>
      <RoundedBox args={[3.5, 0.16, 2.15]} castShadow position={[0, -0.12, 0]} radius={0.055} smoothness={4}>
        <meshStandardMaterial color="#7b8a85" metalness={0.62} roughness={0.32} />
      </RoundedBox>
      <RoundedBox args={[3.35, 0.045, 1.92]} position={[0, -0.015, 0.015]} radius={0.04} smoothness={3}>
        <meshStandardMaterial color="#455351" metalness={0.35} roughness={0.48} />
      </RoundedBox>
      <mesh position={[0, 0.022, 0.49]}>
        <boxGeometry args={[0.92, 0.018, 0.55]} />
        <meshStandardMaterial color="#233130" metalness={0.2} roughness={0.6} />
      </mesh>
      <instancedMesh args={[undefined, undefined, keyPositions.length]} ref={keyboard}>
        <boxGeometry args={[0.17, 0.035, 0.115]} />
        <meshStandardMaterial color="#141f21" metalness={0.35} roughness={0.45} />
      </instancedMesh>
      <mesh position={[0, -0.08, -0.96]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 3.24, 20]} />
        <meshStandardMaterial color="#4e625e" metalness={0.7} roughness={0.28} />
      </mesh>
      <group ref={lid} position={[0, 0.04, -0.98]}>
        <RoundedBox args={[3.5, 2.12, 0.105]} castShadow position={[0, 1.02, 0]} radius={0.07} smoothness={4}>
          <meshStandardMaterial color="#243031" metalness={0.55} roughness={0.3} />
        </RoundedBox>
        <mesh position={[0, 1.02, 0.058]}>
          <planeGeometry args={[3.088, 1.93]} />
          <meshBasicMaterial ref={introMaterial} map={screenTexture} toneMapped={false} />
        </mesh>
        <mesh position={[0, 1.02, 0.059]}>
          <planeGeometry args={[3.088, 1.93]} />
          <meshBasicMaterial ref={workMaterial} transparent opacity={0} depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

export default function LaptopScene({ motion, onReady, onContextLost }: LaptopSceneProps) {
  const invalidateRef = useRef<() => void>(() => undefined);
  const invalidate = useCallback(() => invalidateRef.current(), []);

  return (
    <Canvas
      camera={{ fov: 36, near: 0.1, far: 50, position: [0, 1.7, 5.8] }}
      dpr={[1, 1.5]}
      fallback={null}
      frameloop="demand"
      gl={{ alpha: true, antialias: true, powerPreference: "low-power", stencil: false }}
      onCreated={({ gl, invalidate }) => {
        gl.setClearColor(new Color("#0a1011"), 0);
        invalidateRef.current = invalidate;
      }}
    >
      <ambientLight intensity={1.15} />
      <directionalLight color="#adcec9" intensity={3.4} position={[-1, 4, -3]} />
      <directionalLight color="#e6f1d8" intensity={2.2} position={[4, 5, 5]} />
      <pointLight color="#d4f29a" distance={9} intensity={18} position={[-3, 2, 1]} />
      <ContextLossFallback onContextLost={onContextLost} />
      <LaptopModel invalidate={invalidate} motion={motion} onReady={onReady} />
    </Canvas>
  );
}
