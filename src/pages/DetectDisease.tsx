import { useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { 
  Camera, 
  Upload, 
  Loader2, 
  Image as ImageIcon,
  ArrowRight,
  X,
  Leaf,
  AlertCircle
} from 'lucide-react';

const DetectDisease = () => {
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('Image size must be less than 10MB');
      return;
    }

    setFileName(file.name);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setImage(result);
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImage(null);
    setFileName('');
  };

  const handleDetect = async () => {
    if (!image) {
      toast.error('Please upload an image first');
      return;
    }

    setLoading(true);

    try {
      // Call the edge function for AI analysis
      const { data, error } = await supabase.functions.invoke('analyze-plant-disease', {
        body: { image_base64: image }
      });

      if (error) throw error;

      if (data?.success && data?.result) {
        // Store result in sessionStorage and navigate to results
        sessionStorage.setItem('diseaseResult', JSON.stringify(data.result));
        sessionStorage.setItem('uploadedImage', image);
        navigate('/results');
      } else {
        throw new Error(data?.error || 'Analysis failed');
      }
    } catch (error: any) {
      console.error('Detection error:', error);
      toast.error(error.message || 'Failed to analyze image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const sampleTips = [
    'Use natural lighting for best results',
    'Focus on the affected area of the leaf',
    'Keep the camera steady and avoid blur',
    'Include multiple leaves if possible',
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-leaf-light px-4 py-2 rounded-full mb-4">
              <Camera className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI Disease Detection</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Upload Plant Leaf Image
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Take a clear photo of the affected plant leaf and our AI will analyze it 
              to identify diseases and provide treatment recommendations.
            </p>
          </div>

          {/* Upload Area */}
          <Card className="mb-8 border-border/50 shadow-card">
            <CardContent className="p-8">
              {!image ? (
                <div
                  className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all ${
                    dragActive 
                      ? 'border-primary bg-leaf-light' 
                      : 'border-border hover:border-primary/50 hover:bg-muted/50'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileInput}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  
                  <div className="p-6 bg-muted rounded-full w-fit mx-auto mb-6">
                    <Upload className="h-12 w-12 text-primary" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Drag & Drop Your Image
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    or click to browse from your device
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Supports: JPG, PNG, WEBP (Max 10MB)
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="relative aspect-video max-h-96 mx-auto rounded-xl overflow-hidden bg-muted">
                    <img
                      src={image}
                      alt="Uploaded plant leaf"
                      className="w-full h-full object-contain"
                    />
                    <button
                      onClick={clearImage}
                      className="absolute top-4 right-4 p-2 bg-background/80 hover:bg-background rounded-full shadow-lg transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <ImageIcon className="h-4 w-4" />
                    <span className="text-sm">{fileName}</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Action Button */}
          <div className="text-center mb-12">
            <Button
              variant="hero"
              size="xl"
              onClick={handleDetect}
              disabled={!image || loading}
              className="group min-w-[200px]"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Leaf className="h-5 w-5" />
                  Detect Disease
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
            
            {loading && (
              <p className="mt-4 text-muted-foreground animate-pulse">
                Our AI is analyzing your plant image...
              </p>
            )}
          </div>

          {/* Tips Section */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="font-display text-lg flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" />
                Tips for Better Results
              </CardTitle>
              <CardDescription>
                Follow these guidelines for more accurate disease detection
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                {sampleTips.map((tip, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-leaf-light flex items-center justify-center text-sm font-semibold text-primary">
                      {index + 1}
                    </div>
                    <span className="text-muted-foreground">{tip}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Back Link */}
          <div className="mt-8 text-center">
            <Link to="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DetectDisease;
