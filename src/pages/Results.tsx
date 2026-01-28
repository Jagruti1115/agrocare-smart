import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { DiseaseResult } from '@/types/disease';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Leaf, 
  Camera,
  ArrowLeft,
  Shield,
  Pill,
  Bug,
  Activity,
  Info,
  AlertCircle
} from 'lucide-react';

const Results = () => {
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedResult = sessionStorage.getItem('diseaseResult');
    const storedImage = sessionStorage.getItem('uploadedImage');
    
    if (!storedResult) {
      navigate('/detect');
      return;
    }

    setResult(JSON.parse(storedResult));
    setUploadedImage(storedImage);
  }, [navigate]);

  if (!result) {
    return null;
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low':
        return 'bg-success/10 text-success border-success/20';
      case 'medium':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'high':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'low':
        return <CheckCircle2 className="h-5 w-5" />;
      case 'medium':
        return <AlertCircle className="h-5 w-5" />;
      case 'high':
        return <AlertTriangle className="h-5 w-5" />;
      default:
        return <Info className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Header */}
          <div className="mb-8">
            <Link to="/detect" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4">
              <ArrowLeft className="h-4 w-4" />
              New Detection
            </Link>
            
            <div className="flex items-center gap-4 flex-wrap">
              <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                Detection Results
              </h1>
              <Badge className={`${getSeverityColor(result.severity)} border px-3 py-1 text-sm font-medium`}>
                {getSeverityIcon(result.severity)}
                {result.severity.charAt(0).toUpperCase() + result.severity.slice(1)} Severity
              </Badge>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Image & Basic Info */}
            <div className="lg:col-span-1 space-y-6">
              {/* Uploaded Image */}
              {uploadedImage && (
                <Card className="overflow-hidden border-border/50">
                  <div className="aspect-square bg-muted">
                    <img
                      src={uploadedImage}
                      alt="Analyzed plant leaf"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Card>
              )}

              {/* Detection Summary */}
              <Card className="border-border/50">
                <CardHeader className="pb-4">
                  <CardTitle className="font-display text-lg flex items-center gap-2">
                    <Leaf className="h-5 w-5 text-primary" />
                    Detection Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Disease Detected</p>
                    <p className="text-xl font-semibold text-foreground">{result.disease_name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Plant Type</p>
                    <p className="text-lg font-medium text-foreground">{result.plant_type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Confidence Level</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-muted rounded-full h-3 overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${result.confidence}%` }}
                        />
                      </div>
                      <span className="font-semibold text-primary">{result.confidence}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* New Scan Button */}
              <Link to="/detect" className="block">
                <Button variant="hero" className="w-full">
                  <Camera className="h-4 w-4" />
                  Scan Another Plant
                </Button>
              </Link>
            </div>

            {/* Right Column - Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center gap-2">
                    <Info className="h-5 w-5 text-primary" />
                    About This Disease
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {result.description}
                  </p>
                </CardContent>
              </Card>

              {/* Symptoms */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center gap-2">
                    <Activity className="h-5 w-5 text-warning" />
                    Symptoms
                  </CardTitle>
                  <CardDescription>Common signs of this disease</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {result.symptoms.map((symptom, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-warning mt-2 shrink-0" />
                        <span className="text-foreground">{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Causes */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center gap-2">
                    <Bug className="h-5 w-5 text-earth" />
                    Causes
                  </CardTitle>
                  <CardDescription>What leads to this disease</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {result.causes.map((cause, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-earth mt-2 shrink-0" />
                        <span className="text-foreground">{cause}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Remedies */}
              <Card className="border-border/50 border-l-4 border-l-success">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center gap-2">
                    <Pill className="h-5 w-5 text-success" />
                    Treatment & Remedies
                  </CardTitle>
                  <CardDescription>Recommended steps to treat this disease</CardDescription>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-4">
                    {result.remedies.map((remedy, index) => (
                      <li key={index} className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center text-success font-semibold shrink-0">
                          {index + 1}
                        </div>
                        <span className="text-foreground pt-1">{remedy}</span>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>

              {/* Prevention */}
              <Card className="border-border/50 border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    Prevention Tips
                  </CardTitle>
                  <CardDescription>How to prevent future occurrences</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {result.prevention.map((tip, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-foreground">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Results;
