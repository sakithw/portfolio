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
    context.fillStyle = "#121a1b";
    context.fillRect(80, 238, 182, 494);
    context.fillStyle = "#d4f29a";
    context.fillRect(106, 284, 112, 9);
    context.fillStyle = "#4e625e";
    [352, 420, 488].forEach((y) => context.fillRect(106, y, 112, 8));
    context.fillStyle = "#f4f6f0";
    context.font = "700 56px 'DM Sans Variable', 'DM Sans', sans-serif";
    context.fillText("S A K I T H", 320, 354);
    context.fillStyle = "#d4f29a";
    context.font = "600 25px 'DM Sans Variable', 'DM Sans', sans-serif";
    context.fillText("BUILD. BREAK. BETTER.", 320, 436);
    context.fillStyle = "#a6b5b0";
    context.font = "400 18px 'IBM Plex Mono', monospace";
    context.fillText("Developer workspace / ver. 03", 320, 486);
  }
}

function LaptopModel({ motion, invalidate, onReady }: {
  motion: MutableRefObject<MotionState>;
  invalidate: () => void;
  onReady: LaptopSceneProps["onReady"];
}) {
  const root = useRef<Group>(null);
  const lid = useRef<Group>(null);
  const screenMaterial = useRef<MeshBasicMaterial>(null);
  const keyboard = useRef<InstancedMesh>(null);
  const capturedTexture = useRef<Texture | null>(null);
  const keyPositions = useMemo(() => Array.from({ length: 52 }, (_, index) => {
    const row = Math.floor(index / 13);
    const column = index % 13;
    return [-1.39 + column * 0.232, 0.005, -0.55 + row * 0.18] as const;
  }), []);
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
    keyPositions.forEach(([x, y, z], index) => {
      key.position.set(x, y, z);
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

  useFrame(({ camera }) => {
    const progress = motion.current.value;
    const chapterProgress = Math.max(0, Math.min(1, (progress - 0.5) / 0.5));
    const introProgress = smoothstep(progress / 0.5);
    const opening = smoothstep((chapterProgress - 0.02) / 0.32);
    const zoom = smoothstep((chapterProgress - 0.36) / 0.56);
    const activeTexture = chapterProgress > 0.45 && capturedTexture.current ? capturedTexture.current : screenTexture;
    if (screenMaterial.current && screenMaterial.current.map !== activeTexture) {
      screenMaterial.current.map = activeTexture;
      screenMaterial.current.needsUpdate = true;
    }

    if (lid.current) lid.current.rotation.x = -1.18 + opening * 1.08;
    if (root.current) {
      const stageScale = 0.94 + zoom * 1.8;
      const scale = 0.68 + (stageScale - 0.68) * introProgress;
      root.current.scale.setScalar(scale);
      root.current.position.y = 0.65 + (-0.1 + zoom * 0.18 - 0.65) * introProgress;
      const openingX = 0.7;
      root.current.position.x = openingX + (1.1 - zoom * 0.9 - openingX) * introProgress;
    }

    camera.position.set(0, 1.7 - zoom * 0.9, 5.8 - zoom * 4.05);
    camera.lookAt(0, 0.7, 0);
    if (camera instanceof PerspectiveCamera) camera.fov = 36 - zoom * 3;
    camera.updateProjectionMatrix();
  });

  return (
    <group ref={root} rotation={[-0.08, -0.13, 0]}>
      <RoundedBox args={[3.5, 0.16, 2.15]} castShadow position={[0, -0.12, 0]} radius={0.055} smoothness={4}>
        <meshStandardMaterial color="#7b8a85" metalness={0.62} roughness={0.32} />
      </RoundedBox>
      <RoundedBox args={[3.35, 0.045, 1.92]} position={[0, -0.015, 0.015]} radius={0.04} smoothness={3}>
        <meshStandardMaterial color="#243031" metalness={0.35} roughness={0.48} />
      </RoundedBox>
      <mesh position={[0, -0.008, 0.24]}>
        <boxGeometry args={[0.92, 0.018, 0.55]} />
        <meshStandardMaterial color="#354342" metalness={0.2} roughness={0.6} />
      </mesh>
      <instancedMesh args={[undefined, undefined, keyPositions.length]} ref={keyboard}>
        <boxGeometry args={[0.17, 0.035, 0.115]} />
        <meshStandardMaterial color="#64736e" metalness={0.35} roughness={0.45} />
      </instancedMesh>
      <mesh position={[0, -0.08, -0.96]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 3.24, 20]} />
        <meshStandardMaterial color="#4e625e" metalness={0.7} roughness={0.28} />
      </mesh>
      <group ref={lid} position={[0, -0.05, -0.98]}>
        <RoundedBox args={[3.5, 2.12, 0.105]} castShadow position={[0, 1.02, 0]} radius={0.07} smoothness={4}>
          <meshStandardMaterial color="#52645f" metalness={0.55} roughness={0.3} />
        </RoundedBox>
        <mesh position={[0, 1.02, 0.058]}>
          <planeGeometry args={[3.088, 1.93]} />
          <meshBasicMaterial map={screenTexture} ref={screenMaterial} toneMapped={false} />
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
      <ambientLight intensity={1.65} />
      <directionalLight color="#e6f1d8" intensity={2.2} position={[4, 5, 5]} />
      <pointLight color="#d4f29a" distance={9} intensity={18} position={[-3, 2, 1]} />
      <ContextLossFallback onContextLost={onContextLost} />
      <LaptopModel invalidate={invalidate} motion={motion} onReady={onReady} />
    </Canvas>
  );
}
