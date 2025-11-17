import { useEffect, useRef } from 'react';

interface TradingViewWidgetProps {
  symbol: string;
  height?: string | number;
}

const TradingViewWidget = ({ symbol, height = "100%" }: TradingViewWidgetProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const cleanedSymbol = symbol.split('|')[0];
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js';
    script.async = true;
    script.type = 'text/javascript';
    script.innerHTML = JSON.stringify({
      "symbol": cleanedSymbol,
      "chartOnly": false,
      "dateRange": "12M",
      "noTimeScale": false,
      "colorTheme": "dark",
      "isTransparent": false,
      "locale": "en",
      "width": "100%",
      "autosize": true,
      "height": height
    });

    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(script);

  }, [symbol, height]);

  return (
    <div className="tradingview-widget-container h-full w-full" ref={containerRef} key={symbol}>
      {/* The widget will be injected here */}
    </div>
  );
};

export default TradingViewWidget;