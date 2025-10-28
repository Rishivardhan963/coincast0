import Layout from "@/components/Layout";

const Markets = () => {
  const marketCategories = [
    {
      emoji: "🏦",
      title: "DeFi Sector",
      description: "Decentralized Finance protocols and yield farming opportunities"
    },
    {
      emoji: "🧬",
      title: "Layer 1 Protocols",
      description: "Foundational blockchain networks and infrastructure"
    },
    {
      emoji: "🎨",
      title: "NFT Ecosystem",
      description: "Non-fungible tokens and digital collectibles market"
    },
    {
      emoji: "🎮",
      title: "Gaming Tokens",
      description: "Play-to-earn games and metaverse economies"
    },
    {
      emoji: "🔒",
      title: "Privacy Coins",
      description: "Anonymous transactions and privacy-focused cryptocurrencies"
    },
    {
      emoji: "🛠️",
      title: "Infrastructure",
      description: "Development tools and blockchain infrastructure services"
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen px-4 py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Page Header */}
          <div className="text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-light tracking-tight">
              <span className="bg-gradient-secondary bg-clip-text text-transparent glow-white">
                Crypto Markets
              </span>
            </h1>
          </div>

          {/* Market Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-scale-in">
            {marketCategories.map((category, index) => (
              <div
                key={category.title}
                className="glass rounded-2xl p-8 space-y-4 category-card cursor-pointer
                         hover:bg-hover transition-all duration-300"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  animation: 'fade-in 0.6s ease-out forwards'
                }}
              >
                <div className="text-4xl mb-4 animate-float" 
                     style={{ animationDelay: `${index * 200}ms` }}>
                  {category.emoji}
                </div>
                
                <h3 className="text-2xl font-semibold text-foreground">
                  {category.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Markets;