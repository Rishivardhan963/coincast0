import { Button } from "@/components/ui/button";
import { BarChart3, Brain, TrendingUp, PieChart } from "lucide-react";
import { useState } from "react";
import Layout from "@/components/Layout";

const Analyze = () => {
  const [activeTab, setActiveTab] = useState("volatility");

  const tabs = [
    { id: "volatility", label: "Volatility Analysis" },
    { id: "correlation", label: "Market Correlation" },
    { id: "momentum", label: "Momentum Indicators" },
    { id: "sentiment", label: "Sentiment Analysis" }
  ];

  const analysisModules = [
    {
      emoji: "📊",
      title: "Price Action Analysis",
      description: "Real-time technical analysis with support and resistance levels"
    },
    {
      emoji: "🧠",
      title: "Market Sentiment",
      description: "Social media and news sentiment tracking across platforms"
    },
    {
      emoji: "📈",
      title: "Trend Prediction",
      description: "Machine learning models for price movement forecasting"
    },
    {
      emoji: "📁",
      title: "Portfolio Metrics",
      description: "Risk assessment and diversification analysis tools"
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen px-4 py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Page Header */}
          <div className="text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-light tracking-tight">
              <span className="bg-gradient-primary bg-clip-text text-transparent glow-white">
                Deep Analysis Hub
              </span>
            </h1>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 animate-scale-in">
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                variant={activeTab === tab.id ? "default" : "outline"}
                className={`px-6 py-3 rounded-pill transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-gradient-primary glow-subtle"
                    : "glass hover:bg-hover"
                }`}
              >
                {tab.label}
              </Button>
            ))}
          </div>

          {/* Analytics Block */}
          <div className="glass rounded-2xl p-12 space-y-8 glow-subtle animate-fade-in">
            <div className="flex items-center justify-center">
              <div className="p-4 rounded-full bg-gradient-secondary/20 glow-subtle">
                <Brain className="w-16 h-16 text-secondary" />
              </div>
            </div>

            <div className="text-center space-y-4">
              <h2 className="text-3xl font-semibold text-foreground">
                Advanced Analytics Engine
              </h2>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Historical volatility patterns and risk assessment metrics. 
                Powered by machine learning algorithms that adapt to market conditions 
                and provide real-time insights.
              </p>
            </div>
          </div>

          {/* Analysis Modules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-scale-in">
            {analysisModules.map((module, index) => (
              <div
                key={module.title}
                className="glass rounded-2xl p-8 space-y-4 category-card cursor-pointer
                         hover:bg-hover transition-all duration-300"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  animation: 'fade-in 0.6s ease-out forwards'
                }}
              >
                <div className="text-4xl mb-4 animate-float" 
                     style={{ animationDelay: `${index * 200}ms` }}>
                  {module.emoji}
                </div>
                
                <h3 className="text-2xl font-semibold text-foreground">
                  {module.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {module.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Analyze;