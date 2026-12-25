"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const levels = [
  0.9, 1.3, 1.1, 1.55, 1.9, 1.35, 1.48, 1.05, 0.83, 1.25, 1.6, 1.53, 2, 2.5,
  2.22, 2.58, 2.1, 2.35, 2.85, 3.25, 3, 3.55, 3.15, 3.68, 4.15,
];
const vertexShader = `
varying vec2 face;
varying vec3 side;
void main(){
 face=uv;
 side=normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const fragmentShader = `
varying vec2 face;
varying vec3 side;
uniform float blend;
uniform float seed;
void main(){
 vec2 cell=face*vec2(6.,24.);
 float windows=step(.57,fract(cell.x))*step(.49,fract(cell.y));
 float light=step(.68,fract(sin(dot(floor(cell),vec2(12.98,78.2))+seed)*43758.545));
 vec3 facade=vec3(.035,.065,.115)+vec3(.07,.08,.12)*face.y;
 facade+=windows*light*vec3(.94,.44,.13);
 vec3 bar=mix(vec3(.04,.07,.11),vec3(.85,.32,.08),pow(face.y,2.));
 gl_FragColor=vec4(mix(facade,bar,blend)*(.64+.36*abs(side.z)),1.);
}`;
function City() {
  const { gl, invalidate, viewport, camera } = useThree();
  const group = useRef<THREE.Group>(null);
  const progress = useRef(0);
  const pointer = useRef(0);
  const line = useMemo(() => {
    const points = levels.map(
      (height, i) => new THREE.Vector3((i - 12) * 0.42, height, 0.049),
    );
    return new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({ color: "#ffac58", transparent: true }),
    );
  }, []);
  useEffect(() => {
    const track = gl.domElement.closest(".track")!;
    function update() {
      const rect = track.getBoundingClientRect();
      progress.current = THREE.MathUtils.clamp(
        -rect.top / Math.max(1, rect.height - innerHeight),
        0,
        1,
      );
      invalidate();
    }
    function move(e: PointerEvent) {
      pointer.current = e.clientX / innerWidth - 0.5;
      invalidate();
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pointermove", move);
    };
  }, [gl, invalidate]);
  useFrame(() => {
    if (!group.current) return;
    const t = THREE.MathUtils.smoothstep(progress.current, 0.28, 0.9);
    const scale = Math.min(viewport.width / 11.5, viewport.height / 6.5);
    const skyline = group.current;
    skyline.scale.setScalar(scale);
    skyline.position.y = -viewport.height * 0.49 + viewport.height * 0.016;
    camera.position.x = (1 - t) * (pointer.current * 0.7 + 0.9);
    camera.lookAt(0, 0, 0);
    levels.forEach((h, i) => {
      const mesh = skyline.children[i] as THREE.Mesh<
        THREE.BoxGeometry,
        THREE.ShaderMaterial
      >;
      const depth = Math.sin(i * 17) * 1.25;
      mesh.position.set((i - 12) * 0.42, h / 2, depth * (1 - t));
      mesh.scale.set(0.38 - 0.28 * t, h, 0.38 - 0.29 * t);
      mesh.rotation.y = (1 - t) * (0.35 + depth * 0.5);
      mesh.material.uniforms.blend.value = t;
    });
    line.geometry.setDrawRange(
      0,
      Math.floor(25 * THREE.MathUtils.smoothstep(t, 0.4, 0.97)),
    );
    line.material.opacity = t;
  });
  return (
    <group ref={group}>
      {levels.map((_, i) => (
        <mesh key={i}>
          <boxGeometry />
          <shaderMaterial
            vertexShader={vertexShader}
            fragmentShader={fragmentShader}
            uniforms={{ seed: { value: i + 1 }, blend: { value: 0 } }}
          />
        </mesh>
      ))}
      <primitive object={line} />
    </group>
  );
}
export default function Skyline() {
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    setSupported(!!document.createElement("canvas").getContext("webgl2"));
  }, []);
  if (!supported) return null;
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8], fov: 45 }}
    >
      <City />
    </Canvas>
  );
}
