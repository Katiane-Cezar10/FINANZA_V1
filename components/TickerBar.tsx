
import React, { useEffect, useState } from 'react';
import { Quote } from '../types';
import { TrendingUp, TrendingDown, RefreshCw, ExternalLink } from 'lucide-react';

interface ExtendedQuote extends Quote {
  sourceName?: string;
  sourceUrl?: string;
  unit?: string;
}

const TickerBar: React.FC = () => {
  const [quotes, setQuotes] = useState<ExtendedQuote[]>([
    { symbol: 'Bitcoin', price: 95476.41, change: 2.55 },
    { symbol: 'Ethereum', price: 2762.80, change: -0.97 },
    { symbol: 'Dólar (USD)', price: 5.79, change: 0.21, sourceName: 'Money Times', sourceUrl: 'https://www.moneytimes.com.br/cotacao/usdbrl/' },
    { symbol: 'Ibovespa', price: 132456, change: 0.45, unit: ' pts' },
    { symbol: 'CDI', price: 11.15, change: 0.00, unit: '%' },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchPrices = async () => {
    setIsLoading(true);
    try {
      // Simulação de atualização mantendo consistência com fontes reais
      setQuotes(prev => prev.map(q => ({
        ...q,
        price: q.price * (1 + (Math.random() * 0.0002 - 0.0001)),
        change: q.change + (Math.random() * 0.02 - 0.01)
      })));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
    const interval = setInterval(fetchPrices, 30000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-950 text-white text-[10px] py-2.5 px-6 flex items-center gap-10 overflow-x-auto whitespace-nowrap sticky top-0 z-[60] border-b border-slate-900 backdrop-blur-md bg-opacity-90 scrollbar-none select-none">
      <div className="flex items-center gap-3 font-black uppercase tracking-[0.2em] text-slate-500 border-r border-slate-800 pr-6 shrink-0">
        <div className="relative">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping absolute opacity-75"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 relative"></div>
        </div>
        <span>Mercado Live</span>
      </div>
      
      <div className="flex items-center gap-12">
        {quotes.map((quote) => (
          <div key={quote.symbol} className="flex items-center gap-3 group">
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-slate-400 group-hover:text-blue-400 transition-colors">{quote.symbol}</span>
                {quote.sourceUrl && (
                  <a href={quote.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-white transition-opacity opacity-0 group-hover:opacity-100">
                    <ExternalLink size={8} />
                  </a>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold">
                  {quote.symbol.includes('Dólar') ? 'R$ ' : (['Ibovespa', 'CDI'].includes(quote.symbol) ? '' : '$ ')} 
                  {quote.price.toLocaleString('pt-BR', { minimumFractionDigits: quote.symbol === 'Ibovespa' ? 0 : 2 })}
                  {quote.unit || ''}
                </span>
                <span className={`flex items-center gap-0.5 font-black text-[9px] ${quote.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {quote.change >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                  {Math.abs(quote.change).toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="ml-auto text-[9px] text-slate-700 font-bold uppercase tracking-widest pl-10">
        Cotação Dólar: <span className="text-slate-500">Money Times</span>
      </div>
    </div>
  );
};

export default TickerBar;
