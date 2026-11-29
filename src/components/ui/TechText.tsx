"use client";

import { useState, useRef, useLayoutEffect, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

interface TechTextProps {
  text: string;
  className?: string;
}

interface GlyphBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface TechCharProps {
  char: string;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

function TechChar({ char, isHovered, onHoverStart, onHoverEnd }: TechCharProps) {
  const measureRef = useRef<HTMLSpanElement>(null);
  const svgTextRef = useRef<SVGTextElement>(null);
  const [boxSize, setBoxSize] = useState({ width: 0, height: 0 });
  const [glyphBox, setGlyphBox] = useState<GlyphBox | null>(null);

  const measure = useCallback(() => {
    if (measureRef.current) {
      const rect = measureRef.current.getBoundingClientRect();
      setBoxSize({
        width: rect.width,
        height: rect.height,
      });
    }
    if (svgTextRef.current) {
      try {
        const bbox = svgTextRef.current.getBBox();
        if (bbox.width > 0 && bbox.height > 0) {
          setGlyphBox({
            x: bbox.x,
            y: bbox.y,
            width: bbox.width,
            height: bbox.height,
          });
        }
      } catch {
        // Ignore getBBox errors when element is not yet rendered
      }
    }
  }, []);

  useLayoutEffect(() => {
    measure();
  }, [char, boxSize.width, boxSize.height, measure]);

  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => {
      measure();
    });
    observer.observe(el);

    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(measure);
    }

    return () => observer.disconnect();
  }, [measure]);

  if (char === " ") {
    return <span className="inline-block w-[0.28em]" aria-hidden="true">&nbsp;</span>;
  }

  const pad = 4;
  const ext = 7;

  const bx = glyphBox ? glyphBox.x - pad : 0;
  const by = glyphBox ? glyphBox.y - pad : 0;
  const bw = glyphBox ? glyphBox.width + pad * 2 : boxSize.width;
  const bh = glyphBox ? glyphBox.height + pad * 2 : boxSize.height;

  const midX = bx + bw / 2;
  const midY = by + bh / 2;
  const right = bx + bw;
  const bottom = by + bh;

  const handleSize = 5;
  const halfHandle = handleSize / 2;

  const handles = [
    { x: bx, y: by },
    { x: midX, y: by },
    { x: right, y: by },
    { x: right, y: midY },
    { x: right, y: bottom },
    { x: midX, y: bottom },
    { x: bx, y: bottom },
    { x: bx, y: midY },
  ];

  const displayW = glyphBox ? Math.round(glyphBox.width) : Math.round(boxSize.width);
  const displayH = glyphBox ? Math.round(glyphBox.height) : Math.round(boxSize.height);

  return (
    <span
      className="relative inline-block select-none"
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onTouchStart={onHoverStart}
    >
      {/* Hidden span establishes exact responsive CSS layout metrics */}
      <span
        ref={measureRef}
        aria-hidden="true"
        className="invisible inline-block whitespace-pre leading-[1.05]"
      >
        {char}
      </span>

      {/* SVG glyph + vector bounding box overlay */}
      {boxSize.width > 0 && boxSize.height > 0 && (
        <svg
          width={boxSize.width}
          height={boxSize.height}
          viewBox={`0 0 ${boxSize.width} ${boxSize.height}`}
          className="pointer-events-none absolute inset-0 overflow-visible"
          aria-hidden="true"
        >
          <text
            ref={svgTextRef}
            x={boxSize.width / 2}
            y={boxSize.height / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fill={isHovered ? "transparent" : "#ffffff"}
            stroke={isHovered ? "rgba(255, 255, 255, 0.92)" : "none"}
            strokeWidth={isHovered ? 1.5 : 0}
            strokeDasharray={isHovered ? "4 3" : undefined}
            className="transition-colors duration-150"
            style={{
              fontFamily: "inherit",
              fontSize: "inherit",
              fontWeight: "inherit",
              letterSpacing: "inherit",
            }}
          >
            {char}
          </text>

          {isHovered && glyphBox && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.12 }}
            >
              {/* Dimension label above top-left */}
              <text
                x={bx}
                y={by - 8}
                fill="rgba(255, 255, 255, 0.72)"
                fontSize="11"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
                letterSpacing="0.02em"
              >
                {char} {displayW} × {displayH}
              </text>

              {/* Extended CAD guide lines */}
              <line
                x1={bx - ext}
                y1={by}
                x2={right + ext}
                y2={by}
                stroke="rgba(255, 255, 255, 0.22)"
                strokeWidth={1}
              />
              <line
                x1={bx - ext}
                y1={bottom}
                x2={right + ext}
                y2={bottom}
                stroke="rgba(255, 255, 255, 0.22)"
                strokeWidth={1}
              />
              <line
                x1={bx}
                y1={by - ext}
                x2={bx}
                y2={bottom + ext}
                stroke="rgba(255, 255, 255, 0.22)"
                strokeWidth={1}
              />
              <line
                x1={right}
                y1={by - ext}
                x2={right}
                y2={bottom + ext}
                stroke="rgba(255, 255, 255, 0.22)"
                strokeWidth={1}
              />

              {/* Main bounding box */}
              <rect
                x={bx}
                y={by}
                width={bw}
                height={bh}
                fill="none"
                stroke="rgba(255, 255, 255, 0.55)"
                strokeWidth={1}
              />

              {/* 8 square vector handles */}
              {handles.map((h, i) => (
                <rect
                  key={i}
                  x={h.x - halfHandle}
                  y={h.y - halfHandle}
                  width={handleSize}
                  height={handleSize}
                  fill="#0a0a0b"
                  stroke="rgba(255, 255, 255, 0.9)"
                  strokeWidth={1.2}
                />
              ))}
            </motion.g>
          )}
        </svg>
      )}
    </span>
  );
}

export function TechText({ text, className = "" }: TechTextProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={`inline-flex flex-wrap items-center justify-center ${className}`}
      aria-label={text}
    >
      {Array.from(text).map((char, index) => (
        <TechChar
          key={`${char}-${index}`}
          char={char}
          isHovered={hoveredIndex === index}
          onHoverStart={() => setHoveredIndex(index)}
          onHoverEnd={() => setHoveredIndex((prev) => (prev === index ? null : prev))}
        />
      ))}
    </div>
  );
}
