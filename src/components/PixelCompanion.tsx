import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Eye, EyeOff, RotateCcw, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BilingualText } from '../types/portfolio';
import { assetUrl } from '../utils/assetPath';

type SpritePose = 'idle' | 'runRight' | 'runLeft' | 'talk' | 'wave';
type ActiveZone = 'home' | 'about' | 'portfolio' | 'detail' | 'contact';

interface PoseConfig {
  row: number;
  frames: number;
  intervalMs: number;
}

const POSE_CONFIG: Record<SpritePose, PoseConfig> = {
  idle: { row: 0, frames: 6, intervalMs: 185 },
  runRight: { row: 1, frames: 6, intervalMs: 90 },
  runLeft: { row: 2, frames: 6, intervalMs: 90 },
  talk: { row: 3, frames: 4, intervalMs: 200 },
  wave: { row: 4, frames: 4, intervalMs: 200 },
};

const ZONE_BUBBLES: Record<ActiveZone, BilingualText> = {
  home: {
    zh: '嗨！歡迎來到我的作品集！點我或拖我到處逛逛吧！✨',
    en: 'Hi! Welcome to my portfolio! Click or drag me around! ✨',
  },
  about: {
    zh: '這裡有 Ren 的完整履歷、研究方向，還有台灣像素地圖喔！🗺️',
    en: "Check out Ren's profile, research & Taiwan pixel map! 🗺️",
  },
  portfolio: {
    zh: '這些都是我用心做出來的專案喔！點點看吧！👀',
    en: 'Crafted these 6 projects with care! Click to explore! 👀',
  },
  detail: {
    zh: '裡面有完整 STAR 歷程與一鍵複製履歷條列喔！📋',
    en: 'Explore the STAR breakdown & copyable resume bullet! 📋',
  },
  contact: {
    zh: '有合作機會嗎？快來寄信給我吧！📫',
    en: 'Got a role or idea in mind? Drop me an email! 📫',
  },
};

const DRAG_ACTIVE_LINE: BilingualText = {
  zh: '哇！帶我去哪裡玩呀？✈️',
  en: 'Whoa, where are we flying?! ✈️',
};

const DRAG_LANDED_LINE: BilingualText = {
  zh: '降落成功！這位置視野不錯喔 ✨',
  en: 'Safe landing! Nice spot right here ✨',
};

const RANDOM_QUIPS: BilingualText[] = [
  { zh: '哎呀，別點我！😆', en: 'Hey, stop poking me! 😆' },
  {
    zh: '需要我幫你帶路嗎？點上方分頁就能切換喔！🧭',
    en: 'Need a tour? Use the top tabs to switch pages! 🧭',
  },
  {
    zh: '你知道我其實可以被滑鼠拖著走嗎？試試看！🖱️',
    en: 'Did you know you can drag me anywhere on screen? 🖱️',
  },
  {
    zh: 'CM512 的 81 萬筆資料裡有互動折扣模擬器喔！📊',
    en: 'Try the interactive break-even simulator in CM512! 📊',
  },
  {
    zh: 'Ren 跨院修電子系作業系統拿下全班前 10% 喔！⚙️',
    en: 'Fun fact: Ren ranked Top 10% in EE Operating Systems! ⚙️',
  },
  {
    zh: '去「關於我」看看台灣高雄的像素座標地圖吧！📍',
    en: 'Visit About to see Kaohsiung, Taiwan on the pixel map! 📍',
  },
  {
    zh: '右上角可以一鍵切換繁中與英文模式！🌐',
    en: 'Toggle 繁中 / EN anytime in the top right! 🌐',
  },
  {
    zh: '星鍊實業的 AIoT 說明會上了 4 家媒體報導呢！🚀',
    en: 'The STARLINK AIoT seminar earned 4 media features! 🚀',
  },
  {
    zh: '盲盒怎麼讓人上癮？去作品集看 Labubu 消費研究！🎁',
    en: 'Curious about blind-box hype? Read the Labubu study! 🎁',
  },
  {
    zh: '好累喔...幫我搬去螢幕角落吹吹風吧！🌬️',
    en: 'Phew... drag me to a shady corner for a break! 🌬️',
  },
  {
    zh: '有發現我和 Ren 一樣都有紅黑挑染髮色嗎？✨',
    en: "Notice my red-black hair matches Ren's portrait? ✨",
  },
  {
    zh: '有科技業 PM 或商業分析機會，歡迎去聯絡我留言！💌',
    en: 'Hiring for Tech PM or Analytics? Say hi on Contact! 💌',
  },
];

const STORAGE_POS_KEY = 'ren_companion_pos';

function clampCompanionPos(pos: { x: number; y: number }, size: number) {
  return {
    x: Math.max(8, Math.min(window.innerWidth - size - 8, pos.x)),
    y: Math.max(64, Math.min(window.innerHeight - size - 8, pos.y)),
  };
}

function loadSavedCompanionPos(size: number): { x: number; y: number } | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_POS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { x?: unknown; y?: unknown };
    if (typeof parsed.x === 'number' && typeof parsed.y === 'number' && Number.isFinite(parsed.x) && Number.isFinite(parsed.y)) {
      return clampCompanionPos({ x: parsed.x, y: parsed.y }, size);
    }
  } catch {
    // Ignore malformed storage
  }
  return null;
}

export const PixelCompanion: React.FC = () => {
  const { lang, t } = useLanguage();
  const location = useLocation();

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false,
  );
  const [minimizedOnMobile, setMinimizedOnMobile] = useState(false);

  const [scrollPose, setScrollPose] = useState<'runRight' | 'runLeft' | null>(
    null,
  );
  const [dragPose, setDragPose] = useState<'runRight' | 'runLeft' | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(() =>
    loadSavedCompanionPos(typeof window !== 'undefined' && window.innerWidth < 640 ? 64 : 96),
  );

  const [frame, setFrame] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [tempLine, setTempLine] = useState<BilingualText | null>(null);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [mobileBubbleOpen, setMobileBubbleOpen] = useState(false);

  const [inertia, setInertia] = useState({ x: 0, y: 0 });
  const targetOffsetRef = useRef({ x: 0, y: 0 });
  const currentOffsetRef = useRef({ x: 0, y: 0 });
  const lastScrollYRef = useRef(0);
  const scrollIdleTimerRef = useRef<number | null>(null);
  const tempLineTimerRef = useRef<number | null>(null);
  const jumpTimerRef = useRef<number | null>(null);
  const lastQuipIdxRef = useRef<number>(-1);
  const prevPathRef = useRef<string>(location.pathname);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const dragSessionRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
    lastClientX: number;
    didDrag: boolean;
  } | null>(null);

  const cellPx = isMobile ? 64 : 96;

  // Determine zone directly from active multi-page route
  const activeZone: ActiveZone = useMemo(() => {
    const p = location.pathname;
    if (p === '/about') return 'about';
    if (p === '/projects') return 'portfolio';
    if (p.startsWith('/projects/')) return 'detail';
    if (p === '/contact') return 'contact';
    return 'home';
  }, [location.pathname]);

  // Persist dragged position to localStorage (only when settled or cleared)
  useEffect(() => {
    if (isDragging) return;
    try {
      if (dragPos) {
        window.localStorage.setItem(STORAGE_POS_KEY, JSON.stringify(dragPos));
      } else {
        window.localStorage.removeItem(STORAGE_POS_KEY);
      }
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [dragPos, isDragging]);

  // Clamp dragged position on resize so companion stays inside viewport
  useEffect(() => {
    const onResize = () => {
      const mobileNow = window.innerWidth < 640;
      setIsMobile(mobileNow);
      const size = mobileNow ? 64 : 96;
      setDragPos((prev) => {
        if (!prev) return null;
        return clampCompanionPos(prev, size);
      });
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Route transition running animation + reset bubble dismissal
  useEffect(() => {
    const prev = prevPathRef.current;
    if (prev !== location.pathname) {
      const forward =
        location.pathname === '/projects' ||
        location.pathname.startsWith('/projects/') ||
        location.pathname === '/contact';
      setScrollPose(forward ? 'runRight' : 'runLeft');
      targetOffsetRef.current = forward ? { x: -14, y: -6 } : { x: 14, y: 6 };
      prevPathRef.current = location.pathname;

      if (scrollIdleTimerRef.current) window.clearTimeout(scrollIdleTimerRef.current);
      scrollIdleTimerRef.current = window.setTimeout(() => {
        setScrollPose(null);
        targetOffsetRef.current = { x: 0, y: 0 };
      }, 520);
    }
    setBubbleDismissed(false);
    setTempLine(null);
  }, [location.pathname]);

  // Scroll listener -> directional running + physical inertia lag
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const onScroll = () => {
      if (dragSessionRef.current?.didDrag) return;
      const y = window.scrollY;
      const dy = y - lastScrollYRef.current;
      lastScrollYRef.current = y;

      if (Math.abs(dy) >= 1.5) {
        const down = dy > 0;
        setScrollPose(down ? 'runRight' : 'runLeft');

        const clampLag = Math.min(18, Math.max(6, Math.abs(dy) * 0.45));
        targetOffsetRef.current = down
          ? { x: -clampLag, y: -clampLag * 0.55 }
          : { x: clampLag, y: clampLag * 0.55 };

        if (scrollIdleTimerRef.current) window.clearTimeout(scrollIdleTimerRef.current);
        scrollIdleTimerRef.current = window.setTimeout(() => {
          setScrollPose(null);
          targetOffsetRef.current = { x: 0, y: 0 };
        }, 240);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollIdleTimerRef.current) window.clearTimeout(scrollIdleTimerRef.current);
    };
  }, []);

  // Spring physics rAF loop
  useEffect(() => {
    let rafId = 0;
    const step = () => {
      const curr = currentOffsetRef.current;
      const tgt = targetOffsetRef.current;
      const nx = curr.x + (tgt.x - curr.x) * 0.14;
      const ny = curr.y + (tgt.y - curr.y) * 0.14;
      if (Math.abs(nx - curr.x) > 0.05 || Math.abs(ny - curr.y) > 0.05) {
        currentOffsetRef.current = { x: nx, y: ny };
        setInertia({ x: nx, y: ny });
      } else if (tgt.x === 0 && tgt.y === 0 && (curr.x !== 0 || curr.y !== 0)) {
        currentOffsetRef.current = { x: 0, y: 0 };
        setInertia({ x: 0, y: 0 });
      }
      rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Resolve active pose
  const currentPose: SpritePose = useMemo(() => {
    if (dragPose) return dragPose;
    if (scrollPose) return scrollPose;
    if (activeZone === 'home') return 'wave';
    if (
      activeZone === 'about' ||
      activeZone === 'portfolio' ||
      activeZone === 'detail' ||
      activeZone === 'contact'
    ) {
      return 'talk';
    }
    return 'idle';
  }, [dragPose, scrollPose, activeZone]);

  // Frame ticker
  useEffect(() => {
    const cfg = POSE_CONFIG[currentPose];
    setFrame(0);
    const id = window.setInterval(() => {
      setFrame((prev) => (prev + 1) % cfg.frames);
    }, cfg.intervalMs);
    return () => window.clearInterval(id);
  }, [currentPose]);

  const showTimedLine = useCallback((line: BilingualText, ms: number) => {
    setTempLine(line);
    setBubbleDismissed(false);
    if (tempLineTimerRef.current) window.clearTimeout(tempLineTimerRef.current);
    tempLineTimerRef.current = window.setTimeout(() => {
      setTempLine(null);
    }, ms);
  }, []);

  const triggerClickReaction = useCallback(() => {
    setIsJumping(false);
    window.requestAnimationFrame(() => setIsJumping(true));
    if (jumpTimerRef.current) window.clearTimeout(jumpTimerRef.current);
    jumpTimerRef.current = window.setTimeout(() => setIsJumping(false), 500);

    let nextIdx = Math.floor(Math.random() * RANDOM_QUIPS.length);
    if (nextIdx === lastQuipIdxRef.current) {
      nextIdx = (nextIdx + 1) % RANDOM_QUIPS.length;
    }
    lastQuipIdxRef.current = nextIdx;

    if (isMobile) setMobileBubbleOpen(true);
    showTimedLine(RANDOM_QUIPS[nextIdx], 4200);
  }, [isMobile, showTimedLine]);

  // Pointer Drag + Click-Only Logic (Hover triggers ZERO reaction)
  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const rect = wrapperRef.current?.getBoundingClientRect();
    const fallbackX = window.innerWidth - cellPx - (isMobile ? 12 : 24);
    const fallbackY = window.innerHeight - cellPx - (isMobile ? 12 : 20);
    const origX = dragPos ? dragPos.x : rect ? rect.left : fallbackX;
    const origY = dragPos ? dragPos.y : rect ? rect.bottom - cellPx : fallbackY;

    dragSessionRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX,
      origY,
      lastClientX: e.clientX,
      didDrag: false,
    };

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture edge cases
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const sess = dragSessionRef.current;
    if (!sess) return;

    const dx = e.clientX - sess.startClientX;
    const dy = e.clientY - sess.startClientY;
    const dist = Math.hypot(dx, dy);

    if (!sess.didDrag && dist > 6) {
      sess.didDrag = true;
      setIsDragging(true);
      setBubbleDismissed(false);
    }

    if (sess.didDrag) {
      const moveDx = e.clientX - sess.lastClientX;
      sess.lastClientX = e.clientX;
      if (Math.abs(moveDx) > 0.5) {
        setDragPose(moveDx >= 0 ? 'runRight' : 'runLeft');
      }

      const clampedX = Math.max(
        8,
        Math.min(window.innerWidth - cellPx - 8, sess.origX + dx),
      );
      const clampedY = Math.max(
        64,
        Math.min(window.innerHeight - cellPx - 8, sess.origY + dy),
      );
      setDragPos({ x: clampedX, y: clampedY });
    }
  };

  const finishPointer = (e: React.PointerEvent<HTMLButtonElement>) => {
    const sess = dragSessionRef.current;
    if (!sess) return;

    try {
      if (e.currentTarget.hasPointerCapture(sess.pointerId)) {
        e.currentTarget.releasePointerCapture(sess.pointerId);
      }
    } catch {
      // Ignore
    }

    const wasDragged = sess.didDrag;
    dragSessionRef.current = null;
    setIsDragging(false);
    setDragPose(null);

    if (wasDragged) {
      if (isMobile) setMobileBubbleOpen(true);
      showTimedLine(DRAG_LANDED_LINE, 2400);
    } else {
      triggerClickReaction();
    }
  };

  const activeBubbleText = useMemo(() => {
    if (isDragging) return t(DRAG_ACTIVE_LINE);
    if (tempLine) return t(tempLine);
    if (bubbleDismissed) return null;
    return t(ZONE_BUBBLES[activeZone]);
  }, [isDragging, tempLine, bubbleDismissed, activeZone, t]);

  const showBubble =
    Boolean(activeBubbleText) &&
    (!isMobile || mobileBubbleOpen || Boolean(tempLine) || isDragging);

  // Smart bubble flipping when dragged near top or left screen edges
  const placeBubbleBelow = Boolean(dragPos && dragPos.y < 165);
  const alignBubbleLeft = Boolean(dragPos && dragPos.x < 190);

  const sheetW = cellPx * 6;
  const sheetH = cellPx * 5;
  const poseCfg = POSE_CONFIG[currentPose];
  const bgPosX = -(frame % poseCfg.frames) * cellPx;
  const bgPosY = -poseCfg.row * cellPx;

  if (isMobile && minimizedOnMobile) {
    return (
      <div className="pointer-events-none fixed right-3 bottom-3 z-[9999]">
        <button
          type="button"
          onClick={() => setMinimizedOnMobile(false)}
          aria-label={lang === 'zh' ? '顯示像素小夥伴' : 'Show pixel companion'}
          className="font-pixel-dialogue pointer-events-auto inline-flex items-center gap-1.5 rounded border-2 border-[#1E3445] bg-[#FFFDF8] px-3 py-1.5 text-[11px] font-bold text-[#1E3445] shadow-[2px_2px_0px_#1E3445]"
        >
          <Eye className="h-3.5 w-3.5 text-[#2245C5]" />
          <span>{lang === 'zh' ? '小夥伴' : 'Buddy'}</span>
        </button>
      </div>
    );
  }

  const posStyle: React.CSSProperties = dragPos
    ? {
        left: `${dragPos.x}px`,
        top: `${dragPos.y}px`,
        transform: 'none',
      }
    : {
        right: isMobile ? '12px' : '24px',
        bottom: isMobile ? '12px' : '20px',
        transform: `translate3d(${inertia.x.toFixed(1)}px, ${inertia.y.toFixed(1)}px, 0)`,
      };

  const bubbleElement = showBubble && activeBubbleText && (
    <div
      role="status"
      aria-live="polite"
      data-testid="companion-bubble"
      className={`font-pixel-dialogue pointer-events-auto relative max-w-[235px] border-[2.5px] border-[#1E3445] bg-[#FFFDF8] px-3.5 py-2.5 text-[12px] leading-[1.45] font-medium text-[#1E3445] shadow-[3px_3px_0px_#1E3445] sm:max-w-[275px] sm:text-[13px] ${
        placeBubbleBelow ? 'mt-2.5' : 'mb-2.5'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <span>{activeBubbleText}</span>
        <div className="flex shrink-0 items-center gap-1 pt-0.5">
          {dragPos && (
            <button
              type="button"
              onClick={() => setDragPos(null)}
              title={lang === 'zh' ? '回到右下角' : 'Reset corner'}
              aria-label={lang === 'zh' ? '回到右下角' : 'Reset position'}
              className="text-[#5A5755] hover:text-[#2245C5]"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setTempLine(null);
              setBubbleDismissed(true);
              setMobileBubbleOpen(false);
            }}
            aria-label={lang === 'zh' ? '關閉對話框' : 'Dismiss speech bubble'}
            className="text-[#5A5755] hover:text-[#1E3445]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Pixel Pointer Tail */}
      <span
        aria-hidden="true"
        className={`absolute block h-2.5 w-2.5 bg-[#FFFDF8] ${
          alignBubbleLeft ? 'left-8' : 'right-8'
        } ${
          placeBubbleBelow
            ? '-top-2 border-t-[2.5px] border-l-[2.5px] border-[#1E3445]'
            : '-bottom-2 border-r-[2.5px] border-b-[2.5px] border-[#1E3445]'
        }`}
        style={{ transform: 'rotate(45deg)' }}
      />
    </div>
  );

  return (
    <div
      ref={wrapperRef}
      data-testid="pixel-companion"
      data-pose={currentPose}
      data-zone={activeZone}
      data-dragging={isDragging ? 'true' : 'false'}
      className={`pointer-events-none fixed z-[9999] flex flex-col ${
        alignBubbleLeft ? 'items-start' : 'items-end'
      }`}
      style={posStyle}
    >
      {!placeBubbleBelow && bubbleElement}

      {/* Draggable + Clickable Pixel Sprite */}
      <div className="pointer-events-auto relative flex items-end gap-1">
        {isMobile && (
          <button
            type="button"
            onClick={() => setMinimizedOnMobile(true)}
            aria-label={lang === 'zh' ? '隱藏像素小夥伴' : 'Hide pixel companion'}
            className="mb-1 inline-flex h-6 w-6 items-center justify-center rounded border border-[#1E3445] bg-white/95 text-[#5A5755] shadow-[1px_1px_0px_#1E3445]"
          >
            <EyeOff className="h-3 w-3" />
          </button>
        )}

        <button
          type="button"
          data-testid="companion-sprite-btn"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointer}
          onPointerCancel={finishPointer}
          aria-label={
            lang === 'zh'
              ? '程政仁的像素小夥伴（點擊對話，按住拖曳移動）'
              : 'Ren’s Pixel Companion (click to chat, drag to move)'
          }
          className={`relative select-none focus-visible:outline-2 focus-visible:outline-[#2245C5] ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          } ${isJumping ? 'animate-companion-jump' : ''}`}
          style={{
            width: `${cellPx}px`,
            height: `${cellPx}px`,
            touchAction: 'none',
          }}
        >
          <span
            aria-hidden="true"
            className="absolute bottom-0.5 left-1/2 h-2 w-10 -translate-x-1/2 rounded-full bg-[#1E3445]/18 blur-[1px]"
          />

          <div
            className="pixelated relative h-full w-full select-none"
            style={{
              backgroundImage: `url('${assetUrl('/images/player-sprite.png')}')`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: `${sheetW}px ${sheetH}px`,
              backgroundPosition: `${bgPosX}px ${bgPosY}px`,
            }}
          />
        </button>
      </div>

      {placeBubbleBelow && bubbleElement}
    </div>
  );
};
