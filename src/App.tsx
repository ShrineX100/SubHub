import { useState } from 'react';
import { Shield, Zap, Globe, Clock, ChevronRight, Bitcoin, MessageCircle, Star, Check, ArrowRight, Wallet, Lock, Headphones, X, Copy, QrCode, ExternalLink } from 'lucide-react';

// Types
interface Plan {
  id: string;
  name: string;
  provider: string;
  price: number;
  originalPrice: number;
  duration: string;
  durationMonths: number;
  discount: number;
  featured?: boolean;
  category: string;
  icon?: string;
  color: string;
}

// Data
const plans: Plan[] = [
  { id: '1', name: 'Creative Cloud Pro', provider: 'Adobe', price: 89.99, originalPrice: 780, duration: '12 months', durationMonths: 12, discount: 88, featured: true, category: 'design', icon: '🎨', color: 'from-red-500 to-orange-500' },
  { id: '2', name: 'X Premium', provider: 'X (Twitter)', price: 199.99, originalPrice: 360, duration: '12 months', durationMonths: 12, discount: 44, category: 'social', icon: '𝕏', color: 'from-gray-700 to-gray-900' },
  { id: '3', name: 'Pro Plan', provider: 'Higgsfield', price: 129.99, originalPrice: 348, duration: '12 months', durationMonths: 12, discount: 63, category: 'ai', icon: '🤖', color: 'from-purple-500 to-pink-500' },
  { id: '4', name: 'Premium', provider: 'YouTube', price: 49.99, originalPrice: 200, duration: '12 months', durationMonths: 12, discount: 75, category: 'streaming', icon: '▶️', color: 'from-red-600 to-red-800' },
  { id: '5', name: 'Creator Plan', provider: 'ElevenLabs', price: 34.99, originalPrice: 70, duration: '3 months', durationMonths: 3, discount: 50, category: 'ai', icon: '🎙️', color: 'from-emerald-500 to-teal-500' },
  { id: '6', name: 'Pro Plan', provider: 'Lovable.dev', price: 79.99, originalPrice: 250, duration: '12 months', durationMonths: 12, discount: 68, category: 'dev', icon: '💜', color: 'from-violet-500 to-purple-600' },
  { id: '7', name: 'Career Premium', provider: 'LinkedIn', price: 24.99, originalPrice: 80, duration: '2 months', durationMonths: 2, discount: 69, category: 'career', icon: '💼', color: 'from-blue-600 to-blue-800' },
  { id: '8', name: 'Pro Plan', provider: 'Runway', price: 89.99, originalPrice: 330, duration: '12 months', durationMonths: 12, discount: 73, category: 'ai', icon: '🎬', color: 'from-cyan-500 to-blue-500' },
  { id: '9', name: 'One+ Plan', provider: 'Surfshark', price: 14.99, originalPrice: 116, duration: '27 months', durationMonths: 27, discount: 87, category: 'security', icon: '🛡️', color: 'from-teal-500 to-cyan-600' },
  { id: '10', name: '$10,000 Credits', provider: 'Daytona', price: 99.99, originalPrice: 10000, duration: '12 months', durationMonths: 12, discount: 99, category: 'dev', icon: '⚡', color: 'from-yellow-500 to-orange-500' },
  { id: '11', name: 'Pro Plan', provider: 'Replit', price: 299.99, originalPrice: 1080, duration: '12 months', durationMonths: 12, discount: 72, category: 'dev', icon: '🔧', color: 'from-orange-500 to-red-500' },
  { id: '12', name: 'Business Plus', provider: 'Google Workspace', price: 89.99, originalPrice: 264, duration: '12 months', durationMonths: 12, discount: 66, category: 'productivity', icon: '📧', color: 'from-blue-500 to-green-500' },
];

const categories = [
  { name: 'AI Assistants', count: 17, from: '$17.99', icon: '🤖', slug: 'ai' },
  { name: 'Developer Tools', count: 25, from: '$24.99', icon: '💻', slug: 'dev' },
  { name: 'Design & Creative', count: 21, from: '$9.99', icon: '🎨', slug: 'design' },
  { name: 'Productivity', count: 25, from: '$9.99', icon: '📊', slug: 'productivity' },
  { name: 'Streaming', count: 6, from: '$39.99', icon: '🎬', slug: 'streaming' },
  { name: 'Career', count: 5, from: '$24.99', icon: '💼', slug: 'career' },
  { name: 'Learning', count: 3, from: '$29.99', icon: '📚', slug: 'learning' },
  { name: 'Security & Privacy', count: 5, from: '$14.99', icon: '🔒', slug: 'security' },
];

const testimonials = [
  { name: '@crypto_king', platform: 'Telegram', date: 'March 2026', text: 'Lightning fast delivery. Paid in BTC, got my Adobe access in under 2 hours. Best service out there!', rating: 5 },
  { name: '@dev_sarah', platform: 'Discord', date: 'February 2026', text: 'Been using SubVault for 6 months now. Crypto payments make it so easy. No credit card needed!', rating: 5 },
  { name: '@anon_buyer', platform: 'Telegram', date: 'January 2026', text: 'The prices are unbeatable. Got YouTube Premium for almost nothing. 100% legit.', rating: 5 },
  { name: '@tech_nomad', platform: 'Telegram', date: 'December 2025', text: 'Privacy-focused and reliable. Love that I can pay with USDT. No KYC hassle.', rating: 5 },
];

const acceptedCryptos = [
  { name: 'Bitcoin', symbol: 'BTC', icon: '₿', address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh', rate: '0.00134' },
  { name: 'Ethereum', symbol: 'ETH', icon: 'Ξ', address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', rate: '0.028' },
  { name: 'USDT', symbol: 'USDT', icon: '₮', address: 'TN2Y6JvqfFpP7bSgxEjRkzQVWmC3nKpY8d', rate: '89.99' },
  { name: 'USDC', symbol: 'USDC', icon: '$', address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', rate: '89.99' },
  { name: 'Litecoin', symbol: 'LTC', icon: 'Ł', address: 'ltc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfja70fsl', rate: '1.05' },
];

// Purchase Modal Component
function PurchaseModal({ plan, onClose }: { plan: Plan | null; onClose: () => void }) {
  const [selectedCrypto, setSelectedCrypto] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!plan) return null;

  const crypto = acceptedCryptos[selectedCrypto];
  const amount = crypto.rate;

  const handleCopy = () => {
    navigator.clipboard.writeText(crypto.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-surface border border-white/10 rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto scrollbar-hide">
        {/* Header */}
        <div className="sticky top-0 bg-surface border-b border-white/5 p-5 flex items-center justify-between rounded-t-2xl">
          <div>
            <h3 className="text-lg font-bold text-white">Complete Purchase</h3>
            <p className="text-sm text-gray-400">{plan.provider} {plan.name}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Order Summary */}
          <div className="bg-dark-card rounded-xl p-4 border border-white/5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Plan</span>
              <span className="text-sm text-white font-medium">{plan.provider} {plan.name}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Duration</span>
              <span className="text-sm text-white">{plan.duration}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Original Price</span>
              <span className="text-sm text-gray-500 line-through">${plan.originalPrice}</span>
            </div>
            <div className="border-t border-white/5 pt-2 mt-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-white">You Pay</span>
              <div className="text-right">
                <span className="text-xl font-bold text-white">${plan.price}</span>
                <span className="badge-discount text-white text-[10px] font-bold px-1.5 py-0.5 rounded ml-2">
                  -{plan.discount}%
                </span>
              </div>
            </div>
          </div>

          {/* Crypto Selection */}
          <div>
            <label className="text-sm font-medium text-white mb-2 block">Select Payment Method</label>
            <div className="grid grid-cols-5 gap-2">
              {acceptedCryptos.map((c, i) => (
                <button
                  key={c.symbol}
                  onClick={() => setSelectedCrypto(i)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg border transition-all ${
                    selectedCrypto === i
                      ? 'border-primary bg-primary/10'
                      : 'border-white/5 bg-dark-card hover:border-white/20'
                  }`}
                >
                  <span className="text-lg text-amber-400 font-bold">{c.icon}</span>
                  <span className="text-[10px] text-gray-400">{c.symbol}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Payment Details */}
          <div className="bg-dark-card rounded-xl p-4 border border-white/5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-400">Send exactly</span>
              <span className="text-lg font-bold text-amber-400">{amount} {crypto.symbol}</span>
            </div>
            <div className="mb-3">
              <label className="text-xs text-gray-500 mb-1 block">To this address:</label>
              <div className="flex items-center gap-2 bg-dark rounded-lg p-2 border border-white/5">
                <code className="text-xs text-gray-300 flex-1 break-all font-mono">{crypto.address}</code>
                <button
                  onClick={handleCopy}
                  className="shrink-0 p-1.5 hover:bg-white/10 rounded transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-gray-400" />}
                </button>
              </div>
              {copied && <p className="text-xs text-green-400 mt-1">Address copied!</p>}
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <QrCode className="w-4 h-4" />
              <span>QR code available after selecting crypto</span>
            </div>
          </div>

          {/* Important Notes */}
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4">
            <h4 className="text-sm font-medium text-amber-300 mb-2">⚠️ Important</h4>
            <ul className="space-y-1.5 text-xs text-gray-400">
              <li>• Send the exact amount shown above</li>
              <li>• Use the correct network (ERC-20 for ETH/USDT/USDC)</li>
              <li>• Your plan will be activated within 2–24 hours after confirmation</li>
              <li>• Contact us on Telegram if you need help</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <a
              href="#"
              className="btn-crypto w-full py-3 rounded-xl text-center text-white font-semibold flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Confirm Payment on Telegram
            </a>
            <p className="text-xs text-center text-gray-500">
              After sending payment, message us with the transaction ID to activate your plan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Components
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Lock className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Sub<span className="gradient-text">Vault</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#plans" className="text-sm text-gray-300 hover:text-white transition-colors">Plans</a>
            <a href="#categories" className="text-sm text-gray-300 hover:text-white transition-colors">Categories</a>
            <a href="#how-it-works" className="text-sm text-gray-300 hover:text-white transition-colors">How It Works</a>
            <a href="#reviews" className="text-sm text-gray-300 hover:text-white transition-colors">Reviews</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <div className="crypto-badge px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <Bitcoin className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-xs text-amber-300 font-medium">Crypto Only</span>
            </div>
            <a href="#plans" className="btn-primary px-4 py-2 rounded-lg text-sm font-medium text-white">
              Browse Plans
            </a>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-white p-2">
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-surface border-t border-white/5 px-4 py-4 space-y-3">
          <a href="#plans" className="block text-gray-300 hover:text-white py-2">Plans</a>
          <a href="#categories" className="block text-gray-300 hover:text-white py-2">Categories</a>
          <a href="#how-it-works" className="block text-gray-300 hover:text-white py-2">How It Works</a>
          <a href="#reviews" className="block text-gray-300 hover:text-white py-2">Reviews</a>
          <div className="crypto-badge px-3 py-1.5 rounded-full flex items-center gap-1.5 w-fit">
            <Bitcoin className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-xs text-amber-300 font-medium">Crypto Only</span>
          </div>
          <a href="#plans" className="btn-primary block text-center px-4 py-2 rounded-lg text-sm font-medium text-white mt-3">
            Browse Plans
          </a>
        </div>
      )}
    </nav>
  );
}

function HeroSection({ onBuyClick }: { onBuyClick: (plan: Plan) => void }) {
  const featuredPlan = plans[0];

  return (
    <section className="hero-gradient pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust badge */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 bg-surface-light/50 border border-white/10 rounded-full px-4 py-2">
            <Shield className="w-4 h-4 text-accent" />
            <span className="text-sm text-gray-300">Trusted by <span className="text-white font-semibold">8,000+</span> customers since 2021</span>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            100+ premium tools at <span className="gradient-text">crypto prices</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-6">
            Your one-stop shop for premium subscriptions. Pay with Bitcoin, Ethereum, USDT & more.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {acceptedCryptos.map(crypto => (
              <div key={crypto.symbol} className="flex items-center gap-1.5 bg-surface-light/60 border border-white/5 rounded-full px-3 py-1.5">
                <span className="text-amber-400 font-bold text-sm">{crypto.icon}</span>
                <span className="text-xs text-gray-400">{crypto.symbol}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Plan Card */}
        <div className="max-w-lg mx-auto">
          <div className="relative bg-gradient-to-br from-surface-light to-surface rounded-2xl border border-white/10 p-6 card-glow">
            <div className="absolute -top-3 left-6">
              <span className="bg-gradient-to-r from-primary to-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                ⭐ Featured Plan
              </span>
            </div>
            <div className="flex items-start gap-4 mt-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-2xl shrink-0">
                🎨
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 uppercase tracking-wider">{featuredPlan.provider}</p>
                <h3 className="text-xl font-bold text-white">{featuredPlan.name}</h3>
              </div>
              <span className="badge-discount text-white text-xs font-bold px-2 py-1 rounded-md">
                -{featuredPlan.discount}%
              </span>
            </div>
            <div className="mt-4 flex items-end gap-2">
              <span className="text-3xl font-bold text-white">${featuredPlan.price}</span>
              <span className="text-sm text-gray-500 mb-1">for {featuredPlan.duration}</span>
            </div>
            <div className="text-sm text-gray-500 line-through mb-4">
              Vendor list price: ${featuredPlan.originalPrice}
            </div>
            <button onClick={() => onBuyClick(featuredPlan)} className="btn-primary w-full py-3 rounded-xl text-center text-white font-semibold flex items-center justify-center gap-2">
              <Wallet className="w-4 h-4" />
              Buy with Crypto
            </button>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {[
                { icon: <Clock className="w-3.5 h-3.5" />, text: '2–24h Delivery' },
                { icon: <Shield className="w-3.5 h-3.5" />, text: 'Full Warranty' },
                { icon: <Headphones className="w-3.5 h-3.5" />, text: '24/7 Support' },
                { icon: <Globe className="w-3.5 h-3.5" />, text: 'Worldwide' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs text-gray-400">
                  <span className="text-accent">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 max-w-3xl mx-auto">
          {[
            { value: '138+', label: 'Plans Available' },
            { value: '8,000+', label: 'Happy Customers' },
            { value: '5', label: 'Crypto Accepted' },
            { value: '2-24h', label: 'Delivery Time' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanCard({ plan, onBuyClick }: { plan: Plan; onBuyClick: (plan: Plan) => void }) {
  return (
    <div className="group bg-dark-card border border-white/5 rounded-xl p-5 card-glow transition-all duration-300 hover:border-primary/30 hover:-translate-y-1">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${plan.color} flex items-center justify-center text-lg`}>
            {plan.icon}
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider">{plan.provider}</p>
            <h3 className="text-sm font-bold text-white">{plan.name}</h3>
          </div>
        </div>
        <span className="badge-discount text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
          -{plan.discount}%
        </span>
      </div>
      <div className="flex items-end gap-1.5 mb-1">
        <span className="text-xl font-bold text-white">${plan.price}</span>
        <span className="text-xs text-gray-500 mb-0.5">for {plan.duration}</span>
      </div>
      <p className="text-xs text-gray-600 line-through mb-4">
        Was ${plan.originalPrice}
      </p>
      <button
        onClick={() => onBuyClick(plan)}
        className="w-full py-2 rounded-lg bg-surface-light border border-white/5 text-sm text-gray-300 font-medium hover:bg-primary/20 hover:border-primary/30 hover:text-white transition-all flex items-center justify-center gap-1.5"
      >
        <Bitcoin className="w-3.5 h-3.5 text-amber-400" />
        Buy with Crypto
      </button>
    </div>
  );
}

function PlansGrid({ onBuyClick }: { onBuyClick: (plan: Plan) => void }) {
  const [filter, setFilter] = useState('all');

  const filteredPlans = filter === 'all' ? plans : plans.filter(p => p.category === filter);

  return (
    <section id="plans" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Featured Plans</h2>
          <p className="text-gray-400">Massive discounts on premium subscriptions. Pay with crypto.</p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
            { label: 'All', value: 'all' },
            { label: 'AI', value: 'ai' },
            { label: 'Dev Tools', value: 'dev' },
            { label: 'Design', value: 'design' },
            { label: 'Streaming', value: 'streaming' },
            { label: 'Productivity', value: 'productivity' },
            { label: 'Security', value: 'security' },
          ].map(tab => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === tab.value
                  ? 'bg-primary text-white'
                  : 'bg-surface-light text-gray-400 hover:text-white hover:bg-surface-lighter'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredPlans.map(plan => (
            <PlanCard key={plan.id} plan={plan} onBuyClick={onBuyClick} />
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#" className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-medium">
            Browse all 138 plans <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  return (
    <section id="categories" className="py-16 sm:py-24 bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Browse by Category</h2>
          <p className="text-gray-400">Find the perfect tool for your needs</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map(cat => (
            <a
              key={cat.slug}
              href="#"
              className="group bg-dark-card border border-white/5 rounded-xl p-5 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-3xl mb-3">{cat.icon}</div>
              <h3 className="text-white font-semibold mb-1">{cat.name}</h3>
              <p className="text-sm text-gray-500">{cat.count} plans</p>
              <p className="text-sm text-accent font-medium mt-1">From {cat.from}</p>
              <div className="mt-3 flex items-center gap-1 text-xs text-gray-500 group-hover:text-primary transition-colors">
                Explore <ChevronRight className="w-3 h-3" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Pick your plan',
      description: 'Choose the tool and subscription plan that works for you from our catalogue.',
    },
    {
      icon: <Bitcoin className="w-6 h-6" />,
      title: 'Pay with crypto',
      description: 'Send payment in BTC, ETH, USDT, USDC, or LTC. We provide wallet addresses instantly.',
    },
    {
      icon: <Check className="w-6 h-6" />,
      title: 'Get access',
      description: 'Once confirmed, we activate your plan or send access details within 2–24 hours.',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">How It Works</h2>
          <p className="text-gray-400">Three simple steps to your premium subscription</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 flex items-center justify-center mx-auto mb-5 text-primary">
                {step.icon}
              </div>
              <div className="text-xs font-bold text-accent mb-2">STEP {i + 1}</div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm">{step.description}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-gradient-to-r from-primary/30 to-transparent"></div>
              )}
            </div>
          ))}
        </div>

        {/* Crypto payment info */}
        <div className="mt-16 bg-gradient-to-br from-surface-light to-surface rounded-2xl border border-white/5 p-8 sm:p-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-3">Why Crypto Payments?</h3>
              <ul className="space-y-3">
                {[
                  'No credit card required — complete privacy',
                  'No KYC or identity verification needed',
                  'Instant transactions, no chargebacks',
                  'Global — works from anywhere in the world',
                  'Lower fees than traditional payment methods',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              {acceptedCryptos.map(crypto => (
                <div key={crypto.symbol} className="flex flex-col items-center gap-1 bg-dark/50 rounded-xl px-4 py-3 border border-white/5">
                  <span className="text-2xl text-amber-400 font-bold">{crypto.icon}</span>
                  <span className="text-xs text-gray-400">{crypto.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">What Customers Say</h2>
          <p className="text-gray-400">Real reviews from real customers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-dark-card border border-white/5 rounded-xl p-5 hover:border-white/10 transition-all">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-gray-300 mb-4 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white">{t.name}</span>
                <span className="text-xs text-gray-500">{t.platform}</span>
              </div>
              <div className="text-xs text-gray-600 mt-1">{t.date}</div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <a href="#" className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-medium text-sm">
            See all reviews <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl border border-primary/20 p-8 sm:p-12 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl"></div>

          <div className="relative flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Can't find what you need?
              </h2>
              <p className="text-gray-400 mb-6 max-w-lg">
                Message us directly. We can source almost any premium subscription for you at discounted crypto prices.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                <a href="#" className="btn-primary px-6 py-3 rounded-xl text-white font-semibold flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Message on Telegram
                </a>
                <a href="#" className="bg-surface-light border border-white/10 px-6 py-3 rounded-xl text-white font-semibold flex items-center gap-2 hover:bg-surface-lighter transition-all">
                  <Wallet className="w-4 h-4" />
                  Request Custom Plan
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-3 text-sm">
              {[
                { icon: <Clock className="w-4 h-4 text-accent" />, text: 'Replies within 30 minutes' },
                { icon: <Shield className="w-4 h-4 text-accent" />, text: 'Every order handled by a real person' },
                { icon: <Zap className="w-4 h-4 text-accent" />, text: 'Delivery in 2–24 hours' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-gray-300">
                  {item.icon}
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Lock className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Sub<span className="gradient-text">Vault</span></span>
            </div>
            <p className="text-sm text-gray-500">
              Premium subscriptions at crypto prices. Privacy-first, worldwide delivery since 2021.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <div className="crypto-badge px-2.5 py-1 rounded-full flex items-center gap-1">
                <Bitcoin className="w-3 h-3 text-amber-400" />
                <span className="text-[10px] text-amber-300 font-medium">Crypto Only</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#plans" className="hover:text-white transition-colors">All Plans</a></li>
              <li><a href="#categories" className="hover:text-white transition-colors">Categories</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Categories</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">AI Assistants</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Developer Tools</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Design & Creative</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Streaming</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security & Privacy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Accepted Crypto</h4>
            <div className="flex flex-wrap gap-2">
              {acceptedCryptos.map(c => (
                <span key={c.symbol} className="bg-surface-light border border-white/5 rounded-lg px-2 py-1 text-xs text-gray-400">
                  {c.icon} {c.symbol}
                </span>
              ))}
            </div>
            <div className="mt-4">
              <h4 className="text-white font-semibold mb-2">Contact</h4>
              <div className="flex gap-3">
                <a href="#" className="w-8 h-8 rounded-lg bg-surface-light border border-white/5 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/30 transition-all">
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-lg bg-surface-light border border-white/5 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/30 transition-all">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">© 2026 SubVault. All rights reserved. Crypto payments only.</p>
          <div className="flex gap-4 text-xs text-gray-600">
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App
export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  const handleBuyClick = (plan: Plan) => {
    setSelectedPlan(plan);
  };

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <HeroSection onBuyClick={handleBuyClick} />
      <PlansGrid onBuyClick={handleBuyClick} />
      <CategoriesSection />
      <HowItWorks />
      <TestimonialsSection />
      <CTASection />
      <Footer />
      {selectedPlan && (
        <PurchaseModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
      )}
    </div>
  );
}
