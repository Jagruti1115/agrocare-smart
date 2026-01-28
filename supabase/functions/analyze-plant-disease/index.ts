import "https://deno.land/std@0.168.0/dotenv/load.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

interface DiseaseResult {
  id: string;
  disease_name: string;
  plant_type: string;
  confidence: number;
  description: string;
  causes: string[];
  symptoms: string[];
  remedies: string[];
  prevention: string[];
  severity: 'low' | 'medium' | 'high';
}

serve(async (req: Request) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { image_base64 } = await req.json();

    if (!image_base64) {
      return new Response(
        JSON.stringify({ success: false, error: 'No image provided' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY not configured');
    }

    // Extract base64 data without the data URL prefix
    const base64Data = image_base64.includes('base64,') 
      ? image_base64.split('base64,')[1] 
      : image_base64;

    // Call the Lovable AI Gateway with vision capabilities
    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: `You are an expert agricultural AI assistant specialized in plant disease detection. Analyze plant leaf images and provide accurate disease identification with detailed information.

When analyzing an image, you must return a JSON object with EXACTLY this structure:
{
  "id": "unique-id",
  "disease_name": "Name of the detected disease",
  "plant_type": "Type of plant (e.g., Tomato, Potato, Apple)",
  "confidence": 85,
  "description": "A clear, farmer-friendly description of the disease (2-3 sentences)",
  "causes": ["cause1", "cause2", "cause3"],
  "symptoms": ["symptom1", "symptom2", "symptom3", "symptom4"],
  "remedies": ["treatment step 1", "treatment step 2", "treatment step 3", "treatment step 4"],
  "prevention": ["prevention tip 1", "prevention tip 2", "prevention tip 3"],
  "severity": "low" | "medium" | "high"
}

Rules:
- confidence should be a number between 60-99
- severity should be exactly "low", "medium", or "high"
- causes, symptoms, remedies, and prevention should each have 3-5 items
- Use simple, farmer-friendly language
- If the image doesn't clearly show a plant disease, still provide your best analysis
- If the image shows a healthy plant, set disease_name to "Healthy Plant" with severity "low"
- Return ONLY the JSON object, no additional text`
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Analyze this plant leaf image and identify any diseases. Provide detailed information about the disease, its causes, symptoms, treatment remedies, and prevention measures.'
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${base64Data}`
                }
              }
            ]
          }
        ],
        max_tokens: 2000,
        temperature: 0.3
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', errorText);
      throw new Error(`AI analysis failed: ${response.status}`);
    }

    const aiResponse = await response.json();
    console.log('AI Response received');

    // Extract the content from the AI response
    const content = aiResponse.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error('No content in AI response');
    }

    // Parse the JSON from the AI response
    let diseaseResult: DiseaseResult;
    try {
      // Try to extract JSON from the response (handle potential markdown code blocks)
      let jsonStr = content;
      if (content.includes('```json')) {
        jsonStr = content.split('```json')[1].split('```')[0].trim();
      } else if (content.includes('```')) {
        jsonStr = content.split('```')[1].split('```')[0].trim();
      }
      diseaseResult = JSON.parse(jsonStr);
      
      // Ensure id is set
      if (!diseaseResult.id) {
        diseaseResult.id = crypto.randomUUID();
      }
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Raw content:', content);
      
      // Return a fallback response if parsing fails
      diseaseResult = {
        id: crypto.randomUUID(),
        disease_name: "Analysis Inconclusive",
        plant_type: "Unknown",
        confidence: 65,
        description: "The AI was unable to clearly identify the plant disease from the image. This could be due to image quality or an uncommon condition. Please try uploading a clearer image or consult a local agricultural expert.",
        causes: [
          "Image quality may be insufficient",
          "Disease pattern not clearly visible",
          "Uncommon or region-specific condition"
        ],
        symptoms: [
          "Unable to determine specific symptoms",
          "Consider taking multiple photos from different angles",
          "Ensure good lighting conditions"
        ],
        remedies: [
          "Take a clearer photo with better lighting",
          "Capture the affected area from multiple angles",
          "Consult your local agricultural extension office",
          "Consider sending a physical sample for lab analysis"
        ],
        prevention: [
          "Maintain regular crop monitoring",
          "Practice crop rotation",
          "Ensure proper plant spacing for air circulation"
        ],
        severity: "medium"
      };
    }

    return new Response(
      JSON.stringify({ success: true, result: diseaseResult }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: any) {
    console.error('Error in analyze-plant-disease:', error);
    return new Response(
      JSON.stringify({ success: false, error: error.message || 'Analysis failed' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
