"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

interface HeroScene3DProps {
  imageUrl: string;
  isCutout: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  dragYaw: React.MutableRefObject<number>;
  scrollProgress: React.MutableRefObject<number>;
  carKey: string;
}

/**
 * Custom metallic-sheen studio cutout shader for seamless white-background
 * Indian vehicle renders inside Three.js WebGL with zero box artifacts.
 */
const HERO_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    // Gentle 3D curved wrap so the vehicle catches perspective depth when orbiting
    float curve = (uv.x - 0.5) * (uv.x - 0.5) * 0.22;
    pos.z -= curve;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const HERO_FRAG = `
  uniform sampler2D uMap;
  uniform float uSheenX;
  uniform float uSheenStrength;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    vec3 col = clamp((tex.rgb - 0.015) * 1.045, 0.0, 1.0);
    float bodyMask = 1.0 - smoothstep(0.86, 0.985, dot(col, vec3(0.333)));
    vec3 richBody = pow(col, vec3(1.16));
    col = mix(col, richBody, bodyMask);

    float band = smoothstep(0.22, 0.0, abs(vUv.x - uSheenX));
    col = clamp(col + band * uSheenStrength * bodyMask * vec3(0.95, 0.98, 1.0), 0.0, 1.0);

    float feather = smoothstep(0.0, 0.05, vUv.x) * smoothstep(1.0, 0.95, vUv.x)
                  * smoothstep(0.0, 0.06, vUv.y) * smoothstep(1.0, 0.94, vUv.y);
    vec3 finalRgb = mix(vec3(1.0), col, feather * uOpacity);
    gl_FragColor = vec4(finalRgb, 1.0);
  }
`;

function useSoftShadowTexture() {
  return useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(
        size / 2,
        size / 2,
        size * 0.05,
        size / 2,
        size / 2,
        size * 0.48
      );
      grad.addColorStop(0, "rgba(16, 23, 34, 0.24)");
      grad.addColorStop(0.45, "rgba(16, 23, 34, 0.11)");
      grad.addColorStop(1, "rgba(16, 23, 34, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);
}

const ROUNDED_CARD_FRAG = `
  uniform sampler2D uMap;
  uniform float uRadius;
  uniform float uAspect;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    vec2 b = vec2(uAspect * 0.5, 0.5) - uRadius;
    vec2 d = abs(p) - b;
    float dist = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - uRadius;
    float alpha = 1.0 - smoothstep(-0.004, 0.004, dist);
    if (alpha < 0.01) discard;
    vec4 tex = texture2D(uMap, vUv);
    gl_FragColor = vec4(tex.rgb, alpha);
  }
`;

function VehicleStageMesh({
  imageUrl,
  isCutout,
  pointer,
  dragYaw,
  scrollProgress,
}: Omit<HeroScene3DProps, "carKey">) {
  const texture = useLoader(THREE.TextureLoader, imageUrl, (loader) => {
    loader.setCrossOrigin("anonymous");
  });
  const shadowTexture = useSoftShadowTexture();
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const enterRef = useRef(0);

  useEffect(() => {
    enterRef.current = 0;
  }, [imageUrl]);

  const uniforms = useMemo(
    () => ({
      uMap: { value: texture },
      uSheenX: { value: 0.5 },
      uSheenStrength: { value: 0.09 },
      uOpacity: { value: 1.0 },
    }),
    [texture]
  );

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    const px = pointer.current.x;
    const py = pointer.current.y;
    const sp = scrollProgress.current;

    enterRef.current = Math.min(1, enterRef.current + dt * 1.15);
    const eased = 1 - Math.pow(1 - enterRef.current, 4);
    const driveOffsetX = (1 - eased) * 2.8;
    const suspensionPitch = (1 - eased) * -0.045;

    if (groupRef.current) {
      const baseX = isCutout ? 0.42 : 0.9;
      const baseY = isCutout ? -0.22 : 0.02;

      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        baseX + driveOffsetX + px * 0.22 + sp * 1.8,
        0.09
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        baseY + Math.sin(t * 1.2) * 0.025 + py * 0.08 + sp * 0.35,
        0.09
      );
      groupRef.current.position.z = THREE.MathUtils.lerp(
        groupRef.current.position.z,
        0.35 + sp * 0.55,
        0.08
      );

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        dragYaw.current + px * 0.19 - sp * 0.28,
        0.08
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -py * 0.075 + sp * 0.08,
        0.08
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        suspensionPitch,
        0.1
      );
    }

    if (isCutout && meshRef.current) {
      const mat = meshRef.current.material as THREE.ShaderMaterial;
      if (mat.uniforms?.uSheenX) {
        mat.uniforms.uSheenX.value = 0.5 + px * 0.35 + Math.sin(t * 0.6) * 0.08;
        mat.uniforms.uOpacity.value = 1.0;
      }
    }

    if (shadowRef.current) {
      shadowRef.current.scale.x = 1 + Math.abs(dragYaw.current) * 0.15;
    }
  });

  if (!isCutout) {
    return (
      <group ref={groupRef} renderOrder={4}>
        {/* Soft ambient shadow behind floating 3D showroom card */}
        <mesh position={[0.18, -1.62, -0.15]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
          <planeGeometry args={[5.4, 1.9]} />
          <meshBasicMaterial map={shadowTexture} transparent depthWrite={false} opacity={0.85} />
        </mesh>
        <mesh ref={meshRef} position={[0.1, 0.0, 0.1]} renderOrder={5}>
          <planeGeometry args={[4.85, 2.73, 32, 1]} />
          <shaderMaterial
            uniforms={{
              uMap: { value: texture },
              uRadius: { value: 0.065 },
              uAspect: { value: 4.85 / 2.73 },
            }}
            vertexShader={HERO_VERT}
            fragmentShader={ROUNDED_CARD_FRAG}
            transparent
          />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={groupRef} renderOrder={4}>
      <mesh
        ref={shadowRef}
        position={[0.78, -1.03, -0.05]}
        rotation={[-Math.PI / 2, 0, 0]}
        renderOrder={2}
      >
        <planeGeometry args={[5.2, 1.85]} />
        <meshBasicMaterial map={shadowTexture} transparent depthWrite={false} opacity={0.9} />
      </mesh>

      <mesh
        ref={meshRef}
        scale={[1.08, 1.08, 1]}
        renderOrder={5}
      >
        <planeGeometry args={[7.4, 4.16, 48, 1]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={HERO_VERT}
          fragmentShader={HERO_FRAG}
          blending={THREE.MultiplyBlending}
          premultipliedAlpha
          transparent
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function ShowroomEnvironment({
  pointer,
  dragYaw,
  scrollProgress,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  dragYaw: React.MutableRefObject<number>;
  scrollProgress: React.MutableRefObject<number>;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const markerRef = useRef<THREE.Group>(null);
  const dotsRef = useRef<THREE.Points>(null);

  const nodes = useMemo(
    () => [
      { x: -0.95, y: 1.55, z: -0.9, r: 0.08 },
      { x: 0.42, y: 2.02, z: -1.05, r: 0.09 },
      { x: 1.88, y: 1.48, z: -0.95, r: 0.072 },
      { x: -0.22, y: 0.96, z: -1.15, r: 0.06 },
      { x: 2.48, y: 0.85, z: -1.0, r: 0.074 },
      { x: -1.55, y: 0.72, z: -1.15, r: 0.056 },
      { x: 1.25, y: 1.08, z: -1.08, r: 0.052 },
    ],
    []
  );

  const routeGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector3(-2.6, 2.25, -1.25),
      new THREE.Vector3(3.2, 0.25, -1.25),
      new THREE.Vector3(-1.85, 0.05, -1.25),
      new THREE.Vector3(2.65, 2.48, -1.25),
      new THREE.Vector3(-0.95, 1.55, -0.95),
      new THREE.Vector3(0.42, 2.02, -1.05),
      new THREE.Vector3(0.42, 2.02, -1.05),
      new THREE.Vector3(1.88, 1.48, -0.95),
      new THREE.Vector3(-0.22, 0.96, -1.15),
      new THREE.Vector3(1.25, 1.08, -1.08),
      new THREE.Vector3(1.25, 1.08, -1.08),
      new THREE.Vector3(2.48, 0.85, -1.0),
    ];
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  const particleGeo = useMemo(() => {
    const count = 48;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.sin(i * 12.9898) * 43758.5453;
      const b = Math.sin(i * 78.233) * 43758.5453;
      const c = Math.sin(i * 39.425) * 43758.5453;
      arr[i * 3] = (a - Math.floor(a)) * 6.8 - 2.6;
      arr[i * 3 + 1] = (b - Math.floor(b)) * 4.4 - 1.4;
      arr[i * 3 + 2] = (c - Math.floor(c)) * 2.0 - 2.1;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const px = pointer.current.x;
    const py = pointer.current.y;
    const sp = scrollProgress.current;

    if (rigRef.current) {
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        dragYaw.current * 0.4 + px * 0.18 + sp * 0.35,
        0.06
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        -py * 0.1 + sp * 0.12,
        0.06
      );
      rigRef.current.position.y = THREE.MathUtils.lerp(
        rigRef.current.position.y,
        0.08 - sp * 0.5,
        0.06
      );
    }

    if (ringARef.current) ringARef.current.rotation.z = t * 0.08;
    if (ringBRef.current) ringBRef.current.rotation.z = -t * 0.05;
    if (ringCRef.current) ringCRef.current.rotation.z = t * 0.035;

    if (pulseRef.current) {
      const cycle = (t * 0.45) % 1;
      const s = 0.65 + cycle * 2.4;
      pulseRef.current.scale.set(s, s, 1);
      const mat = pulseRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - cycle) * 0.28;
    }

    if (markerRef.current) {
      markerRef.current.position.y = 1.05 + Math.sin(t * 1.55) * 0.05;
      markerRef.current.position.x = -0.08 + Math.cos(t * 0.9) * 0.03;
      markerRef.current.rotation.y = t * 0.55 + px * 0.45;
      markerRef.current.rotation.z = Math.PI * 0.22 + Math.sin(t * 0.8) * 0.04;
    }

    if (dotsRef.current) {
      dotsRef.current.rotation.y = t * 0.02;
    }
  });

  return (
    <group ref={rigRef} renderOrder={1}>
      {/* Concentric thin orbital radar rings in finalized brand colours */}
      <mesh ref={ringARef} position={[0.65, 1.0, -1.4]}>
        <ringGeometry args={[1.48, 1.505, 128]} />
        <meshBasicMaterial color="#087FE5" transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ringBRef} position={[0.65, 1.0, -1.55]}>
        <ringGeometry args={[2.38, 2.4, 128]} />
        <meshBasicMaterial color="#00B9F2" transparent opacity={0.14} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ringCRef} position={[0.65, 1.0, -1.7]}>
        <ringGeometry args={[3.25, 3.268, 128]} />
        <meshBasicMaterial color="#101722" transparent opacity={0.08} side={THREE.DoubleSide} />
      </mesh>

      {/* Live radar signal pulse ripple in Accent Orange */}
      <mesh ref={pulseRef} position={[0.42, 2.02, -1.05]}>
        <ringGeometry args={[0.16, 0.185, 64]} />
        <meshBasicMaterial color="#F5A000" transparent opacity={0.28} side={THREE.DoubleSide} />
      </mesh>

      {/* Crisp geometric route lines */}
      <lineSegments geometry={routeGeometry}>
        <lineBasicMaterial color="#087FE5" transparent opacity={0.14} />
      </lineSegments>

      {/* Hollow orbital location rings */}
      {nodes.map((d, i) => (
        <group key={i} position={[d.x, d.y, d.z]}>
          <mesh>
            <ringGeometry args={[d.r * 1.15, d.r * 1.5, 28]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? "#087FE5" : "#F5A000"}
              transparent
              opacity={0.26}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh>
            <circleGeometry args={[d.r * 0.48, 16]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? "#00B9F2" : "#F5A000"}
              transparent
              opacity={0.22}
            />
          </mesh>
        </group>
      ))}

      {/* Subtle ambient depth particles */}
      <points ref={dotsRef} geometry={particleGeo}>
        <pointsMaterial color="#087FE5" size={0.028} transparent opacity={0.18} sizeAttenuation />
      </points>

      {/* Subtle floating metallic GPS navigation cursor marker in Accent Orange */}
      <group ref={markerRef} position={[-0.08, 1.05, 0.25]} renderOrder={6}>
        <mesh>
          <coneGeometry args={[0.075, 0.17, 3]} />
          <meshStandardMaterial color="#F5A000" roughness={0.25} metalness={0.45} />
        </mesh>
      </group>
    </group>
  );
}

export function HeroScene3D({
  imageUrl,
  isCutout,
  pointer,
  dragYaw,
  scrollProgress,
  carKey,
}: HeroScene3DProps) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <Canvas
        camera={{ position: [0.25, 0.15, 6.2], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
        onCreated={({ gl }) => {
          gl.setClearColor("#FFFFFF", 1);
        }}
      >
        <color attach="background" args={["#FFFFFF"]} />
        <ambientLight intensity={1.4} />
        <directionalLight position={[4, 6, 5]} intensity={1.9} />
        <directionalLight position={[-4, 2, 3]} intensity={0.85} />

        <ShowroomEnvironment
          pointer={pointer}
          dragYaw={dragYaw}
          scrollProgress={scrollProgress}
        />

        <Suspense fallback={null}>
          <VehicleStageMesh
            key={carKey}
            imageUrl={imageUrl}
            isCutout={isCutout}
            pointer={pointer}
            dragYaw={dragYaw}
            scrollProgress={scrollProgress}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
