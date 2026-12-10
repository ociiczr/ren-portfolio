import React, { useEffect, useState } from 'react';
import { Clock, Compass, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  TAIWAN_COORD,
  WORLD_MAP_EAST_ASIA_PATH,
  WORLD_MAP_LAND_PATH,
} from '../data/worldMapData';

export const PixelWorldMap: React.FC = () => {
  const { lang } = useLanguage();
  const [pinOpen, setPinOpen] = useState(true);
  const [taiwanTime, setTaiwanTime] = useState<string>(() =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Taipei',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date()),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTaiwanTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Taipei',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date()),
      );
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  const twX = TAIWAN_COORD.x;
  const twY = TAIWAN_COORD.y;

  return (
    <section
      aria-label={lang === 'zh' ? '像素世界地圖與所在地標記' : 'Pixel World Map & Taiwan Location'}
      className="pixel-card overflow-hidden"
    >
      {/* Top Pixel HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1E3445] bg-[#EBF9FF] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded border-2 border-[#1E3445] bg-[#F24E1E] text-white shadow-[2px_2px_0px_#1E3445]">
            <MapPin className="h-3.5 w-3.5" />
          </span>
          <div>
            <div className="font-pixel-ui text-xs font-bold text-[#1E3445]">
              {lang === 'zh' ? 'BASE LOCATION · 台灣高雄' : 'BASE LOCATION · KAOHSIUNG, TAIWAN'}
            </div>
            <div className="font-mono-num text-[11px] text-[#5A5755]">
              22.6273° N, 120.3014° E · {lang === 'zh' ? '國立中山大學（NSYSU）' : 'National Sun Yat-sen Univ.'}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-num inline-flex items-center gap-1.5 rounded border-2 border-[#1E3445] bg-white px-2.5 py-1 text-xs font-semibold text-[#1E3445]">
            <Clock className="h-3.5 w-3.5 text-[#2245C5]" />
            <span>UTC+8 · {taiwanTime}</span>
          </span>
          <button
            type="button"
            onClick={() => setPinOpen((prev) => !prev)}
            className="pixel-btn pixel-btn-light font-pixel-ui inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold"
          >
            <Compass className="h-3.5 w-3.5 text-[#F24E1E]" />
            <span>{pinOpen ? (lang === 'zh' ? '收合座標卡' : 'Hide Pin') : (lang === 'zh' ? '鎖定台灣座標' : 'Focus Taiwan')}</span>
          </button>
        </div>
      </div>

      {/* Pixel World Map Canvas (2,789 exact squares from Figma Square Pixel World Map) */}
      <div className="relative bg-[#F7FAFC] px-3 py-5 sm:px-6 sm:py-7">
        {/* Subtle pixel ocean dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        />

        <div className="relative mx-auto max-w-[960px]">
          <svg
            viewBox="-3 -3 132 76"
            className="h-auto w-full select-none"
            role="img"
            aria-label={
              lang === 'zh'
                ? '像素世界地圖，標記位於台灣高雄'
                : 'Pixel world map highlighting Taiwan'
            }
          >
            {/* Global Continents */}
            <path d={WORLD_MAP_LAND_PATH} fill="#C5CFD8" />

            {/* East Asia Warm Slate Accent */}
            <path d={WORLD_MAP_EAST_ASIA_PATH} fill="#90A4B8" />

            {/* Subtle Radar Crosshair Lines */}
            <line
              x1={twX + 0.39}
              y1={0}
              x2={twX + 0.39}
              y2={70}
              stroke="#F24E1E"
              strokeWidth="0.16"
              strokeDasharray="1 1"
              opacity="0.45"
            />
            <line
              x1={0}
              y1={twY + 0.39}
              x2={125}
              y2={twY + 0.39}
              stroke="#F24E1E"
              strokeWidth="0.16"
              strokeDasharray="1 1"
              opacity="0.45"
            />

            {/* Pulsing Radar Ring centered on Taiwan */}
            <circle
              cx={twX + 0.39}
              cy={twY + 0.39}
              r="2.4"
              fill="none"
              stroke="#F24E1E"
              strokeWidth="0.4"
              className="animate-taiwan-ping"
            />

            {/* Highlighted Taiwan Pixel + Clickable Pin */}
            <g
              onClick={() => setPinOpen((p) => !p)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Taiwan location marker"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPinOpen((p) => !p);
                }
              }}
            >
              {/* Halo Hit Target */}
              <circle
                cx={twX + 0.39}
                cy={twY + 0.39}
                r="3.2"
                fill="#F24E1E"
                opacity="0.18"
              />
              {/* Exact Taiwan Square Pixel */}
              <rect
                x={twX - 0.15}
                y={twY - 0.15}
                width="1.15"
                height="1.15"
                rx="0.15"
                fill="#F24E1E"
                stroke="#1E3445"
                strokeWidth="0.28"
              />
              {/* Pixel Pin Stem & Flag */}
              <rect
                x={twX + 0.28}
                y={twY - 3.8}
                width="0.32"
                height="3.5"
                fill="#1E3445"
              />
              <rect
                x={twX + 0.6}
                y={twY - 4.1}
                width="2.4"
                height="1.6"
                fill="#F24E1E"
                stroke="#1E3445"
                strokeWidth="0.25"
              />
            </g>
          </svg>

          {/* Interactive Taiwan Pin Callout Card */}
          {pinOpen && (
            <div className="pixel-card mt-4 flex flex-col justify-between gap-3 bg-[#FFFDF8] p-3.5 sm:absolute sm:right-3 sm:bottom-3 sm:mt-0 sm:max-w-[300px]">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-pixel-ui flex items-center gap-1.5 text-xs font-bold text-[#F24E1E]">
                    <span className="inline-block h-2 w-2 bg-[#F24E1E]" />
                    TAIWAN · KAOHSIUNG
                  </div>
                  <p className="mt-1 text-xs font-bold text-[#1E3445]">
                    {lang === 'zh'
                      ? '程政仁（Ren）目前駐點台灣高雄'
                      : 'Based in Kaohsiung, Taiwan'}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#5A5755]">
                    {lang === 'zh'
                      ? '國立中山大學企管碩士班｜開放全台科技業 PM／商業分析實習與遠端專案合作。'
                      : 'NSYSU MBA Candidate · Open to Taiwan & remote Tech PM / Analytics roles.'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
