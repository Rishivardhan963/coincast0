import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import Layout from "@/components/Layout";

const News = () => {
  const newsItems = [
    {
      timestamp: "2 hours ago",
      title: "Bitcoin Reaches New All-Time High",
      description: "Institutional adoption drives unprecedented price surge as major corporations continue to add Bitcoin to their treasury reserves.",
      tag: { label: "Breaking", variant: "destructive" as const }
    },
    {
      timestamp: "4 hours ago",
      title: "Ethereum 2.0 Staking Rewards Increase",
      description: "Network upgrade successfully implements new reward structure, offering enhanced yields for validators and delegators.",
      tag: { label: "Technology", variant: "secondary" as const }
    },
    {
      timestamp: "6 hours ago",
      title: "DeFi Protocol Launches Cross-Chain Bridge",
      description: "Revolutionary interoperability solution connects major blockchain networks, reducing transaction costs by up to 60%.",
      tag: { label: "DeFi", variant: "outline" as const }
    },
    {
      timestamp: "8 hours ago",
      title: "Regulatory Framework Gets Congressional Approval",
      description: "Landmark legislation provides clear guidelines for cryptocurrency operations, boosting institutional confidence in digital assets.",
      tag: { label: "Regulation", variant: "secondary" as const }
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Page Header */}
          <div className="text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-light tracking-tight">
              <span className="bg-gradient-secondary bg-clip-text text-transparent glow-white">
                The LumiPanel Stream
              </span>
            </h1>
          </div>

          {/* News List */}
          <div className="space-y-6 animate-scale-in">
            {newsItems.map((item, index) => (
              <div
                key={item.title}
                className="glass rounded-2xl p-8 space-y-4 category-card cursor-pointer
                         hover:bg-hover transition-all duration-300"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  animation: 'fade-in 0.6s ease-out forwards'
                }}
              >
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{item.timestamp}</span>
                  </div>
                  
                  <Badge 
                    variant={item.tag.variant}
                    className="rounded-pill"
                  >
                    {item.tag.label}
                  </Badge>
                </div>

                <h3 className="text-2xl font-semibold text-foreground hover:text-primary 
                             transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default News;