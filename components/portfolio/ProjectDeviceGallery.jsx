'use client';

import { useState } from 'react';

export default function ProjectDeviceGallery({ project, links, projectDetails }) {
  const screenshots = project.screenshots && project.screenshots.length > 0 ? project.screenshots : [];
  const hasScreenshots = screenshots.length > 0;
  const [currentIndex, setCurrentIndex] = useState(0);

  // Dynamic aspect ratio detected from image natural dimensions
  const [naturalSize, setNaturalSize] = useState({ width: 390, height: 844 });

  const prevImage = () => {
    if (!hasScreenshots) return;
    setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const nextImage = () => {
    if (!hasScreenshots) return;
    setCurrentIndex((prev) => (prev + 1) % screenshots.length);
  };

  const handleImageLoad = (e) => {
    const nw = e.target.naturalWidth;
    const nh = e.target.naturalHeight;
    if (nw && nh && nw > 50 && nh > 50) {
      setNaturalSize({ width: nw, height: nh });
    }
  };

  const activeImage = hasScreenshots ? screenshots[currentIndex] : null;

  // Frame math: outer frame dynamically wraps screen width and height
  const screenW = naturalSize.width;
  const screenH = naturalSize.height;

  // Dynamic border padding scaled relative to screen dimension
  const bezel = Math.max(12, Math.round(screenW * 0.04));
  const chassisW = screenW + bezel * 2;
  const chassisH = screenH + bezel * 2;
  const outerRadius = Math.max(28, Math.round(screenW * 0.12));
  const innerRadius = Math.max(16, outerRadius - bezel);

  return (
    <div>
      {/* 1. TOP DISPLAY: Dynamic SVG iPhone Frame adapting to natural image aspect ratio */}
      {hasScreenshots ? (
        <div className="relative flex flex-col items-center justify-center py-4 px-2 select-none">
          {/* Hidden img to dynamically measure natural dimensions of active image */}
          {activeImage && (
            <img
              src={activeImage}
              alt=""
              onLoad={handleImageLoad}
              className="hidden"
              aria-hidden="true"
            />
          )}

          {/* Dynamic Frame Container */}
          <div
            className="relative w-full max-w-[320px] sm:max-w-[350px] drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)] transition-all duration-300"
            style={{
              aspectRatio: `${chassisW} / ${chassisH}`,
            }}
          >
            <svg
              viewBox={`0 0 ${chassisW} ${chassisH}`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full block"
            >
              <defs>
                {/* Dynamic clipPath precisely tailored to this screenshot's dimensions */}
                <clipPath id="dynamic-screen-viewport">
                  <rect
                    x={bezel}
                    y={bezel}
                    width={screenW}
                    height={screenH}
                    rx={innerRadius}
                  />
                </clipPath>

                {/* Titanium Frame Gradient */}
                <linearGradient id="dyn-chassis-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7a8b9e" />
                  <stop offset="20%" stopColor="#475569" />
                  <stop offset="50%" stopColor="#1e293b" />
                  <stop offset="80%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#8da0b5" />
                </linearGradient>

                {/* Metallic Highlight Sheen */}
                <linearGradient id="dyn-rim-sheen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0.25" />
                </linearGradient>
              </defs>

              {/* Hardware Buttons: Left Action, Vol Up, Vol Down */}
              <rect
                x="2"
                y={chassisH * 0.15}
                width="4"
                height={Math.max(20, chassisH * 0.04)}
                rx="2"
                fill="#334155"
                stroke="#475569"
                strokeWidth="0.8"
              />
              <rect
                x="2"
                y={chassisH * 0.22}
                width="4"
                height={Math.max(30, chassisH * 0.07)}
                rx="2"
                fill="#334155"
                stroke="#475569"
                strokeWidth="0.8"
              />
              <rect
                x="2"
                y={chassisH * 0.31}
                width="4"
                height={Math.max(30, chassisH * 0.07)}
                rx="2"
                fill="#334155"
                stroke="#475569"
                strokeWidth="0.8"
              />

              {/* Hardware Button: Right Power */}
              <rect
                x={chassisW - 6}
                y={chassisH * 0.23}
                width="4"
                height={Math.max(40, chassisH * 0.1)}
                rx="2"
                fill="#334155"
                stroke="#475569"
                strokeWidth="0.8"
              />

              {/* Outer Titanium Chassis */}
              <rect
                x="5"
                y="5"
                width={chassisW - 10}
                height={chassisH - 10}
                rx={outerRadius}
                fill="#0d1117"
                stroke="url(#dyn-chassis-grad)"
                strokeWidth="4"
              />

              {/* Metallic Rim Highlight */}
              <rect
                x="7"
                y="7"
                width={chassisW - 14}
                height={chassisH - 14}
                rx={Math.max(10, outerRadius - 2)}
                fill="none"
                stroke="url(#dyn-rim-sheen)"
                strokeWidth="1.2"
              />

              {/* Deep Black Inner Frame Bezel */}
              <rect
                x={bezel - 2}
                y={bezel - 2}
                width={screenW + 4}
                height={screenH + 4}
                rx={innerRadius + 2}
                fill="#000000"
              />

              {/* SCREEN CONTENT: 100% Clipped inside this exact screenshot's bounds */}
              <g clipPath="url(#dynamic-screen-viewport)">
                {/* Black Screen Canvas */}
                <rect x={bezel} y={bezel} width={screenW} height={screenH} fill="#000000" />

                {/* Screenshot rendered edge-to-edge with matching natural dimensions */}
                {activeImage && (
                  <image
                    href={activeImage}
                    x={bezel}
                    y={bezel}
                    width={screenW}
                    height={screenH}
                    preserveAspectRatio="xMidYMid meet"
                  />
                )}

                {/* Bottom Gesture Bar */}
                <rect
                  x={bezel + screenW * 0.35}
                  y={bezel + screenH - 12}
                  width={screenW * 0.3}
                  height={Math.max(3, screenH * 0.005)}
                  rx="2"
                  fill="#ffffff"
                  fillOpacity="0.4"
                />
              </g>

              {/* Top Earpiece Micro Speaker */}
              <rect
                x={chassisW / 2 - 25}
                y={Math.max(4, bezel * 0.4)}
                width="50"
                height="2.5"
                rx="1.25"
                fill="#1e293b"
              />
            </svg>
          </div>

          {/* Quick Carousel Controls */}
          {screenshots.length > 1 && (
            <div className="flex items-center justify-between w-full max-w-[340px] mt-4 px-2">
              <button
                type="button"
                onClick={prevImage}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-hairline hover:border-signal bg-pitch/90 text-offwhite hover:text-signal text-xs font-mono transition"
                aria-label="Previous image"
              >
                <span>←</span> PREV
              </button>
              <span className="font-mono text-xs text-techgrey tracking-widest">
                {String(currentIndex + 1).padStart(2, '0')} / {String(screenshots.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={nextImage}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-hairline hover:border-signal bg-pitch/90 text-offwhite hover:text-signal text-xs font-mono transition"
                aria-label="Next image"
              >
                NEXT <span>→</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        /* PREVIOUS DISPLAY: When no screenshots are available (e.g. LAS defence), show classic wide cover banner & note */
        <div>
          {project.coverImage ? (
            <div className="relative w-full h-72 sm:h-96 border border-hairline overflow-hidden bg-pitch">
              <img
                src={project.coverImage}
                alt={project.title}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex items-end p-6">
                <div>
                  <div className="meta-label text-signal mb-1">// CLASSIFIED / INTERNAL DEPLOYMENT</div>
                  <p className="text-xs text-offwhite/80 font-mono">
                    Visual interface protected under non-disclosure protocols.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full h-72 sm:h-96 flex flex-col items-center justify-center border border-hairline bg-pitch/50 text-center p-8">
              <span className="meta-label text-signal mb-2">// RESTRICTED ACCESS</span>
              <p className="text-xs text-offwhite/60 max-w-sm font-mono">
                No public UI screenshots available for this proprietary architecture.
              </p>
            </div>
          )}
        </div>
      )}

      {/* 2. PROJECT GALLERY THUMBNAILS CAROUSEL (When screenshots exist) */}
      {hasScreenshots && (
        <div className="mt-8 space-y-3">
          <div className="flex items-center justify-between">
            <span className="meta-label text-signal tracking-widest">// PROJECT GALLERY</span>
            <span className="meta-label text-offwhite/50 text-[10px]">CLICK OR SCRUB</span>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {screenshots.map((shot, idx) => {
              const isActive = currentIndex === idx;
              return (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`group relative aspect-[9/16] rounded-md overflow-hidden border transition-all duration-200 text-left bg-black ${
                    isActive
                      ? 'border-signal ring-1 ring-signal scale-[1.03]'
                      : 'border-hairline hover:border-offwhite/50 opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`Select screenshot ${idx + 1}`}
                >
                  <img
                    src={shot}
                    alt={`Screenshot ${idx + 1}`}
                    className="w-full h-full object-cover object-top transition duration-200 group-hover:scale-105"
                  />
                  {isActive && (
                    <div className="absolute bottom-0 inset-x-0 bg-signal text-black text-[9px] font-mono font-bold text-center py-0.5 uppercase tracking-tighter">
                      ACTIVE
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. DOMAIN & STATUS INFO */}
      <div className="border-y border-hairline py-5 mt-8 grid grid-cols-2 gap-5">
        <div>
          <div className="meta-label mb-2 text-offwhite/60">{projectDetails.domain || 'DOMAIN'}</div>
          <div className="text-sm font-mono uppercase tracking-tight text-offwhite">{project.role}</div>
        </div>
        <div>
          <div className="meta-label mb-2 text-offwhite/60">{projectDetails.status || 'STATUS'}</div>
          <div className="text-sm font-mono uppercase tracking-tight text-offwhite">{project.status || project.year}</div>
        </div>
      </div>

      {/* 4. TECH STACK */}
      <div className="py-5 border-b border-hairline">
        <div className="meta-label mb-2 text-offwhite/60">{projectDetails.stack || 'STACK'}</div>
        <div className="text-sm font-mono leading-relaxed text-offwhite/90">{project.stack}</div>
      </div>

      {/* 5. EXTERNAL ACTION LINKS */}
      {links && links.length > 0 && (
        <div className="flex flex-wrap gap-3 mt-8">
          {links
            .filter(([, href]) => href)
            .map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-signal px-5 py-3 meta-label text-offwhite hover:bg-signal hover:text-black transition"
              >
                {label} ↗
              </a>
            ))}
        </div>
      )}
    </div>
  );
}
