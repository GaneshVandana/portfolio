"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useInView } from "motion/react";
import {
  Component,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CanvasTexture,
  Group,
  InstancedMesh,
  Matrix4,
  MathUtils,
  SRGBColorSpace,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const vertexShader = `
varying vec2 p;
void main(){
 p=position.xy;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
// Route parallel copper tracks through 45-degree bends on each side of the die.
const fragmentShader = `
uniform float time;
varying vec2 p;
void main(){
 vec2 q=abs(p);
 if(q.x>q.y) q=q.yx;
 float offset=clamp(q.y-1.72,0.,.7);
 float lane=(q.x-offset*.78)*8.;
 float id=floor(lane);
 float seed=fract(sin(id*92.+sign(p.x)*37.+sign(p.y)*28.)*421.);
 float d=abs(fract(lane)-.5);
 float wire=1.-smoothstep(.025,.025+fwidth(lane),d);
 float end=2.45+seed*1.65;
 float node=length(vec2(d*.125,q.y-end));
 float wave=fract(time*.43+seed*3.+q.y*.24);
 float signal=pow(wave,9.);
 float intensity=.18+signal;
 float mask=step(0.,id)*step(id,11.)*(1.-smoothstep(2.55,4.08,length(p)));
 float light=wire*step(q.y,end)+exp(-d*6.)*signal+1.-smoothstep(.024,.045,node);
 gl_FragColor=vec4(mix(vec3(.85,.45,.14),vec3(1.,.81,.4),signal),light*mask*intensity);
}`;

function makeLid() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createLinearGradient(100, 0, 850, 1024);
  ["#191917", "#57554e", "#272622", "#111110"].forEach((c, i) =>
    gradient.addColorStop(i / 3, c),
  );
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 1024; i++) {
    ctx.fillStyle = "rgba(255,255,240," + 0.028 * Math.random() + ")";
    ctx.fillRect(0, i, 1024, 1);
  }
  ctx.strokeStyle = "#aaa599";
  ctx.lineWidth = 3;
  ctx.strokeRect(23, 23, 978, 978);
  ctx.fillStyle = "#ffae35";
  ctx.fill(new Path2D("M90 90H165L90 165Z"));
  ctx.fillStyle = "#fff8e6";
  ctx.fill(
    new Path2D(
      "M305 355L575 355L520 430L385 430L318 520L385 610H520L550 570H435L485 501H711L578 685H305L182 520Z M635 355H835L780 430H580Z",
    ),
  );
  ctx.font = "bold 40px monospace";
  ctx.fillText("GANESH   //   CORE 01", 95, 903);
  for (let i = 0; i < 36; i++)
    ctx.fillRect(735 + i * 6, 857, 1 + ((i * 7) % 4), 48);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function Pins() {
  const pins = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const matrix = new Matrix4();
    for (let i = 0; i < 96; i++) {
      const a = (Math.floor(i / 24) * Math.PI) / 2;
      const x = ((i % 24) - 11.5) * 0.125;
      matrix
        .makeRotationY(a)
        .setPosition(
          x * Math.cos(a) + 1.6 * Math.sin(a),
          0.13,
          1.6 * Math.cos(a) - x * Math.sin(a),
        );
      pins.current!.setMatrixAt(i, matrix);
    }
    pins.current!.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={pins} args={[undefined, undefined, 96]}>
      <boxGeometry args={[0.061, 0.082, 0.45]} />
      <meshStandardMaterial color="#e9a74b" metalness={0.46} roughness={0.28} />
    </instancedMesh>
  );
}

function Plate({
  width,
  height,
  y,
  color,
}: {
  width: number;
  height: number;
  y: number;
  color: string;
}) {
  const geometry = useMemo(
    () => new RoundedBoxGeometry(width, height, width, 3, 0.048),
    [width, height],
  );
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry} position-y={y}>
      <meshStandardMaterial color={color} metalness={0.55} roughness={0.32} />
    </mesh>
  );
}

function Processor({ playing }: { playing: boolean }) {
  const rig = useRef<Group>(null),
    lid = useRef<Group>(null);
  const label = useMemo(makeLid, []);
  useEffect(() => () => label.dispose(), [label]);
  const uniforms = useMemo(() => ({ time: { value: 0 } }), []);
  useFrame(({ pointer }, delta) => {
    if (!playing || !rig.current || !lid.current) return;
    const dt = Math.min(delta, 0.06);
    const t = (uniforms.time.value += dt);
    const scroll = Math.min(1, window.scrollY / window.innerHeight);
    const rotation = rig.current.rotation;
    rotation.x = MathUtils.damp(
      rotation.x,
      0.77 + pointer.y * 0.19 + 0.08 * Math.sin(t * 0.47) - scroll * 0.33,
      4,
      dt,
    );
    rotation.y = MathUtils.damp(
      rotation.y,
      -0.66 + pointer.x * 0.35 + 0.16 * Math.sin(t * 0.41) + scroll * 0.85,
      4,
      dt,
    );
    lid.current.position.y = MathUtils.damp(
      lid.current.position.y,
      0.12 + 0.32 * Math.pow(0.5 - 0.5 * Math.cos(t * 1.08), 3) + scroll * 0.84,
      6,
      dt,
    );
  });
  return (
    <>
      <ambientLight intensity={1.25} />
      <directionalLight position={[-3, 5, 2]} intensity={3.6} />
      <directionalLight position={[4, 2, -4]} intensity={5} color="#ffbd68" />
      <group ref={rig} rotation={[0.77, -0.66, 0]} position-y={-0.2}>
        <mesh rotation-x={-Math.PI / 2}>
          <planeGeometry args={[8.2, 8.2]} />
          <shaderMaterial
            transparent
            depthWrite={false}
            uniforms={uniforms}
            vertexShader={vertexShader}
            fragmentShader={fragmentShader}
          />
        </mesh>
        <Pins />
        <Plate width={3.22} height={0.23} y={0.15} color="#302f2a" />
        <Plate width={3.07} height={0.12} y={0.3} color="#625950" />
        <mesh position-y={0.39}>
          <boxGeometry args={[2.91, 0.11, 2.91]} />
          <meshBasicMaterial color="#ff990a" toneMapped={false} />
        </mesh>
        <pointLight
          position={[0, 0.56, 1.43]}
          intensity={1.7}
          color="#ff7700"
          distance={2}
        />
        <group ref={lid} position-y={0.12}>
          <Plate width={3.02} height={0.25} y={0.46} color="#827f76" />
          <Plate width={2.86} height={0.13} y={0.62} color="#c3c1b8" />
          <mesh rotation-x={-Math.PI / 2} position-y={0.687}>
            <planeGeometry args={[2.76, 2.76]} />
            <meshBasicMaterial map={label} toneMapped={false} />
          </mesh>
        </group>
      </group>
    </>
  );
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

function SculptureFallback() {
  return (
    <div className="sculpture-fallback" aria-hidden>
      <svg viewBox="0 0 320 320">
        <rect
          x="36"
          y="36"
          width="248"
          height="248"
          rx="22"
          fill="#1b1c19"
          stroke="#766142"
          strokeWidth="2"
        />
        <rect
          x="58"
          y="58"
          width="204"
          height="204"
          rx="14"
          fill="#262723"
          stroke="#ffae3580"
          strokeWidth="1.5"
        />
        <path
          transform="translate(75 94) scale(0.17)"
          fill="#ffae35"
          d="M305 355L575 355L520 430L385 430L318 520L385 610H520L550 570H435L485 501H711L578 685H305L182 520Z M635 355H835L780 430H580Z"
        />
      </svg>
    </div>
  );
}

class SculptureErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function Sculpture({ playing }: { playing: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const visible = useInView(host);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    setWebglReady(supportsWebGL());
  }, []);

  return (
    <div ref={host} className="sculpture" aria-hidden>
      {webglReady ? (
        <SculptureErrorBoundary fallback={<SculptureFallback />}>
          <Canvas
            camera={{ position: [0, 0, 14], fov: 31 }}
            dpr={[1, 1.6]}
            frameloop={visible && playing ? "always" : "demand"}
          >
            <Processor playing={playing} />
          </Canvas>
        </SculptureErrorBoundary>
      ) : (
        <SculptureFallback />
      )}
    </div>
  );
}
