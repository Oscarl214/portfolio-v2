'use client';

import React, { useMemo, useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { WorkItem } from '@/app/data/work';

const CARD_W = 3.42;
const CARD_H = 2.08;
const CARD_SPACING = 3.82;

const VERTEX_SHADER = /* glsl */ `
  uniform float uOffset;
  uniform float uVelocity;
  uniform float uSpacing;
  uniform float uHover;
  varying vec2 vUv;
  varying float vWorldX;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float worldX = uOffset * uSpacing + pos.x;
    vWorldX = worldX;

    float curve = -(worldX * worldX) * 0.058;
    pos.z += curve;

    pos.z += sin(uv.x * 3.14159265) * abs(uVelocity) * 0.44;
    pos.y += sin(worldX * 0.42) * uVelocity * 0.09;

    pos.z += uHover * 0.14;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uHasTexture;
  uniform float uImageAspect;
  uniform float uPlaneAspect;
  uniform float uOffset;
  uniform float uVelocity;
  uniform float uHover;
  varying vec2 vUv;
  varying float vWorldX;

  vec2 coverUv(vec2 uv, float imgAspect, float planeAspect) {
    vec2 res = uv;
    if (imgAspect > planeAspect) {
      float scale = planeAspect / imgAspect;
      res.x = (uv.x - 0.5) * scale + 0.5;
    } else {
      float scale = imgAspect / planeAspect;
      res.y = (uv.y - 0.5) * scale + 0.5;
    }
    return res;
  }

  void main() {
    if (uHasTexture < 0.5) {
      gl_FragColor = vec4(0.10, 0.12, 0.10, 1.0);
      return;
    }

    vec2 zoomedUv = (vUv - 0.5) / (1.0 + uHover * 0.035) + 0.5;
    vec2 uv = coverUv(zoomedUv, uImageAspect, uPlaneAspect);

    float edgeFactor = smoothstep(0.35, 1.6, abs(uOffset));
    float chroma = clamp(edgeFactor * 0.011 + abs(uVelocity) * 0.016, 0.0, 0.028);

    float r = texture2D(uTexture, clamp(uv + vec2(chroma, 0.0), 0.002, 0.998)).r;
    float g = texture2D(uTexture, clamp(uv, 0.002, 0.998)).g;
    float b = texture2D(uTexture, clamp(uv - vec2(chroma, 0.0), 0.002, 0.998)).b;
    vec3 color = vec3(r, g, b);

    float focus = 1.0 - smoothstep(0.25, 1.25, abs(uOffset)) * 0.34;
    color *= focus;

    float vig = 1.0 - smoothstep(0.55, 1.15, length((vUv - 0.5) * vec2(1.15, 1.25))) * 0.28;
    color *= vig;

    float alpha = 1.0 - smoothstep(2.35, 3.25, abs(uOffset));

    gl_FragColor = vec4(color, alpha);
  }
`;

interface CardPlaneProps {
  item: WorkItem;
  index: number;
  total: number;
  scrollRef: React.MutableRefObject<number>;
  velocityRef: React.MutableRefObject<number>;
  isActive: boolean;
  onCardClick: (index: number) => void;
  onTextureError: () => void;
}

const CardPlane: React.FC<CardPlaneProps> = ({
  item,
  index,
  total,
  scrollRef,
  velocityRef,
  isActive,
  onCardClick,
  onTextureError,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const hoverTarget = useRef(0);
  const hoverCurrent = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: null as THREE.Texture | null },
      uHasTexture: { value: 0 },
      uImageAspect: { value: CARD_W / CARD_H },
      uPlaneAspect: { value: CARD_W / CARD_H },
      uOffset: { value: 0 },
      uVelocity: { value: 0 },
      uSpacing: { value: CARD_SPACING },
      uHover: { value: 0 },
    }),
    []
  );

  useEffect(() => {
    let disposed = false;
    const loader = new THREE.TextureLoader();
    loader.load(
      encodeURI(item.image),
      (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = 8;
        tex.needsUpdate = true;

        uniforms.uTexture.value = tex;
        uniforms.uHasTexture.value = 1;
        if (tex.image && tex.image.width && tex.image.height) {
          uniforms.uImageAspect.value = tex.image.width / tex.image.height;
        }
      },
      undefined,
      () => {
        if (!disposed) {
          onTextureError();
        }
      }
    );

    return () => {
      disposed = true;
      if (uniforms.uTexture.value) {
        uniforms.uTexture.value.dispose();
        uniforms.uTexture.value = null;
      }
    };
  }, [item.image, uniforms, onTextureError]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    let offset = index - scrollRef.current;
    if (total > 1) {
      const half = total / 2;
      offset = ((((offset + half) % total) + total) % total) - half;
    } else {
      offset = 0;
    }

    meshRef.current.position.x = offset * CARD_SPACING;

    const dt = Math.min(delta, 0.05);
    hoverCurrent.current +=
      (hoverTarget.current - hoverCurrent.current) * Math.min(1, dt * 10);

    uniforms.uOffset.value = offset;
    uniforms.uVelocity.value = velocityRef.current;
    uniforms.uHover.value = isActive ? hoverCurrent.current : 0;
  });

  return (
    <mesh
      ref={meshRef}
      onClick={(e) => {
        e.stopPropagation();
        onCardClick(index);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        hoverTarget.current = 1;
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        hoverTarget.current = 0;
        document.body.style.cursor = '';
      }}
    >
      <planeGeometry args={[CARD_W, CARD_H, 40, 22]} />
      <shaderMaterial
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
};

interface GallerySceneProps {
  items: WorkItem[];
  itemsKey: string;
  activeIndex: number;
  targetScrollRef: React.MutableRefObject<number>;
  isDraggingRef: React.MutableRefObject<boolean>;
  onSelectIndex: (index: number) => void;
  onOpenActive: () => void;
  onTextureError: () => void;
}

const GalleryScene: React.FC<GallerySceneProps> = ({
  items,
  itemsKey,
  activeIndex,
  targetScrollRef,
  isDraggingRef,
  onSelectIndex,
  onOpenActive,
  onTextureError,
}) => {
  const { camera, pointer, viewport } = useThree();
  const currentScroll = useRef(activeIndex);
  const velocity = useRef(0);
  const total = items.length;

  useEffect(() => {
    currentScroll.current = 0;
    velocity.current = 0;
  }, [itemsKey]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    const prev = currentScroll.current;
    const diff = targetScrollRef.current - currentScroll.current;
    const stiffness = isDraggingRef.current ? 16 : 9;
    currentScroll.current += diff * Math.min(1, dt * stiffness);

    const instantVel = (currentScroll.current - prev) / Math.max(dt, 0.008);
    velocity.current +=
      (THREE.MathUtils.clamp(instantVel, -6, 6) - velocity.current) *
      Math.min(1, dt * 10);

    const baseZ = viewport.aspect < 1.15 ? 6.4 : 4.65;
    const targetCamX = pointer.x * 0.28;
    const targetCamY = pointer.y * 0.15;

    camera.position.x += (targetCamX - camera.position.x) * Math.min(1, dt * 5);
    camera.position.y += (targetCamY - camera.position.y) * Math.min(1, dt * 5);
    camera.position.z += (baseZ - camera.position.z) * Math.min(1, dt * 6);
    camera.lookAt(0, 0, 0);
  });

  const handleCardClick = (clickedIndex: number) => {
    if (clickedIndex === activeIndex) {
      onOpenActive();
      return;
    }

    let diff = clickedIndex - activeIndex;
    if (total > 1) {
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
    }
    targetScrollRef.current += diff;
    onSelectIndex(clickedIndex);
  };

  return (
    <group>
      {items.map((item, idx) => (
        <CardPlane
          key={item.id}
          item={item}
          index={idx}
          total={total}
          scrollRef={currentScroll}
          velocityRef={velocity}
          isActive={idx === activeIndex}
          onCardClick={handleCardClick}
          onTextureError={onTextureError}
        />
      ))}
    </group>
  );
};

interface CurvedGallery3DProps {
  items: WorkItem[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onOpenActive: () => void;
}

const CurvedGallery3D: React.FC<CurvedGallery3DProps> = ({
  items,
  activeIndex,
  onChangeIndex,
  onOpenActive,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetScrollRef = useRef(activeIndex);
  const isDraggingRef = useRef(false);
  const dragStartX = useRef(0);
  const dragStartScroll = useRef(0);
  const didDrag = useRef(false);
  const [useFallback, setUseFallback] = useState(false);

  const total = items.length;
  const itemsKey = items.map((i) => i.id).join('|');
  const activeItem = items[activeIndex] ?? items[0];

  useEffect(() => {
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        setUseFallback(true);
      }
    } catch {
      setUseFallback(true);
    }
  }, []);

  useEffect(() => {
    if (total <= 1) {
      targetScrollRef.current = 0;
      return;
    }
    const normalizedCurrent =
      ((Math.round(targetScrollRef.current) % total) + total) % total;
    if (normalizedCurrent !== activeIndex) {
      let diff = activeIndex - normalizedCurrent;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      targetScrollRef.current = Math.round(targetScrollRef.current) + diff;
    }
  }, [activeIndex, total]);

  useEffect(() => {
    targetScrollRef.current = 0;
  }, [itemsKey]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || total <= 1 || useFallback) return;

    let snapTimer: ReturnType<typeof setTimeout> | null = null;

    const onWheel = (e: WheelEvent) => {
      const horizontalDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
          ? e.deltaY
          : 0;
      if (Math.abs(horizontalDelta) < 2) return;

      e.preventDefault();
      targetScrollRef.current += horizontalDelta * 0.0024;

      const snapped = Math.round(targetScrollRef.current);
      const wrapped = ((snapped % total) + total) % total;
      if (wrapped !== activeIndex) {
        onChangeIndex(wrapped);
      }

      if (snapTimer) clearTimeout(snapTimer);
      snapTimer = setTimeout(() => {
        targetScrollRef.current = Math.round(targetScrollRef.current);
      }, 160);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      if (snapTimer) clearTimeout(snapTimer);
    };
  }, [activeIndex, onChangeIndex, total, useFallback]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    didDrag.current = false;
    dragStartX.current = e.clientX;
    dragStartScroll.current = targetScrollRef.current;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || total <= 1) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 8) didDrag.current = true;
    targetScrollRef.current = dragStartScroll.current - dx * 0.0032;
  };

  const finishDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (total <= 1) return;
    const snapped = Math.round(targetScrollRef.current);
    targetScrollRef.current = snapped;
    const wrapped = ((snapped % total) + total) % total;
    onChangeIndex(wrapped);
  };

  // Clean 2D fallback whenever WebGL or a WebGL texture is unavailable
  if (useFallback && activeItem) {
    return (
      <div className="w-full max-w-3xl mx-auto px-6 py-4">
        <button
          type="button"
          onClick={onOpenActive}
          aria-label={`Open presentation for ${activeItem.title}`}
          className="relative block w-full aspect-[16/10] overflow-hidden rounded-sm border border-white/20 bg-alpine-pine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold"
        >
          <Image
            src={activeItem.image}
            alt={activeItem.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </button>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onPointerLeave={finishDrag}
      className="relative w-full h-[380px] sm:h-[440px] lg:h-[500px] select-none touch-pan-y cursor-grab active:cursor-grabbing"
    >
      <div aria-hidden="true" className="w-full h-full">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 4.65], fov: 38, near: 0.1, far: 100 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.NoToneMapping;
          }}
          onError={() => setUseFallback(true)}
        >
          <GalleryScene
            items={items}
            itemsKey={itemsKey}
            activeIndex={activeIndex}
            targetScrollRef={targetScrollRef}
            isDraggingRef={isDraggingRef}
            onSelectIndex={(idx) => {
              if (!didDrag.current) onChangeIndex(idx);
            }}
            onOpenActive={() => {
              if (!didDrag.current) onOpenActive();
            }}
            onTextureError={() => setUseFallback(true)}
          />
        </Canvas>
      </div>

      {/* Architectural Viewfinder Crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="relative h-[67%] max-w-[88vw] aspect-[3.42/2.08] border border-white/25">
          <span className="absolute -top-3 -left-3 w-6 h-6 flex items-center justify-center font-mono text-sm text-alpine-cream/90">
            +
          </span>
          <span className="absolute -top-3 -right-3 w-6 h-6 flex items-center justify-center font-mono text-sm text-alpine-cream/90">
            +
          </span>
          <span className="absolute -bottom-3 -left-3 w-6 h-6 flex items-center justify-center font-mono text-sm text-alpine-cream/90">
            +
          </span>
          <span className="absolute -bottom-3 -right-3 w-6 h-6 flex items-center justify-center font-mono text-sm text-alpine-cream/90">
            +
          </span>
        </div>
      </div>

      {/* High-contrast interaction hint */}
      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.22em] text-alpine-cream/75">
        Drag · Scroll · Click center frame
      </div>
    </div>
  );
};

export default CurvedGallery3D;
