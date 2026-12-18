"use client";

import { RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { CanvasTexture, Group, PerspectiveCamera, SRGBColorSpace, Texture, TextureLoader } from "three";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";

type Props = {
  motion: MutableRefObject<{ value: number }>;
  onReady: (invalidate: () => void) => void;
  onContextLost: () => void;
};

function smooth(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

// The board is printed in local coordinates. Seed the grain so a still
// exported from the scene matches the first frame on every visit.
function coverArt() {
  const canvas = document.createElement("canvas");
  canvas.width = 1800;
  canvas.height = 1152;
  const ctx = canvas.getContext("2d")!;
  const paper = ctx.createImageData(canvas.width, canvas.height);
  let seed = 92;
  for (let i = 0; i < paper.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const x = i / 4 % canvas.width;
    const y = Math.floor(i / 4 / canvas.width);
    const value = 20 + (seed / 4294967296 - .5) * 30 + 48 * Math.exp(-Math.pow((x + y * .55) / 950, 2));
    paper.data[i] = value;
    paper.data[i + 1] = value + 2;
    paper.data[i + 2] = value + 3;
    paper.data[i + 3] = 255;
  }
  ctx.putImageData(paper, 0, 0);
  const foil = ctx.createLinearGradient(210, 120, 1800, 960);
  ["#8a8b83", "#faf8ea", "#757972", "#e3e2d6", "#74766e"].forEach((c, i) => foil.addColorStop(i / 4, c));
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = foil;
  // Two ridges share a baseline, like two indexed runs of files.
  for (let i = 0; i < 86; i++) {
    const t = i / 85;
    ctx.beginPath();
    for (let x = 0; x <= 1800; x += 5) {
      const ridge = (center: number, spread: number) => Math.exp(-Math.pow((x - center) / spread, 2));
      const y = 690 + t * 335 - (335 - 160*t) * ridge(820 - 380*t, 235)
        - (475 - 135*t) * ridge(1290 + 160*t, 214 + 115*t) + 58 * Math.sin(x / 240 + t * 3);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.fillStyle = foil;
  ctx.font = "italic 144px Georgia, serif";
  ctx.fillText("SW", 158, 201);
  ctx.font = "34px monospace";
  ctx.fillText("PROJECT   /   INDEX", 1300, 116);
  ctx.fillStyle = "#d4ef8b";
  ctx.fillRect(160, 1050, 58, 8);
  ctx.fillText("01   SEEK       02   AUTO DOWNLOADER", 260, 1068);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function Binding({ motion, onReady, onContextLost }: Props) {
  const { gl, invalidate } = useThree();
  const folio = useRef<Group>(null);
  const hinge = useRef<Group>(null);
  const cover = useMemo(() => coverArt(), []);
  const index = useMemo(() => new Texture(), []);

  useEffect(() => {
    let active = true;
    const source = new TextureLoader().load("/assets/projects-header.png", (page) => {
      if (!active) return;
      index.image = page.image;
      index.colorSpace = SRGBColorSpace;
      index.anisotropy = 4;
      index.needsUpdate = true;
      invalidate();
      onReady(invalidate);
    }, undefined, () => { if (active) onContextLost(); });
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onContextLost);
    return () => {
      active = false;
      source.dispose();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      cover.dispose();
      index.dispose();
    };
  }, [gl, onContextLost, cover, index, invalidate, onReady]);

  useFrame(({ camera, size }) => {
    if (!folio.current || !hinge.current || !(camera instanceof PerspectiveCamera)) return;
    const p = motion.current.value;
    const turn = smooth((p - .17) / .49);
    const push = smooth((p - .61) / .31);
    const settle = smooth(p / .78);
    const aspect = size.width / size.height;
    const scale = Math.min(1.12, aspect * .625);
    const width = size.width;
    const height = size.height;
    const expand = 1 + (Math.max(1, width / 1440, height / 900) - .99) * push;
    const board = folio.current;
    board.scale.setScalar(scale * expand);
    board.rotation.set(-.68 * (1 - settle), .11 * (1 - settle), -.32 * (1 - settle));
    board.position.set(aspect * 1.02 * (1 - push), -.06 * (1 - push), 0);
    hinge.current.rotation.y = -turn * Math.PI;
    // The index occupies 3.2 by 2 scene units. Cancel the board expansion
    // in UV space so the printed type reaches 1 CSS pixel per texture pixel.
    const gutter = Math.max(Math.min(width * .052, 80), (width - 1286) / 2);
    index.repeat.set(expand, expand);
    index.offset.set((1 - expand) / 2 + push * ((width - 1440) / 2 + 77 - gutter) / 1440,
      (1 - expand) / 2 + push * (900 - height) / 1800);
    const distance = height * scale / (900 * Math.tan(camera.fov * Math.PI / 360));
    camera.position.z = 7 + (distance - 7) * push;
  });

  return (
    <group ref={folio}>
      <RoundedBox args={[3.38, 2.14, .065]} position={[0, 0, -.19]} radius={.022}>
        <meshStandardMaterial color="#363735" />
      </RoundedBox>
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[0, 0, -.151 + i * .013]}>
          <boxGeometry args={[3.23 + (i % 3) * .006, 2.02, .012]} />
          <meshStandardMaterial color={i % 4 ? "#c7c4b6" : "#898679"} />
        </mesh>
      ))}
      {[.48, -.04].map((y, i) => (
        <RoundedBox key={y} position={[1.69, y, -.04 - i * .06]} args={[.39, .44, .025]} radius={.01}>
          <meshStandardMaterial color={i ? "#e5dfc9" : "#cde883"} />
        </RoundedBox>
      ))}
      <mesh>
        <planeGeometry args={[3.2, 2]} />
        <meshBasicMaterial map={index} toneMapped={false} />
      </mesh>
      <group ref={hinge} position={[-1.68, 0, .04]}>
        <RoundedBox args={[3.36, 2.15, .07]} position={[1.68, 0, 0]} radius={.022}>
          <meshStandardMaterial color="#424343" metalness={.32} roughness={.48} />
        </RoundedBox>
        <mesh position={[1.68, 0, .036]}>
          <planeGeometry args={[3.33, 2.12]} />
          <meshStandardMaterial map={cover} roughness={.73} />
        </mesh>
        <mesh position={[.19, 0, .037]}>
          <boxGeometry args={[.016, 2.12, .004]} />
          <meshStandardMaterial color="#0e0d0c" />
        </mesh>
        {[-.88, .88].map(y => (
          <mesh key={y} position={[.09, y, .047]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[.032, .038, .021, 24]} />
            <meshStandardMaterial color="#ddd8bd" metalness={.6} roughness={.35} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function FolioScene(props: Props) {
  return (
    <Canvas camera={{ fov: 36, position: [0, 0, 7] }} dpr={[1, 1.5]} frameloop="demand"
      gl={{ alpha: true, antialias: true, powerPreference: "low-power", stencil: false }}>
      <ambientLight intensity={.7} />
      <directionalLight position={[-3, 5, 4]} intensity={2.7} color="#fff5e4" />
      <directionalLight position={[4, -3, 1]} intensity={1.25} color="#d8e5ff" />
      <Binding {...props} />
    </Canvas>
  );
}
