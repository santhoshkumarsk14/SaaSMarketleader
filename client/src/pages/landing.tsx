import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Zap, TrendingUp, CheckCircle2, BarChart3, RefreshCw, Link as LinkIcon } from "lucide-react";
import { SiWhatsapp, SiInstagram, SiGooglesheets } from "react-icons/si";
import heroImage from '@assets/generated_images/Dashboard_screenshot_social_commerce_platform_3cfdeee7.png';

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold">SocialCommerce</span>
          </div>
          <Button asChild data-testid="button-login">
            <a href="/api/login">Sign In</a>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <Badge className="mb-4" variant="secondary">
                Built for India & Southeast Asia
              </Badge>
              <h1 className="text-5xl font-bold leading-tight mb-6">
                Turn Your Google Sheet into a WhatsApp & Instagram Storefront
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Auto-sync inventory so you never oversell. Accept secure payment links with one click. No website needed.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" asChild data-testid="button-get-started">
                  <a href="/api/login">
                    Get Started Free
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild data-testid="button-see-how-it-works">
                  <a href="#features">
                    See How It Works
                  </a>
                </Button>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Free tier available</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>No credit card required</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-chart-3/20 rounded-xl blur-3xl"></div>
              <img 
                src={heroImage} 
                alt="SocialCommerce Dashboard" 
                className="relative rounded-xl border shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">5 min</div>
              <div className="text-muted-foreground">Setup Time</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">2-way</div>
              <div className="text-muted-foreground">Auto Sync</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Order Management</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need to Sell on Social</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Stop managing inventory in spreadsheets. Start selling seamlessly across WhatsApp and Instagram.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover-elevate">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <SiGooglesheets className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Google Sheets Integration</h3>
                <p className="text-muted-foreground mb-4">
                  Import your existing product catalog in seconds. Map columns automatically. Keep using your familiar spreadsheet workflow.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Automatic column detection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Real-time bi-directional sync</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover-elevate">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
                  <RefreshCw className="w-6 h-6 text-chart-2" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Multi-Platform Sync</h3>
                <p className="text-muted-foreground mb-4">
                  Publish to WhatsApp Business and Instagram Shopping simultaneously. Update once, sync everywhere.
                </p>
                <div className="flex gap-3 mb-4">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#25D366]/10">
                    <SiWhatsapp className="w-4 h-4 text-[#25D366]" />
                    <span className="text-sm font-medium">WhatsApp</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#E4405F]/10">
                    <SiInstagram className="w-4 h-4 text-[#E4405F]" />
                    <span className="text-sm font-medium">Instagram</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover-elevate">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-chart-4/10 flex items-center justify-center mb-4">
                  <LinkIcon className="w-6 h-6 text-chart-4" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Instant Payment Links</h3>
                <p className="text-muted-foreground mb-4">
                  Generate secure Stripe payment links for every order. Accept payments in INR, SGD, AED, and more.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-chart-4 mt-0.5" />
                    <span>One-click link generation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-chart-4 mt-0.5" />
                    <span>Multi-currency support</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover-elevate">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-chart-3" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Automated Order Management</h3>
                <p className="text-muted-foreground">
                  Track orders from WhatsApp and Instagram DMs. Update inventory automatically. Never oversell again.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover-elevate">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-chart-1/10 flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-chart-1" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Simple Analytics</h3>
                <p className="text-muted-foreground">
                  See what's selling, track revenue trends, and monitor inventory levels all in one dashboard.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover-elevate">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-chart-5/10 flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-chart-5" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Low Stock Alerts</h3>
                <p className="text-muted-foreground">
                  Get notified when products run low. Customer restock subscriptions coming soon.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground">Start free, scale as you grow</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-2">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">Free</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">₹0</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Up to 50 products</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>1 platform connection</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Manual sync</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Payment links</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full" asChild>
                  <a href="/api/login">Get Started</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary shadow-lg relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">₹999</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Up to 500 products</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Multiple platforms</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Auto-sync every 15 min</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Analytics dashboard</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Priority support</span>
                  </li>
                </ul>
                <Button className="w-full" asChild>
                  <a href="/api/login">Start Pro Trial</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">Custom</span>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Unlimited products</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>API access</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Real-time sync</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>White-label options</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                    <span>Dedicated support</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full">
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Turn Your Spreadsheet into a Storefront?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join merchants across India and Southeast Asia who are selling smarter on social media.
          </p>
          <Button size="lg" asChild data-testid="button-cta">
            <a href="/api/login">
              Get Started Free - No Credit Card Required
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-lg font-semibold">SocialCommerce</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering SMB merchants to sell seamlessly across social platforms.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground">Features</a></li>
                <li><a href="#" className="hover:text-foreground">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Blog</a></li>
                <li><a href="#" className="hover:text-foreground">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 SocialCommerce Suite. Built for merchants who sell on social.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
