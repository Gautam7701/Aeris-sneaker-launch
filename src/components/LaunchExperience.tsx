"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line, RoundedBox, Stars } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { FormEvent, ReactNode, Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

const motionState = {
  story: 0,
  tunnel: 0,
  final: 0,
  mouseX: 0,
  mouseY: 0,
};

const features = [
  "Carbon grip sole",
  "Airflow knit mesh",
  "Zero-gravity cushioning",
  "Adaptive ankle support",
  "Ultra-light speed frame",
];

const products = [
  ["AERIS X1 Ghost", "$420", "WHITE / CYAN", "Carbon plated sole, 148g frame"],
  ["AERIS X1 Volt", "$460", "BLUE / ICE", "Reactive foam, neon traction"],
  ["AERIS X1 Eclipse", "$510", "BLACK / SILVER", "Night shell, adaptive collar"],
];

function ThreeSneaker() {
  const rig = useRef<THREE.Group>(null);
  const sole = useRef<THREE.Group>(null);
  const upper = useRef<THREE.Group>(null);
  const collar = useRef<THREE.Group>(null);
  const laces = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const split = Math.max(0, (motionState.story - 0.68) / 0.32);

    if (!rig.current) return;
    rig.current.rotation.y = -0.72 + motionState.story * Math.PI * 1.35 + motionState.mouseX * 0.18;
    rig.current.rotation.x = -0.06 + motionState.mouseY * 0.1;
    rig.current.position.y = Math.sin(t * 0.9) * 0.08 - motionState.final * 0.18;
    rig.current.position.z = motionState.tunnel * 1.2 - motionState.story * 0.45;
    rig.current.scale.setScalar(1.1 + motionState.final * 0.22);

    if (sole.current) sole.current.position.y = -0.38 - split * 0.62;
    if (upper.current) upper.current.position.y = split * 0.34;
    if (collar.current) collar.current.position.set(-0.66 - split * 0.38, 0.44 + split * 0.5, 0);
    if (laces.current) laces.current.position.y = 0.18 + split * 0.72;
  });

  return (
    <Float speed={1} floatIntensity={0.25} rotationIntensity={0.08}>
      <group ref={rig} rotation={[0, -0.72, 0]}>
        {/* Replace this placeholder with a real sneaker GLB using useGLTF when you have the final product model. */}
        <group ref={sole} position={[0.08, -0.38, 0]}>
          <RoundedBox args={[2.7, 0.28, 0.78]} radius={0.14} smoothness={6}>
            <meshStandardMaterial color="#f3fbff" roughness={0.22} metalness={0.28} emissive="#0bb8d5" emissiveIntensity={0.08} />
          </RoundedBox>
          <RoundedBox args={[2.35, 0.13, 0.88]} radius={0.08} smoothness={5} position={[0.1, -0.2, 0]}>
            <meshStandardMaterial color="#071018" roughness={0.35} metalness={0.6} emissive="#00e5ff" emissiveIntensity={0.18} />
          </RoundedBox>
          {[-0.72, -0.25, 0.22, 0.72].map((x) => (
            <RoundedBox key={x} args={[0.32, 0.05, 0.08]} radius={0.03} smoothness={3} position={[x, -0.3, 0.46]}>
              <meshBasicMaterial color="#00e5ff" />
            </RoundedBox>
          ))}
        </group>

        <group ref={upper}>
          <mesh position={[0.02, 0.02, 0]} scale={[1.72, 0.58, 0.55]} rotation={[0, 0, -0.05]}>
            <sphereGeometry args={[0.72, 48, 24]} />
            <meshStandardMaterial color="#dce8ef" roughness={0.18} metalness={0.38} emissive="#102833" emissiveIntensity={0.25} />
          </mesh>
          <mesh position={[0.82, -0.03, 0]} scale={[0.62, 0.34, 0.55]}>
            <sphereGeometry args={[0.68, 40, 20]} />
            <meshStandardMaterial color="#f8fdff" roughness={0.16} metalness={0.34} emissive="#00e5ff" emissiveIntensity={0.08} />
          </mesh>
          <RoundedBox args={[1.35, 0.05, 0.07]} radius={0.03} smoothness={4} position={[0.04, 0.1, 0.44]} rotation={[0, 0, -0.08]}>
            <meshBasicMaterial color="#00e5ff" />
          </RoundedBox>
        </group>

        <group ref={collar} position={[-0.66, 0.44, 0]}>
          <mesh scale={[0.72, 0.42, 0.56]} rotation={[0.08, 0, -0.18]}>
            <torusGeometry args={[0.45, 0.12, 16, 48, Math.PI * 1.45]} />
            <meshStandardMaterial color="#f9feff" roughness={0.22} metalness={0.3} emissive="#00e5ff" emissiveIntensity={0.12} />
          </mesh>
        </group>

        <group ref={laces} position={[0.06, 0.18, 0]}>
          {[-0.48, -0.26, -0.04, 0.18, 0.4].map((x) => (
            <RoundedBox key={x} args={[0.46, 0.035, 0.04]} radius={0.02} smoothness={3} position={[x, 0.03, 0.5]} rotation={[0.34, 0, 0.62]}>
              <meshStandardMaterial color="#ffffff" emissive="#00e5ff" emissiveIntensity={0.28} />
            </RoundedBox>
          ))}
        </group>
      </group>
    </Float>
  );
}

function SceneCamera() {
  const { camera } = useThree();

  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, motionState.mouseX * 0.28 + motionState.story * 0.25, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, motionState.mouseY * 0.18 + 0.16, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 4.3 - motionState.story * 1.1 - motionState.tunnel * 1.05 - motionState.final * 0.8, 0.055);
    camera.lookAt(0, -0.05, 0);
  });

  return null;
}

function NeonTunnel() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.children.forEach((child, index) => {
      child.position.z = ((-index * 1.35 + clock.elapsedTime * 4.5) % 18) - 9;
      child.rotation.z = clock.elapsedTime * 0.24 + index * 0.2;
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: 16 }).map((_, index) => (
        <mesh key={index} rotation={[Math.PI / 2, 0, 0]} visible={motionState.tunnel > 0.04}>
          <torusGeometry args={[2.05 + Math.sin(index) * 0.18, 0.012, 8, 72]} />
          <meshBasicMaterial color={index % 2 ? "#1b61ff" : "#00e5ff"} transparent opacity={0.2 + motionState.tunnel * 0.3} />
        </mesh>
      ))}
    </group>
  );
}

function FeatureLines() {
  const lines = useMemo(
    () => [
      [[-1.55, 0.84, 0.05], [-0.48, 0.24, 0.36]],
      [[1.55, 0.55, 0.05], [0.48, 0.12, 0.4]],
      [[-1.56, -0.48, 0.05], [-0.44, -0.46, 0.36]],
      [[1.52, -0.26, 0.05], [-0.64, 0.46, 0.16]],
      [[0.12, 1.24, 0.05], [0.76, -0.24, 0.25]],
    ] as [number, number, number][][],
    [],
  );

  return (
    <group visible={motionState.story > 0.38}>
      {lines.map((line, index) => (
        <Line key={index} points={line} color="#9ff7ff" lineWidth={1} transparent opacity={0.26 + motionState.story * 0.38} />
      ))}
    </group>
  );
}

function ProductScene() {
  return (
    <Canvas
      className="pointer-events-none !fixed inset-0 z-0 opacity-90"
      camera={{ position: [0, 0.16, 4.3], fov: 36 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <color attach="background" args={["#030407"]} />
        <fog attach="fog" args={["#030407", 4, 9]} />
        <ambientLight intensity={0.42} />
        <spotLight position={[0, 4, 3]} intensity={4.5} angle={0.5} penumbra={1} color="#ffffff" />
        <pointLight position={[-3, 1.3, 2]} intensity={2.8} color="#00e5ff" />
        <pointLight position={[3, -0.2, 2.2]} intensity={2.2} color="#1b61ff" />
        <Stars radius={30} depth={18} count={450} factor={2.2} saturation={0} fade speed={0.2} />
        <gridHelper args={[28, 46, "#00e5ff", "#12394a"]} position={[0, -1.42, -0.8]} />
        <NeonTunnel />
        <FeatureLines />
        <ThreeSneaker />
        <SceneCamera />
      </Suspense>
    </Canvas>
  );
}

function SneakerSilhouette({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`shoe-visual ${compact ? "shoe-visual--compact" : ""}`} aria-hidden="true">
      <div className="shoe-glow" />
      <div className="shoe-sole" />
      <div className="shoe-midsole" />
      <div className="shoe-upper" />
      <div className="shoe-toe" />
      <div className="shoe-collar" />
      <div className="shoe-tongue" />
      <div className="shoe-laces">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="shoe-vents">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 260, damping: 34 });
  const sy = useSpring(y, { stiffness: 260, damping: 34 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX - 18);
      y.set(event.clientY - 18);
      motionState.mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      motionState.mouseY = (event.clientY / window.innerHeight - 0.5) * -2;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <>
      <motion.div style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-9 w-9 rounded-full border border-cyan-200/70 shadow-[0_0_34px_rgba(0,229,255,.55)] md:block" />
      <motion.div style={{ x, y }} className="pointer-events-none fixed left-3 top-3 z-[91] hidden h-3 w-3 rounded-full bg-cyan-100 shadow-[0_0_30px_rgba(0,229,255,.9)] md:block" />
    </>
  );
}

function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1, pointerEvents: done ? "none" : "auto" }}
      transition={{ duration: 0.55, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] grid place-items-center bg-black"
    >
      <div className="relative grid place-items-center">
        <div className="absolute h-36 w-36 rounded-full border border-cyan-200/20 border-t-cyan-100 shadow-neon animate-spin" />
        <div className="font-display text-3xl font-black tracking-[0.46em] text-white">AERIS</div>
      </div>
    </motion.div>
  );
}

function MagneticButton({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      gsap.to(el, {
        x: (event.clientX - rect.left - rect.width / 2) * 0.16,
        y: (event.clientY - rect.top - rect.height / 2) * 0.24,
        duration: 0.35,
        ease: "power3.out",
      });
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, .5)" });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <button
      ref={ref}
      className={`magnetic inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full border px-5 text-center text-[0.72rem] font-black uppercase leading-none tracking-[0.16em] ${className}`}
    >
      {children}
    </button>
  );
}

function Hero() {
  return (
    <section className="relative z-20 min-h-screen overflow-hidden px-5 pt-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between border-b border-white/10 pb-5 text-xs uppercase tracking-[0.28em] text-cyan-100/80">
        <span className="font-display text-lg font-black tracking-[0.42em] text-white">AERIS</span>
        <span>001 Drop</span>
      </nav>

      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }} className="max-w-3xl">
          <p className="mb-6 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.28em] text-cyan-100">
            Luxury speed system
          </p>
          <h1 className="hero-title font-display text-[clamp(3.4rem,9vw,8.8rem)] font-black uppercase leading-[0.82] text-white">
            Engineered for impossible speed
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-200">
            A futuristic luxury sneaker built from carbon grip, adaptive knit, and zero-gravity cushioning. The shoe is the product film.
          </p>
          <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
            <MagneticButton className="h-12 border-cyan-100 bg-cyan-200 px-6 text-black shadow-neon">Explore Drop</MagneticButton>
            <MagneticButton className="h-12 border-white/20 bg-white/10 px-6 text-white backdrop-blur-xl">View Technology</MagneticButton>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.25, duration: 1 }} className="hero-stage">
          <div className="hero-badge hero-badge--top">Carbon sole</div>
          <SneakerSilhouette />
          <div className="hero-badge hero-badge--bottom">Zero-gravity foam</div>
        </motion.div>
      </div>
    </section>
  );
}

function StoryScenes() {
  return (
    <section className="story-pin relative z-20 min-h-[360vh]">
      <div className="sticky top-0 flex h-screen items-center px-5">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="story-copy rounded-[2rem] border border-white/10 bg-black/60 p-7 shadow-[0_0_90px_rgba(0,229,255,.08)] backdrop-blur-xl md:p-10">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.38em] text-cyan-100">Scroll the shoe</p>
            <h2 className="story-title font-display text-4xl font-black uppercase leading-none text-white md:text-7xl">
              Orbit. Inspect. Break it open.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-200">
              The camera moves around the AERIS X1 like a product commercial: side profile, sole zoom, feature reveal, and exploded construction.
            </p>
          </div>

          <div className="relative min-h-[28rem]">
            <div className="feature-panel">
              {features.map((feature, index) => (
                <div key={feature} className="feature-label" style={{ transform: `translateX(${index % 2 ? 34 : 0}px)` }}>
                  <span>0{index + 1}</span>
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TunnelSection() {
  return (
    <section className="tunnel-section relative z-20 min-h-[240vh] px-5">
      <div className="sticky top-0 grid h-screen place-items-center">
        <div className="max-w-6xl text-center">
          {["Built for speed", "Designed for control", "Made to feel unreal"].map((line) => (
            <h2 key={line} className="tunnel-line font-display text-[clamp(3rem,9vw,9rem)] font-black uppercase leading-[0.9] text-white opacity-0">
              {line}
            </h2>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: string[]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(el, { rotateY: x * 12, rotateX: y * -10, duration: 0.35, ease: "power3.out" });
    };
    const leave = () => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.55, ease: "power3.out" });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <article ref={ref} className="collection-card group" style={{ transformStyle: "preserve-3d" }}>
      <div className="flex justify-between font-mono text-xs uppercase tracking-[0.25em] text-cyan-100/70">
        <span>0{index + 1}</span>
        <span>{product[2]}</span>
      </div>
      <div className="my-10 grid min-h-52 place-items-center transition duration-500 group-hover:scale-105">
        <SneakerSilhouette compact />
      </div>
      <h3 className="font-display text-3xl font-black uppercase text-white">{product[0]}</h3>
      <p className="mt-3 text-sm uppercase tracking-[0.18em] text-slate-300 opacity-80 transition group-hover:opacity-100">{product[3]}</p>
      <div className="mt-6 flex items-center justify-between">
        <span className="font-display text-3xl font-black text-cyan-100">{product[1]}</span>
        <MagneticButton className="border-cyan-100/40 bg-white/10 px-5 py-3 text-xs text-white">Add to Cart</MagneticButton>
      </div>
    </article>
  );
}

function Collection() {
  return (
    <section className="collection-section relative z-20 px-5 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display text-5xl font-black uppercase leading-none text-white md:text-8xl">The Drop</h2>
          <p className="max-w-md text-lg leading-7 text-slate-200">Three premium launch colorways. Each card keeps the shoe visible first, then reveals specs and price with hover depth.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3" style={{ perspective: "1200px" }}>
          {products.map((product, index) => (
            <ProductCard key={product[0]} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Technology() {
  return (
    <section className="relative z-20 px-5 py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="tech-title mb-12 max-w-4xl font-display text-5xl font-black uppercase leading-none text-white md:text-8xl">Technology you can see.</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature, index) => (
            <div key={feature} className="tech-card">
              <div className="tech-icon">{String(index + 1).padStart(2, "0")}</div>
              <h3 className="font-display text-2xl font-black uppercase text-white">{feature}</h3>
              <p className="mt-4 leading-7 text-slate-300">Cinematic product detail with glass depth, cyan edge light, and scroll reveal.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandStatement() {
  return (
    <section className="brand-section relative z-20 grid min-h-screen place-items-center overflow-hidden px-5">
      <div className="brand-backdrop" />
      <h2 className="brand-line relative max-w-6xl text-center font-display text-[clamp(4rem,12vw,12rem)] font-black uppercase leading-[0.82] text-white">
        We don&apos;t sell shoes. We design motion.
      </h2>
    </section>
  );
}

function FinalCTA() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="final-section relative z-20 grid min-h-screen place-items-center px-5 py-28">
      <div className="final-card">
        <SneakerSilhouette compact />
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.38em] text-cyan-100">Private launch access</p>
        <h2 className="mt-4 font-display text-[clamp(3.5rem,9vw,8rem)] font-black uppercase leading-[0.86] text-white">Step into the future.</h2>
        <form onSubmit={onSubmit} className="cta-form mx-auto mt-9 flex max-w-2xl flex-col gap-3 rounded-full border border-white/15 bg-black/70 p-2 backdrop-blur-xl sm:flex-row">
          <input required type="email" placeholder="Enter email for the drop" className="min-h-18 flex-1 rounded-full border border-white/10 bg-white/5 px-6 text-white outline-none placeholder:text-slate-500 focus:border-cyan-100" />
        <MagneticButton className="h-14 border-cyan-100 bg-cyan-200 px-6 text-black shadow-neon">{submitted ? "Access saved" : "Request access"}</MagneticButton>
        </form>
      </div>
    </section>
  );
}

function useAnimationRig() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.to(motionState, {
        story: 1,
        ease: "none",
        scrollTrigger: { trigger: ".story-pin", start: "top top", end: "bottom bottom", scrub: 0.75 },
      });

      gsap.fromTo(".story-title", { opacity: 0, y: 70, filter: "blur(14px)" }, { opacity: 1, y: 0, filter: "blur(0px)", scrollTrigger: { trigger: ".story-pin", start: "top 72%", end: "20% top", scrub: true } });

      gsap.fromTo(".feature-label", { opacity: 0, x: 60, filter: "blur(10px)" }, { opacity: 1, x: 0, filter: "blur(0px)", stagger: 0.12, scrollTrigger: { trigger: ".story-pin", start: "18% top", end: "70% top", scrub: true } });

      gsap.to(motionState, {
        tunnel: 1,
        ease: "none",
        scrollTrigger: { trigger: ".tunnel-section", start: "top bottom", end: "bottom top", scrub: true },
      });

      gsap.fromTo(".tunnel-line", { opacity: 0, y: 80, filter: "blur(14px)" }, { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.25, scrollTrigger: { trigger: ".tunnel-section", start: "top top", end: "bottom bottom", scrub: true } });

      gsap.fromTo(".collection-card", { opacity: 0, y: 80, rotateX: 12 }, { opacity: 1, y: 0, rotateX: 0, stagger: 0.12, scrollTrigger: { trigger: ".collection-section", start: "top 70%" } });

      gsap.fromTo(".tech-card", { opacity: 0, y: 70, filter: "blur(12px)" }, { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.1, scrollTrigger: { trigger: ".tech-title", start: "top 70%" } });

      gsap.fromTo(".brand-line", { opacity: 0, y: 120, filter: "blur(18px)" }, { opacity: 1, y: 0, filter: "blur(0px)", scrollTrigger: { trigger: ".brand-section", start: "top 70%", end: "center center", scrub: 0.5 } });

      gsap.to(motionState, {
        final: 1,
        ease: "none",
        scrollTrigger: { trigger: ".final-section", start: "top bottom", end: "bottom bottom", scrub: true },
      });
    });

    return () => {
      ctx.revert();
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);
}

export function LaunchExperience() {
  useAnimationRig();

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-void text-white">
      <ProductScene />
      <div className="scene-vignette" />
      <Preloader />
      <Cursor />
      <Hero />
      <StoryScenes />
      <TunnelSection />
      <Collection />
      <Technology />
      <BrandStatement />
      <FinalCTA />
    </main>
  );
}
