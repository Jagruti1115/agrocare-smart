import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import heroPlant from '@/assets/hero-plant.jpg';
import { 
  Leaf, 
  Camera, 
  Zap, 
  Shield, 
  TrendingUp, 
  Users, 
  CheckCircle2,
  ArrowRight,
  Sprout,
  Sun,
  Droplets
} from 'lucide-react';

const Landing = () => {
  const features = [
    {
      icon: Camera,
      title: 'Instant Detection',
      description: 'Upload a photo of your plant leaf and get disease diagnosis in seconds using our advanced AI.',
    },
    {
      icon: Zap,
      title: 'AI-Powered Analysis',
      description: 'Our deep learning models are trained on millions of plant images for accurate detection.',
    },
    {
      icon: Shield,
      title: 'Treatment Solutions',
      description: 'Get detailed remedies, preventive measures, and expert recommendations for each disease.',
    },
    {
      icon: TrendingUp,
      title: 'Improve Yields',
      description: 'Early detection helps prevent disease spread, protecting your entire crop and maximizing yields.',
    },
  ];

  const stats = [
    { value: '50+', label: 'Plant Diseases Detected' },
    { value: '95%', label: 'Detection Accuracy' },
    { value: '10K+', label: 'Farmers Helped' },
    { value: '24/7', label: 'Available Anytime' },
  ];

  const steps = [
    {
      icon: Camera,
      title: 'Capture',
      description: 'Take a clear photo of the affected plant leaf',
    },
    {
      icon: Zap,
      title: 'Analyze',
      description: 'Our AI instantly analyzes the image for diseases',
    },
    {
      icon: CheckCircle2,
      title: 'Diagnose',
      description: 'Get accurate disease identification with confidence score',
    },
    {
      icon: Sprout,
      title: 'Treat',
      description: 'Follow our expert treatment recommendations',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-hero-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-leaf-light/30 to-background pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-up">
              <div className="inline-flex items-center gap-2 bg-leaf-light px-4 py-2 rounded-full">
                <Leaf className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">AI-Powered Agriculture</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight">
                Protect Your Crops with{' '}
                <span className="text-gradient">Smart Disease Detection</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-xl">
                AgroCare AI uses advanced artificial intelligence to instantly identify plant diseases 
                from leaf images and provides expert treatment recommendations to save your crops.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/signup">
                  <Button variant="hero" size="xl" className="group">
                    Start Free Detection
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" size="xl">
                    Farmer Login
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                      <Users className="h-4 w-4 text-muted-foreground" />
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">10,000+</span> farmers trust AgroCare AI
                </p>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-72 h-72 bg-leaf-light rounded-full blur-3xl opacity-60 animate-pulse-slow" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl opacity-60 animate-pulse-slow" />
                
                {/* Hero Image */}
                <div className="absolute inset-4 rounded-2xl overflow-hidden shadow-elevated animate-float">
                  <img 
                    src={heroPlant} 
                    alt="AI Plant Disease Detection" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                  
                  {/* Floating badge */}
                  <div className="absolute bottom-6 left-6 right-6 bg-card/95 backdrop-blur-sm rounded-xl p-4 shadow-card">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-success/10 rounded-lg">
                        <CheckCircle2 className="h-6 w-6 text-success" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground text-sm">Disease Detected</p>
                        <p className="text-xs text-muted-foreground">95% Confidence • Tomato Leaf</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-2">
                  {stat.value}
                </div>
                <p className="text-primary-foreground/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Why Choose AgroCare AI?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our platform combines cutting-edge AI technology with agricultural expertise 
              to help farmers protect their crops effectively.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-elevated transition-all duration-300 bg-card-gradient border-border/50">
                <CardContent className="p-6">
                  <div className="p-3 bg-leaf-light rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started in minutes with our simple 4-step process
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-border" />
                )}
                <div className="relative z-10 mx-auto w-24 h-24 bg-primary rounded-full flex items-center justify-center mb-6 shadow-elevated">
                  <step.icon className="h-10 w-10 text-primary-foreground" />
                </div>
                <div className="text-sm font-semibold text-primary mb-2">Step {index + 1}</div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
            Ready to Protect Your Crops?
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Join thousands of farmers who trust AgroCare AI for early disease detection 
            and expert treatment recommendations.
          </p>
          <Link to="/signup">
            <Button variant="accent" size="xl" className="group">
              Get Started Free
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
