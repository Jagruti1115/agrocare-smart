import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Camera, 
  Leaf, 
  TrendingUp, 
  Clock, 
  CheckCircle2,
  ArrowRight,
  Sprout,
  Shield,
  AlertTriangle
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const userName = user?.user_metadata?.full_name || 'Farmer';

  const quickActions = [
    {
      icon: Camera,
      title: 'Detect Disease',
      description: 'Upload a plant leaf image for instant AI analysis',
      href: '/detect',
      variant: 'hero' as const,
    },
    {
      icon: Leaf,
      title: 'Plant Guide',
      description: 'Learn about common plant diseases and prevention',
      href: '#',
      variant: 'outline' as const,
    },
  ];

  const stats = [
    {
      icon: CheckCircle2,
      label: 'Scans Available',
      value: 'Unlimited',
      color: 'text-success',
      bg: 'bg-success/10',
    },
    {
      icon: TrendingUp,
      label: 'Accuracy Rate',
      value: '95%',
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      icon: Clock,
      label: 'Avg. Response',
      value: '< 5 sec',
      color: 'text-info',
      bg: 'bg-info/10',
    },
    {
      icon: Shield,
      label: 'Diseases Covered',
      value: '50+',
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
  ];

  const tips = [
    {
      icon: Camera,
      title: 'Clear Photos Work Best',
      description: 'Take photos in good lighting, focusing on the affected leaf area.',
    },
    {
      icon: Sprout,
      title: 'Early Detection Saves Crops',
      description: 'Check your plants regularly and scan at first signs of issues.',
    },
    {
      icon: AlertTriangle,
      title: 'Act on Recommendations',
      description: 'Follow the treatment steps provided for best results.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Welcome Section */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-leaf-light rounded-lg">
                <Leaf className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                Welcome, {userName}!
              </h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Ready to protect your crops? Let's detect plant diseases with AI.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {quickActions.map((action, index) => (
              <Card key={index} className="group hover:shadow-elevated transition-all duration-300 border-border/50 overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-4 bg-leaf-light rounded-xl group-hover:scale-110 transition-transform">
                      <action.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                        {action.title}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        {action.description}
                      </p>
                      <Link to={action.href}>
                        <Button variant={action.variant} className="group/btn">
                          {action.title}
                          <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {stats.map((stat, index) => (
              <Card key={index} className="border-border/50">
                <CardContent className="p-6 text-center">
                  <div className={`p-3 ${stat.bg} rounded-full w-fit mx-auto mb-3`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-display font-bold text-foreground">
                    {stat.value}
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tips Section */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="font-display text-xl">Quick Tips for Best Results</CardTitle>
              <CardDescription>
                Follow these guidelines to get the most accurate disease detection
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                {tips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="p-2 bg-muted rounded-lg shrink-0">
                      <tip.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{tip.title}</h4>
                      <p className="text-sm text-muted-foreground">{tip.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* CTA Banner */}
          <Card className="mt-12 bg-hero-gradient border-0">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-display font-bold text-primary-foreground mb-2">
                Start Your First Scan
              </h2>
              <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
                Upload a photo of your plant leaf and get instant AI-powered disease detection 
                with detailed treatment recommendations.
              </p>
              <Link to="/detect">
                <Button variant="accent" size="lg" className="group">
                  <Camera className="h-5 w-5" />
                  Detect Disease Now
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
