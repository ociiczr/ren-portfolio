import React, { useEffect, useState } from 'react';
import { Clock, Compass, MapPin, ZoomIn, ZoomOut } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  TAIWAN_COORD,
  WORLD_MAP_EAST_ASIA_PATH,
  WORLD_MAP_LAND_PATH,
} from '../data/worldMapData';

type FootprintCityId = 'kaohsiung' | 'taipei';

interface CityFootprint {
  id: FootprintCityId;
  code: string;
  nameZh: string;
  nameEn: string;
  coords: string;
  badgeZh: string;
  badgeEn: string;
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
  dx: number;
  dy: number;
}

const CITY_FOOTPRINTS: Record<FootprintCityId, CityFootprint> = {
  kaohsiung: {
    id: 'kaohsiung',
    code: 'KHH',
    nameZh: '台灣高雄',
    nameEn: 'Kaohsiung, Taiwan',
    coords: '22.6273° N, 120.3014° E',
    badgeZh: '國立中山大學（NSYSU）· 高科大（NKUST）',
    badgeEn: 'NSYSU MBA & NKUST BBA',
    titleZh: '程政仁（Ren）目前駐點與求學基地',
    titleEn: 'Primary Base · Kaohsiung, Taiwan',
    descZh:
      '中山企管碩士班（CM512 第三名）× 高科大跨院電子系作業系統前 10% × 大碩經濟學 TA × 鹹魚本舖 3C 營運與行銷。',
    descEn:
      'NSYSU MBA (3rd in CM512) · NKUST Top 10% in EE Operating Systems · Economics TA · SaltedFish 3C Ops & Growth.',
    dx: 0.12,
    dy: 0.62,
  },
  taipei: {
    id: 'taipei',
    code: 'TPE',
    nameZh: '台灣台北',
    nameEn: 'Taipei, Taiwan',
    coords: '25.0330° N, 121.5654° E',
    badgeZh: '台北國際自動化展 · 連鎖加盟展',
    badgeEn: 'Taipei Automation & Franchise Expos',
    titleZh: 'B2B 展會征戰與跨區專案足跡',
    titleEn: 'B2B Expo & Tech Outreach Footprint',
    descZh:
      '代表星鍊實業（STARLINK）進駐台北南港展覽館兩大展會，主導 B2B 型錄視覺設計與 AIoT 方案陌生開發；開放台北／全台遠端 PM 合作。',
    descEn:
      'Represented STARLINK at Taipei Automation & Franchise Expos with self-designed B2B catalogs & AIoT outreach; open to Taipei/remote PM roles.',
    dx: 0.62,
    dy: -0.08,
  },
};

export const PixelWorldMap: React.FC = () => {
  const { lang } = useLanguage();
  const [pinOpen, setPinOpen] = useState(true);
  const [activeCity, setActiveCity] = useState<FootprintCityId>('kaohsiung');
  const [zoomedTaiwan, setZoomedTaiwan] = useState(false);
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
  const city = CITY_FOOTPRINTS[activeCity];
  const pinX = twX + city.dx;
  const pinY = twY + city.dy;
  const khhX = twX + CITY_FOOTPRINTS.kaohsiung.dx;
  const khhY = twY + CITY_FOOTPRINTS.kaohsiung.dy;
  const tpeX = twX + CITY_FOOTPRINTS.taipei.dx;
  const tpeY = twY + CITY_FOOTPRINTS.taipei.dy;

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
              {lang === 'zh'
                ? `FOOTPRINT · ${city.nameZh}`
                : `FOOTPRINT · ${city.nameEn.toUpperCase()}`}
            </div>
            <div className="font-mono-num text-[11px] text-[#5A5755]">
              {city.coords} · {lang === 'zh' ? city.badgeZh : city.badgeEn}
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
            onClick={() => setZoomedTaiwan((prev) => !prev)}
            className="pixel-btn pixel-btn-light font-pixel-ui inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold"
          >
            {zoomedTaiwan ? (
              <ZoomOut className="h-3.5 w-3.5 text-[#2245C5]" />
            ) : (
              <ZoomIn className="h-3.5 w-3.5 text-[#2245C5]" />
            )}
            <span>
              {zoomedTaiwan
                ? lang === 'zh'
                  ? '全圖視角'
                  : 'World View'
                : lang === 'zh'
                  ? '放大台灣'
                  : 'Zoom Taiwan'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setPinOpen((prev) => !prev)}
            className="pixel-btn pixel-btn-light font-pixel-ui inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold"
          >
            <Compass className="h-3.5 w-3.5 text-[#F24E1E]" />
            <span>
              {pinOpen
                ? lang === 'zh'
                  ? '收合座標卡'
                  : 'Hide Pin'
                : lang === 'zh'
                  ? '顯示座標卡'
                  : 'Show Pin'}
            </span>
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
            viewBox={zoomedTaiwan ? '86 24 34 22' : '-3 -3 132 76'}
            className="h-auto w-full select-none"
            role="img"
            aria-label={
              lang === 'zh'
                ? '像素世界地圖，標記台灣高雄與台北足跡'
                : 'Pixel world map highlighting Kaohsiung and Taipei, Taiwan'
            }
          >
            {/* Global Continents */}
            <path d={WORLD_MAP_LAND_PATH} fill="#C5CFD8" />

            {/* East Asia Warm Slate Accent */}
            <path d={WORLD_MAP_EAST_ASIA_PATH} fill="#90A4B8" />

            {/* Subtle Radar Crosshair Lines */}
            <line
              x1={pinX}
              y1={0}
              x2={pinX}
              y2={70}
              stroke="#F24E1E"
              strokeWidth={zoomedTaiwan ? '0.08' : '0.16'}
              strokeDasharray={zoomedTaiwan ? '0.4 0.4' : '1 1'}
              opacity="0.45"
            />
            <line
              x1={0}
              y1={pinY}
              x2={125}
              y2={pinY}
              stroke="#F24E1E"
              strokeWidth={zoomedTaiwan ? '0.08' : '0.16'}
              strokeDasharray={zoomedTaiwan ? '0.4 0.4' : '1 1'}
              opacity="0.45"
            />

            {/* Pulsing Radar Ring centered on Active City */}
            <circle
              cx={pinX}
              cy={pinY}
              r={zoomedTaiwan ? '1.3' : '2.4'}
              fill="none"
              stroke="#F24E1E"
              strokeWidth={zoomedTaiwan ? '0.2' : '0.4'}
              className="animate-taiwan-ping"
            />

            {/* Highlighted Taiwan Square Pixel */}
            <rect
              x={twX - 0.15}
              y={twY - 0.15}
              width="1.15"
              height="1.15"
              rx="0.15"
              fill="#FFE4DC"
              stroke="#1E3445"
              strokeWidth={zoomedTaiwan ? '0.16' : '0.28'}
            />

            {/* Connecting Dashed Line between Kaohsiung & Taipei */}
            <line
              x1={khhX}
              y1={khhY}
              x2={tpeX}
              y2={tpeY}
              stroke="#2245C5"
              strokeWidth={zoomedTaiwan ? '0.12' : '0.2'}
              strokeDasharray="0.25 0.2"
              opacity="0.75"
            />

            {/* Kaohsiung & Taipei Interactive Nodes */}
            {(['kaohsiung', 'taipei'] as FootprintCityId[]).map((id) => {
              const item = CITY_FOOTPRINTS[id];
              const cx = twX + item.dx;
              const cy = twY + item.dy;
              const isSelected = activeCity === id;
              return (
                <g
                  key={id}
                  onClick={() => {
                    setActiveCity(id);
                    setPinOpen(true);
                  }}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`${item.nameEn} footprint`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveCity(id);
                      setPinOpen(true);
                    }
                  }}
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={zoomedTaiwan ? (isSelected ? '0.85' : '0.55') : isSelected ? '2.2' : '1.4'}
                    fill={isSelected ? '#F24E1E' : '#2245C5'}
                    opacity={isSelected ? 0.22 : 0.12}
                  />
                  <rect
                    x={cx - (zoomedTaiwan ? 0.22 : 0.38)}
                    y={cy - (zoomedTaiwan ? 0.22 : 0.38)}
                    width={zoomedTaiwan ? 0.44 : 0.76}
                    height={zoomedTaiwan ? 0.44 : 0.76}
                    rx="0.08"
                    fill={isSelected ? '#F24E1E' : '#2245C5'}
                    stroke="#1E3445"
                    strokeWidth={zoomedTaiwan ? '0.1' : '0.2'}
                  />
                  {zoomedTaiwan && (
                    <text
                      x={id === 'taipei' ? cx + 0.55 : cx - 0.55}
                      y={id === 'taipei' ? cy - 0.25 : cy + 0.55}
                      textAnchor={id === 'taipei' ? 'start' : 'end'}
                      fontSize="1.15"
                      fontWeight="700"
                      fill="#1E3445"
                      className="font-mono-num"
                    >
                      {item.code}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Pixel Pin Stem & Flag on Active City */}
            <g
              onClick={() => setPinOpen((p) => !p)}
              className="cursor-pointer"
              aria-hidden="true"
            >
              <rect
                x={pinX - (zoomedTaiwan ? 0.08 : 0.12)}
                y={pinY - (zoomedTaiwan ? 2.1 : 3.8)}
                width={zoomedTaiwan ? '0.16' : '0.32'}
                height={zoomedTaiwan ? '1.9' : '3.5'}
                fill="#1E3445"
              />
              <rect
                x={pinX + (zoomedTaiwan ? 0.08 : 0.2)}
                y={pinY - (zoomedTaiwan ? 2.25 : 4.1)}
                width={zoomedTaiwan ? '1.3' : '2.4'}
                height={zoomedTaiwan ? '0.88' : '1.6'}
                fill="#F24E1E"
                stroke="#1E3445"
                strokeWidth={zoomedTaiwan ? '0.14' : '0.25'}
              />
            </g>
          </svg>

          {/* Interactive Taiwan Pin Callout Card */}
          {pinOpen && (
            <div className="pixel-card mt-4 flex flex-col justify-between gap-3 bg-[#FFFDF8] p-3.5 sm:absolute sm:right-3 sm:bottom-3 sm:mt-0 sm:max-w-[330px]">
              {/* City Footprint Switcher */}
              <div className="flex items-center gap-1.5">
                {(['kaohsiung', 'taipei'] as FootprintCityId[]).map((id) => {
                  const item = CITY_FOOTPRINTS[id];
                  const active = activeCity === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveCity(id)}
                      className={`font-pixel-ui rounded border-2 border-[#1E3445] px-2.5 py-1 text-[10px] font-bold transition-colors ${
                        active
                          ? 'bg-[#F24E1E] text-white shadow-[1px_1px_0px_#1E3445]'
                          : 'bg-white text-[#1E3445] hover:bg-[#F0F0EC]'
                      }`}
                    >
                      {lang === 'zh'
                        ? `${item.nameZh} (${item.code})`
                        : `${item.nameEn.split(',')[0]} (${item.code})`}
                    </button>
                  );
                })}
              </div>

              <div>
                <div className="font-pixel-ui flex items-center gap-1.5 text-xs font-bold text-[#F24E1E]">
                  <span className="inline-block h-2 w-2 bg-[#F24E1E]" />
                  {`TAIWAN · ${activeCity === 'kaohsiung' ? 'KAOHSIUNG' : 'TAIPEI'}`}
                </div>
                <p className="mt-1 text-xs font-bold text-[#1E3445]">
                  {lang === 'zh' ? city.titleZh : city.titleEn}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#5A5755]">
                  {lang === 'zh' ? city.descZh : city.descEn}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
