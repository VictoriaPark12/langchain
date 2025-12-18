"use client";

import { useState } from "react";
import InteractiveHeatmap from "./components/InteractiveHeatmap";

export default function Home() {
  const [showLegend, setShowLegend] = useState(true);
  const [showInfo, setShowInfo] = useState(true);

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
      {/* 컴팩트한 헤더 */}
      <header className="bg-white shadow-sm border-b border-gray-200 flex-shrink-0">
        <div className="px-4 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-lg font-bold text-gray-900">
                서울 범죄 지도
              </h1>
              <span className="text-xs text-gray-500">서울시 자치구별 범죄 발생 현황</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-600">실시간</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 스크롤 가능한 컨테이너 */}
      <main className="flex-1 relative min-h-0 overflow-y-auto">
        <div className="w-full">
          {/* 지도 섹션 */}
          <section className="w-full h-screen flex-shrink-0">
            <iframe
              src="/seoul_crime_map.html"
              className="w-full h-full border-0"
              title="서울 범죄 지도"
              allowFullScreen
            />
          </section>

          {/* 히트맵 섹션 - 좌우 반반 배치 */}
          <section className="w-full px-4 py-8 bg-gray-50">
            <div className="flex gap-4">
              {/* 왼쪽: 범죄율 히트맵 */}
              <div className="w-1/2 bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">
                  서울시 자치구별 인구수 대비 범죄율 (정규화)
                </h2>
                <div className="w-full" style={{ minHeight: "600px" }}>
                  <InteractiveHeatmap
                    imageSrc="/crime_rate_heatmap.png"
                    dataType="crimeRate"
                    title="서울시 자치구별 인구수 대비 범죄율 (정규화)"
                  />
                </div>
              </div>

              {/* 오른쪽: 검거율 히트맵 */}
              <div className="w-1/2 bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">
                  서울시 자치구별 인구수 대비 범죄 검거율 (정규화)
                </h2>
                <div className="w-full" style={{ minHeight: "600px" }}>
                  <InteractiveHeatmap
                    imageSrc="/arrest_rate_heatmap.png"
                    dataType="arrestRate"
                    title="서울시 자치구별 인구수 대비 범죄 검거율 (정규화)"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
        
        {/* 접을 수 있는 범례 정보 */}
        <div className={`fixed bottom-4 left-4 bg-white/98 backdrop-blur-sm rounded-lg shadow-xl border border-gray-200 transition-all duration-300 z-50 ${
          showLegend ? 'p-3' : 'p-2'
        }`}>
          <button
            onClick={() => setShowLegend(!showLegend)}
            className="flex items-center justify-between w-full mb-2 text-xs font-semibold text-gray-900 hover:text-gray-700"
          >
            <span>범례</span>
            <span className="text-gray-400">{showLegend ? '▼' : '▶'}</span>
          </button>
          {showLegend && (
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-red-600 flex-shrink-0"></div>
                <span className="text-gray-700">높음</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-orange-500 flex-shrink-0"></div>
                <span className="text-gray-700">중간</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-yellow-400 flex-shrink-0"></div>
                <span className="text-gray-700">낮음</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-yellow-100 flex-shrink-0"></div>
                <span className="text-gray-700">매우 낮음</span>
              </div>
            </div>
          )}
        </div>

        {/* 접을 수 있는 통계 정보 */}
        <div className={`fixed top-16 right-4 bg-white/98 backdrop-blur-sm rounded-lg shadow-xl border border-gray-200 transition-all duration-300 z-50 ${
          showInfo ? 'p-3' : 'p-2'
        }`}>
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="flex items-center justify-between w-full mb-2 text-xs font-semibold text-gray-900 hover:text-gray-700"
          >
            <span>데이터 정보</span>
            <span className="text-gray-400">{showInfo ? '▼' : '▶'}</span>
          </button>
          {showInfo && (
            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="flex justify-between gap-4">
                <span>데이터 기준:</span>
                <span className="font-medium text-gray-900">2023년</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>지도 타입:</span>
                <span className="font-medium text-gray-900">Choropleth</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>표시 항목:</span>
                <span className="font-medium text-gray-900 text-right">범죄율 / 검거율</span>
              </div>
              <div className="mt-2 pt-2 border-t border-gray-200 text-xs text-gray-500">
                💡 히트맵의 각 셀에 마우스를 올리면 상세 정보를 확인할 수 있습니다.
              </div>
            </div>
          )}
        </div>
      </main>

      {/* 최소화된 푸터 */}
      <footer className="bg-gray-900 text-white flex-shrink-0">
        <div className="px-4 py-1.5">
          <div className="flex items-center justify-between text-xs">
            <p className="text-gray-400">
              © 2024 Devictoria Shop
            </p>
            <span className="text-gray-500">데이터 출처: 서울시 경찰청</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
