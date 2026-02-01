"use client";
import useTradingViewWidget from "@/Hooks/useTradingViewWidget";
import { MARKET_OVERVIEW_WIDGET_CONFIG } from "@/lib/constants";
import { memo } from "react";

interface TradingViewWidgetOption {
  title?: string;
  scriptUrl: string;
  config: Record<string, unknown>;
  height?: number;
  className?: string;
}

const TradingViewWidgetChart = ({
  title,
  scriptUrl,
  config,
  height = 600,
  className,
}: TradingViewWidgetOption) => {
  const containerRef = useTradingViewWidget(scriptUrl, config, height);
  return (
    <div className="w-full">
      {title && (
        <h3 className="font-semibold text-2xl text-gray-100 mb-5">{title}</h3>
      )}
      <div
        ref={containerRef}
        className={`tradingview-widget-container ${className ?? ""}`}
        style={{ height, width: "100%" }}
      />
    </div>
  );
};

export default memo(TradingViewWidgetChart);
