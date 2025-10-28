import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";
import Layout from "@/components/Layout";

const Predictions = () => {
  const cryptoTags = ["Bitcoin", "Ethereum", "Solana", "XRP"];

  return (
    <Layout>
      <div className="min-h-screen px-4 py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Page Header */}
          <div className="text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-light tracking-tight">
              <span className="bg-gradient-primary bg-clip-text text-transparent glow-white">
                The Refraction Chamber
              </span>
            </h1>
          </div>

          {/* Crypto Category Tags */}
          <div className="flex flex-wrap justify-center gap-4 animate-scale-in">
            {cryptoTags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="px-6 py-3 text-sm font-medium glass rounded-pill 
                         hover:bg-hover transition-all duration-300 hover:scale-105"
              >
                {tag}
              </Badge>
            ))}
          </div>

          {/* Main Content Block */}
          <div className="glass rounded-2xl p-12 space-y-8 glow-subtle animate-fade-in category-card">
            <div className="flex items-center justify-center">
              <div className="p-4 rounded-full bg-gradient-primary/20 glow-subtle">
                <TrendingUp className="w-16 h-16 text-primary" />
              </div>
            </div>

            <div className="text-center space-y-4">
              <h2 className="text-3xl font-semibold text-foreground">
                ML Predictions & CoinGecko API Integration
              </h2>
              
              <p className="text-xl text-muted-foreground">
                Real-time data visualization coming soon
              </p>
              
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Advanced machine learning algorithms analyze market patterns, sentiment data, 
                and technical indicators to provide you with precision forecasting for the 
                cryptocurrency ecosystem.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Predictions;