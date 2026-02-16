import React from 'react';
import { useParams } from 'react-router-dom';
import { TradeTerminal } from './components/TradeTerminal/TradeTerminal';
import { DEFAULT_SYMBOL } from '@/constants/constants';
import { Container } from '../../components/common/Container';
import { CONTAINER_BG_STYLE, CONTAINER_GAP_STYLE } from '@/components/common/Container/Continer.styles.constants';

const FuturesPage: React.FC = () => {
  const { symbol = DEFAULT_SYMBOL } = useParams<{ symbol: string }>();

  return (
    <div className={`flex h-screen ${CONTAINER_GAP_STYLE} flex-col bg-background text-foreground overflow-hidden font-sans antialiased`}>
      {/* Market Header */}
      <div className={`h-[50px] ${CONTAINER_BG_STYLE}  flex items-center px-4 `}>
        <span className="font-bold">{symbol}</span>
      </div>

      <main className={`flex flex-1 overflow-hidden p-px ${CONTAINER_GAP_STYLE} flex-col lg:flex-row`}>

        {/* LEFT/TOP SECTION */}
        <section className={`flex-1 flex flex-col ${CONTAINER_GAP_STYLE} overflow-hidden`}>
          <div className={`flex flex-[2.5] ${CONTAINER_GAP_STYLE} overflow-hidden flex-col xl:flex-row`}>

            {/* cart section */}
            <Container title="Chart" className="flex-[3]">
              <div className="h-full flex items-center justify-center text-gray-700">[ TradingView ]</div>
            </Container>

            {/* MIDDLE PANELS */}
            <div className={`flex flex-row xl:flex-col w-full xl:w-[300px] ${CONTAINER_GAP_STYLE}`}>
              <Container title="Order Book" className="flex-1">
                {/* KISS: Simple placeholder until we implement the OrderBook logic */}
                <div className="p-4 text-xs text-gray-500 italic">Depth data loading...</div>
              </Container>

              <Container title="Trades | Movers" className="flex-1">
                <div className="p-4 text-xs text-gray-500 italic">Recent market trades...</div>
              </Container>
            </div>
          </div>

          {/* Positions area - Custom header because of tabs */}
          {/* Replace the (0) with the actual number of open positions when start desinging this section and will replace the btns with tabs*/}
          <Container className="flex-1 min-h-60 font-bold">
              <button className="px-4 py-2 text-[12px] border-t-2 border-[#FCD535] text-foreground">Positions(0)</button>
              <button className="px-4 py-2 text-[12px] text-foreground/50 hover:text-foreground">Open Orders(0)</button>
          </Container>
        </section>

        {/* RIGHT SECTION */}
        <section className={`w-full lg:w-[300px] xl:w-[320px] flex flex-col ${CONTAINER_GAP_STYLE} overflow-hidden`}>
          <Container className="flex-[3] overflow-y-auto">
            <TradeTerminal symbol={symbol} />
          </Container>

          <Container title="Assets | Account" className="h-[240px]">
            <span className="p-4 text-xs text-gray-500 italic">Account data loading...</span>
          </Container>
        </section>
      </main>
    </div>
  );
};


export default FuturesPage;
export { FuturesPage as Component };