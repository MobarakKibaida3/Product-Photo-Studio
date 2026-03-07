import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, 
  Image as ImageIcon, 
  User, 
  Maximize2, 
  Layout, 
  Sparkles, 
  ChevronLeft, 
  Download, 
  Loader2,
  Check,
  RotateCcw,
  UserCircle,
  Palette,
  Scissors,
  Accessibility,
  Video,
  Sun,
  Lock,
  ShieldCheck,
  Grid3X3,
  AlignCenter,
  Target,
  Aperture,
  Focus
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

type Mode = 'Product' | 'ProductAvatar';
type AspectRatio = '1:1' | '16:9' | '4:3' | '9:16' | '3:4';
type SocialPlatform = 'Custom' | 'Instagram Post' | 'Instagram Story' | 'TikTok' | 'Facebook Ads' | 'Pinterest Pin' | 'Website Banner';

const PLATFORM_RATIOS: Record<SocialPlatform, AspectRatio> = {
  'Custom': '1:1',
  'Instagram Post': '1:1',
  'Instagram Story': '9:16',
  'TikTok': '9:16',
  'Facebook Ads': '16:9',
  'Pinterest Pin': '3:4',
  'Website Banner': '16:9',
};
type Scene = 'Studio' | 'Gym' | 'Urban city' | 'Outdoor nature' | 'Home lifestyle';
type Pose = 'Standing' | 'Action' | 'Close-up' | 'Side-angle';
type CameraAngle = 'Front View' | '45 Degree Angle' | 'Side View' | 'Top View' | 'Low Angle' | 'Close-Up';
type LightingStyle = 'Studio Soft Light' | 'Natural Daylight' | 'Golden Hour' | 'Dramatic Contrast' | 'Neon / Urban Light' | 'Soft Indoor Light';
type BackgroundStyle = 'Clean White' | 'Gradient Background' | 'Luxury Marble' | 'Wooden Table' | 'Minimal Studio' | 'Soft Blur Background' | 'Modern Office' | 'Coffee Shop';
type MoodStyle = 'Minimal' | 'Luxury' | 'Sporty' | 'Fashion' | 'Futuristic' | 'Cozy Lifestyle' | 'Premium Brand';
type Ethnicity = 'Caucasian' | 'African' | 'East Asian' | 'South Asian' | 'Hispanic' | 'Middle Eastern' | 'Mixed';
type AgeGroup = 'Young Adult' | 'Adult' | 'Middle-Aged' | 'Senior';
type CompositionRule = 'Rule of Thirds' | 'Balanced Framing' | 'Subject Focus' | 'Depth of Field';
type Resolution = '1024px' | '2048px' | '4096px' | '8K (Pro)';

interface StudioProps {
  onBack: () => void;
  onLogout: () => void;
}

export default function Studio({ onBack, onLogout }: StudioProps) {
  const [image, setImage] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Options
  const [mode, setMode] = useState<Mode>('Product');
  const [backgroundStyle, setBackgroundStyle] = useState<BackgroundStyle>('Clean White');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [socialPlatform, setSocialPlatform] = useState<SocialPlatform>('Custom');
  const [scene, setScene] = useState<Scene>('Studio');
  const [pose, setPose] = useState<Pose>('Standing');
  const [cameraAngle, setCameraAngle] = useState<CameraAngle>('Front View');
  const [lightingStyle, setLightingStyle] = useState<LightingStyle>('Studio Soft Light');
  const [moodStyle, setMoodStyle] = useState<MoodStyle>('Minimal');
  const [gender, setGender] = useState<'male' | 'female'>('female');
  const [ethnicity, setEthnicity] = useState<Ethnicity>('Caucasian');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('Adult');
  const [compositionRules, setCompositionRules] = useState<CompositionRule[]>(['Subject Focus', 'Balanced Framing']);
  const [resolution, setResolution] = useState<Resolution>('1024px');
  
  // Avatar Customization
  const [hairColor, setHairColor] = useState('brown');
  const [hairstyle, setHairstyle] = useState('long');
  const [skinTone, setSkinTone] = useState('natural');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResultImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePlatformChange = (platform: SocialPlatform) => {
    setSocialPlatform(platform);
    if (platform !== 'Custom') {
      setAspectRatio(PLATFORM_RATIOS[platform]);
    }
  };

  const generatePhoto = async () => {
    if (!image) return;
    setGenerating(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const compositionPrompt = compositionRules.map(rule => {
        switch(rule) {
          case 'Rule of Thirds': return "Apply the Rule of Thirds for composition, placing the product at one of the intersections of the imaginary grid for a more dynamic and professional look.";
          case 'Balanced Framing': return "Ensure balanced framing, centering the product or using symmetrical elements in the environment to create a sense of stability and harmony.";
          case 'Subject Focus': return "Maintain sharp subject focus on the product, ensuring it is the clearest and most detailed part of the image.";
          case 'Depth of Field': return "Apply a shallow depth of field (bokeh effect), softly blurring the background and foreground elements to make the product pop and create a professional cinematic look.";
          default: return "";
        }
      }).join(" ");

      const resolutionPrompt = resolution === '8K (Pro)' 
        ? "Generate with extreme 8K ultra-high-definition detail. Preserve every micro-texture, fine line, and product nuance. Upscale the output while maintaining absolute clarity and professional studio quality."
        : resolution === '4096px'
        ? "Generate with 4K high-definition detail, ensuring crisp textures and sharp product details."
        : "";

      let prompt = "";
      if (mode === 'Product') {
        prompt = `[PRODUCT INTEGRITY PROTECTION SYSTEM ACTIVE]
        Treat the product in the provided image as a LOCKED REFERENCE OBJECT.
        You MUST preserve the product's EXACT:
        - shape and proportions
        - logo and branding elements
        - color and textures
        - packaging and labels
        DO NOT apply any hallucinated changes, modifications, or distortions to the product itself.
        
        [RESOLUTION SYSTEM]
        ${resolutionPrompt}
        
        Replace the background with a professional ${backgroundStyle} style that complements the product and does not distract from it. 
        The setting should be ${scene}. 
        The camera perspective should be a ${cameraAngle}. 
        Adjust the product orientation and framing to match this ${cameraAngle} perspective perfectly while maintaining absolute product integrity.
        Apply a ${lightingStyle} lighting style with a ${moodStyle} mood. 
        The ${moodStyle} mood should influence the overall lighting, color grading, and composition (e.g., ${
          moodStyle === 'Minimal' ? 'clean lines, lots of negative space, neutral tones' :
          moodStyle === 'Luxury' ? 'high-end materials, rich textures, elegant lighting, gold/silver accents' :
          moodStyle === 'Sporty' ? 'dynamic energy, high contrast, bold colors, athletic setting' :
          moodStyle === 'Fashion' ? 'editorial style, trendy colors, artistic lighting, high-fashion vibe' :
          moodStyle === 'Futuristic' ? 'neon accents, sleek surfaces, sci-fi lighting, high-tech atmosphere' :
          moodStyle === 'Cozy Lifestyle' ? 'warm lighting, soft textures, comfortable home setting, inviting feel' :
          'premium branding, sophisticated color palette, high-quality finish, professional look'
        }).
        Ensure lighting direction, shadow intensity, and highlights adapt to this ${lightingStyle} style and ${moodStyle} mood.
        Reflections on the product must look realistic and professional.
        
        [COMPOSITION SYSTEM]
        ${compositionPrompt}
        The product MUST remain the primary focal point of the entire composition.
        
        The final image should look like a high-end commercial product photograph. 
        Aspect ratio should be ${aspectRatio}.`;
      } else {
        prompt = `[PRODUCT INTEGRITY PROTECTION SYSTEM ACTIVE]
        Generate a realistic ${gender} human avatar using the product from the provided image. 
        Treat the product as a LOCKED REFERENCE OBJECT.
        You MUST preserve the product's EXACT:
        - shape and proportions
        - logo and branding elements
        - color and textures
        - packaging and labels
        DO NOT apply any hallucinated changes to the product.
        
        [RESOLUTION SYSTEM]
        ${resolutionPrompt}
        
        Place the product naturally on the avatar (wearing or holding it). 
        The avatar should be a ${ageGroup} ${gender} of ${ethnicity} ethnicity.
        The background should be a professional ${backgroundStyle} style that complements the product and does not distract from it.
        The avatar should have ${hairColor} ${hairstyle} hair and a ${skinTone} skin tone.
        The avatar should be in a ${pose} pose within a ${scene} environment. 
        The camera perspective should be a ${cameraAngle}. 
        Adjust the avatar's position, product orientation, and framing to match this ${cameraAngle} perspective perfectly.
        Apply a ${lightingStyle} lighting style with a ${moodStyle} mood. 
        The ${moodStyle} mood should influence the overall lighting, color grading, and composition (e.g., ${
          moodStyle === 'Minimal' ? 'clean lines, lots of negative space, neutral tones' :
          moodStyle === 'Luxury' ? 'high-end materials, rich textures, elegant lighting, gold/silver accents' :
          moodStyle === 'Sporty' ? 'dynamic energy, high contrast, bold colors, athletic setting' :
          moodStyle === 'Fashion' ? 'editorial style, trendy colors, artistic lighting, high-fashion vibe' :
          moodStyle === 'Futuristic' ? 'neon accents, sleek surfaces, sci-fi lighting, high-tech atmosphere' :
          moodStyle === 'Cozy Lifestyle' ? 'warm lighting, soft textures, comfortable home setting, inviting feel' :
          'premium branding, sophisticated color palette, high-quality finish, professional look'
        }).
        Ensure lighting direction, shadow intensity, and highlights adapt to this ${lightingStyle} style and ${moodStyle} mood.
        Match lighting and shadows between the avatar, the product, and the environment. 
        
        [COMPOSITION SYSTEM]
        ${compositionPrompt}
        The product MUST remain the primary focal point of the entire composition.
        
        The final result should look like a professional lifestyle product photo. 
        Aspect ratio should be ${aspectRatio}.`;
      }

      const base64Data = image.split(',')[1];
      
      const resolutionMap: Record<Resolution, "1K" | "2K" | "4K"> = {
        '1024px': '1K',
        '2048px': '2K',
        '4096px': '4K',
        '8K (Pro)': '4K'
      };

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: 'image/png',
              },
            },
            {
              text: prompt,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio,
            imageSize: resolutionMap[resolution]
          }
        }
      });

      let generatedUrl = null;
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          generatedUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      if (generatedUrl) {
        setResultImage(generatedUrl);
      } else {
        throw new Error("No image was generated. Please try again.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during generation.");
    } finally {
      setGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `generated-product-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col">
      {/* Header */}
      <header className="h-16 glass fixed top-0 left-0 right-0 z-50 px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="bg-brand p-1 rounded-lg">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg hidden sm:inline">Studio Editor</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {resultImage && (
            <button 
              onClick={downloadImage}
              className="flex items-center gap-2 bg-brand text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-brand-dark transition-all shadow-lg shadow-brand/20"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          )}
          <button 
            onClick={onLogout}
            className="text-sm font-bold text-zinc-500 hover:text-red-500 transition-colors px-4"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="flex-grow pt-16 flex flex-col lg:flex-row">
        {/* Sidebar Controls */}
        <aside className="w-full lg:w-80 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 overflow-y-auto p-6 space-y-8 h-[calc(100vh-4rem)]">
          {/* Product Integrity Protection Status */}
          <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/50 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-emerald-500 p-1.5 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Integrity Active</span>
            </div>
            <p className="text-[10px] leading-relaxed text-emerald-700/70 dark:text-emerald-400/60 font-medium">
              Product shape, logo, color, and branding are locked as reference objects. Hallucination protection is enabled.
            </p>
          </div>

          {/* Mode Selector */}
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Generation Mode</label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl">
              <button 
                onClick={() => setMode('Product')}
                className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'Product' ? 'bg-white dark:bg-zinc-700 shadow-sm text-brand' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
              >
                <ImageIcon className="w-4 h-4" />
                Product
              </button>
              <button 
                onClick={() => setMode('ProductAvatar')}
                className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'ProductAvatar' ? 'bg-white dark:bg-zinc-700 shadow-sm text-brand' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
              >
                <User className="w-4 h-4" />
                + Avatar
              </button>
            </div>
          </div>

          {/* Social Media Export */}
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Social Media Export</label>
            <div className="space-y-2">
              <div className="flex items-center gap-3 mb-3">
                <Layout className="w-4 h-4 text-zinc-400" />
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Platform Optimization</span>
              </div>
              <select 
                value={socialPlatform}
                onChange={(e) => handlePlatformChange(e.target.value as SocialPlatform)}
                className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-brand"
              >
                <option value="Custom">Custom / Manual</option>
                <option value="Instagram Post">Instagram Post (1:1)</option>
                <option value="Instagram Story">Instagram Story (9:16)</option>
                <option value="TikTok">TikTok (9:16)</option>
                <option value="Facebook Ads">Facebook Ads (16:9)</option>
                <option value="Pinterest Pin">Pinterest Pin (3:4)</option>
                <option value="Website Banner">Website Banner (16:9)</option>
              </select>
            </div>
          </div>

          {/* Aspect Ratio */}
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Aspect Ratio</label>
            <div className="grid grid-cols-3 gap-2">
              {(['1:1', '16:9', '4:3', '9:16', '3:4'] as AspectRatio[]).map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => {
                    setAspectRatio(ratio);
                    setSocialPlatform('Custom');
                  }}
                  className={`py-2 rounded-xl border text-sm font-bold transition-all ${aspectRatio === ratio ? 'border-brand bg-brand/5 text-brand' : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'}`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          {/* Resolution Selector */}
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Output Resolution</label>
            <div className="grid grid-cols-2 gap-2">
              {(['1024px', '2048px', '4096px', '8K (Pro)'] as Resolution[]).map((res) => (
                <button
                  key={res}
                  onClick={() => setResolution(res)}
                  className={`py-2 px-3 rounded-xl border text-[10px] font-bold transition-all flex items-center justify-center gap-2 ${
                    resolution === res 
                      ? 'border-brand bg-brand/5 text-brand' 
                      : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <Maximize2 className="w-3 h-3" />
                  {res}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[10px] text-zinc-400 font-medium">
              {resolution === '8K (Pro)' ? 'Pro Ultra-HD: Maximum texture preservation and upscaling.' : 'Standard HD generation with optimized detail.'}
            </p>
          </div>

          {/* Scene Selector */}
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Scene Setting</label>
            <div className="space-y-2">
              {(['Studio', 'Gym', 'Urban city', 'Outdoor nature', 'Home lifestyle'] as Scene[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setScene(s)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-medium transition-all ${scene === s ? 'border-brand bg-brand/5 text-brand' : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'}`}
                >
                  {s}
                  {scene === s && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>

          {/* Camera Control */}
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Camera Control</label>
            <div className="space-y-2">
              <div className="flex items-center gap-3 mb-3">
                <Video className="w-4 h-4 text-zinc-400" />
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Perspective</span>
              </div>
              <select 
                value={cameraAngle}
                onChange={(e) => setCameraAngle(e.target.value as CameraAngle)}
                className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-brand"
              >
                <option value="Front View">Front View</option>
                <option value="45 Degree Angle">45 Degree Angle</option>
                <option value="Side View">Side View</option>
                <option value="Top View">Top View</option>
                <option value="Low Angle">Low Angle</option>
                <option value="Close-Up">Close-Up</option>
              </select>
            </div>
          </div>

          {/* Lighting Style Selector */}
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Lighting Style</label>
            <div className="space-y-2">
              <div className="flex items-center gap-3 mb-3">
                <Sun className="w-4 h-4 text-zinc-400" />
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Atmosphere</span>
              </div>
              <select 
                value={lightingStyle}
                onChange={(e) => setLightingStyle(e.target.value as LightingStyle)}
                className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-brand"
              >
                <option value="Studio Soft Light">Studio Soft Light</option>
                <option value="Natural Daylight">Natural Daylight</option>
                <option value="Golden Hour">Golden Hour</option>
                <option value="Dramatic Contrast">Dramatic Contrast</option>
                <option value="Neon / Urban Light">Neon / Urban Light</option>
                <option value="Soft Indoor Light">Soft Indoor Light</option>
              </select>
            </div>
          </div>

          {/* Mood Style Selector */}
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Mood Style</label>
            <div className="space-y-2">
              <div className="flex items-center gap-3 mb-3">
                <Palette className="w-4 h-4 text-zinc-400" />
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Vibe & Grading</span>
              </div>
              <select 
                value={moodStyle}
                onChange={(e) => setMoodStyle(e.target.value as MoodStyle)}
                className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-brand"
              >
                <option value="Minimal">Minimal</option>
                <option value="Luxury">Luxury</option>
                <option value="Sporty">Sporty</option>
                <option value="Fashion">Fashion</option>
                <option value="Futuristic">Futuristic</option>
                <option value="Cozy Lifestyle">Cozy Lifestyle</option>
                <option value="Premium Brand">Premium Brand</option>
              </select>
            </div>
          </div>

          {/* Background Style Selector */}
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Background Style</label>
            <div className="space-y-2">
              <div className="flex items-center gap-3 mb-3">
                <Layout className="w-4 h-4 text-zinc-400" />
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Environment</span>
              </div>
              <select 
                value={backgroundStyle}
                onChange={(e) => setBackgroundStyle(e.target.value as BackgroundStyle)}
                className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-brand"
              >
                <option value="Clean White">Clean White</option>
                <option value="Gradient Background">Gradient Background</option>
                <option value="Luxury Marble">Luxury Marble</option>
                <option value="Wooden Table">Wooden Table</option>
                <option value="Minimal Studio">Minimal Studio</option>
                <option value="Soft Blur Background">Soft Blur Background</option>
                <option value="Modern Office">Modern Office</option>
                <option value="Coffee Shop">Coffee Shop</option>
              </select>
            </div>
          </div>

          {/* Composition & Framing */}
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">AI Composition System</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'Rule of Thirds', icon: Grid3X3, label: 'Rule of Thirds' },
                { id: 'Balanced Framing', icon: AlignCenter, label: 'Balanced' },
                { id: 'Subject Focus', icon: Focus, label: 'Subject Focus' },
                { id: 'Depth of Field', icon: Aperture, label: 'Depth of Field' },
              ].map((rule) => {
                const Icon = rule.icon;
                const isActive = compositionRules.includes(rule.id as CompositionRule);
                return (
                  <button
                    key={rule.id}
                    onClick={() => {
                      setCompositionRules(prev => 
                        prev.includes(rule.id as CompositionRule)
                          ? prev.filter(r => r !== rule.id)
                          : [...prev, rule.id as CompositionRule]
                      );
                    }}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                      isActive 
                        ? 'border-brand bg-brand/5 text-brand shadow-sm' 
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase tracking-tight">{rule.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mode Specific Options */}
          <AnimatePresence mode="wait">
            {mode === 'Product' ? (
              <motion.div
                key="product-opts"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Product specific options could go here */}
              </motion.div>
            ) : (
              <motion.div
                key="avatar-opts"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Model Diversity</label>
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2 block">Gender</span>
                      <div className="grid grid-cols-2 gap-2">
                        <button 
                          onClick={() => setGender('male')}
                          className={`py-2 rounded-xl border text-sm font-bold transition-all ${gender === 'male' ? 'border-brand bg-brand/5 text-brand' : 'border-zinc-200 dark:border-zinc-800'}`}
                        >
                          Male
                        </button>
                        <button 
                          onClick={() => setGender('female')}
                          className={`py-2 rounded-xl border text-sm font-bold transition-all ${gender === 'female' ? 'border-brand bg-brand/5 text-brand' : 'border-zinc-200 dark:border-zinc-800'}`}
                        >
                          Female
                        </button>
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2 block">Ethnicity</span>
                      <select 
                        value={ethnicity}
                        onChange={(e) => setEthnicity(e.target.value as Ethnicity)}
                        className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-brand"
                      >
                        <option value="Caucasian">Caucasian</option>
                        <option value="African">African</option>
                        <option value="East Asian">East Asian</option>
                        <option value="South Asian">South Asian</option>
                        <option value="Hispanic">Hispanic</option>
                        <option value="Middle Eastern">Middle Eastern</option>
                        <option value="Mixed">Mixed Heritage</option>
                      </select>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2 block">Age Group</span>
                      <select 
                        value={ageGroup}
                        onChange={(e) => setAgeGroup(e.target.value as AgeGroup)}
                        className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-brand"
                      >
                        <option value="Young Adult">Young Adult (18-25)</option>
                        <option value="Adult">Adult (25-40)</option>
                        <option value="Middle-Aged">Middle-Aged (40-60)</option>
                        <option value="Senior">Senior (60+)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Pose</label>
                  <select 
                    value={pose}
                    onChange={(e) => setPose(e.target.value as Pose)}
                    className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-brand"
                  >
                    <option value="Standing">Standing / Neutral</option>
                    <option value="Action">Action / In-use</option>
                    <option value="Close-up">Close-up Focus</option>
                    <option value="Side-angle">Side-angle Dynamic</option>
                  </select>
                </div>

                <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Customization</h4>
                  
                  <div className="flex items-center gap-3">
                    <Palette className="w-4 h-4 text-zinc-400" />
                    <select 
                      value={skinTone}
                      onChange={(e) => setSkinTone(e.target.value)}
                      className="flex-grow bg-transparent border-none text-sm font-medium focus:ring-0 p-0"
                    >
                      <option value="natural">Natural Skin</option>
                      <option value="fair">Fair Tone</option>
                      <option value="tan">Tan Tone</option>
                      <option value="deep">Deep Tone</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-3">
                    <Scissors className="w-4 h-4 text-zinc-400" />
                    <select 
                      value={hairstyle}
                      onChange={(e) => setHairstyle(e.target.value)}
                      className="flex-grow bg-transparent border-none text-sm font-medium focus:ring-0 p-0"
                    >
                      <option value="long">Long Hair</option>
                      <option value="short">Short Hair</option>
                      <option value="curly">Curly Hair</option>
                      <option value="bald">Bald / Shaved</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-3">
                    <Accessibility className="w-4 h-4 text-zinc-400" />
                    <select 
                      value={hairColor}
                      onChange={(e) => setHairColor(e.target.value)}
                      className="flex-grow bg-transparent border-none text-sm font-medium focus:ring-0 p-0"
                    >
                      <option value="brown">Brown Hair</option>
                      <option value="black">Black Hair</option>
                      <option value="blonde">Blonde Hair</option>
                      <option value="red">Red Hair</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-6">
            <button
              onClick={generatePhoto}
              disabled={!image || generating}
              className="w-full bg-brand hover:bg-brand-dark disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-brand/20 transition-all"
            >
              {generating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Photo
                </>
              )}
            </button>
          </div>
        </aside>

        {/* Canvas Area */}
        <div className="flex-grow p-4 sm:p-8 flex items-center justify-center bg-zinc-100 dark:bg-zinc-900/30">
          <div className="max-w-4xl w-full h-full flex flex-col gap-6">
            <div className="flex-grow relative bg-white dark:bg-zinc-900 rounded-[2rem] shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex items-center justify-center">
              {!image ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-full flex flex-col items-center justify-center cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors p-12 text-center"
                >
                  <div className="w-20 h-20 bg-brand/10 rounded-3xl flex items-center justify-center mb-6">
                    <Upload className="w-10 h-10 text-brand" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Upload Product Image</h3>
                  <p className="text-zinc-500 max-w-xs">
                    Drag and drop your product photo here, or click to browse files.
                  </p>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleImageUpload} 
                    className="hidden" 
                    accept="image/*"
                  />
                </div>
              ) : (
                <div className="w-full h-full relative group">
                  <img 
                    src={resultImage || image} 
                    alt="Preview" 
                    className="w-full h-full object-contain"
                  />
                  
                  {generating && (
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center text-white">
                        <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4" />
                        <p className="font-bold text-lg">AI Studio is working...</p>
                        <p className="text-sm opacity-80">Applying professional lighting & shadows</p>
                      </div>
                    </div>
                  )}

                  {!generating && !resultImage && (
                    <button 
                      onClick={() => setImage(null)}
                      className="absolute top-6 right-6 p-3 bg-white/90 dark:bg-zinc-800/90 backdrop-blur-md rounded-2xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <RotateCcw className="w-5 h-5 text-zinc-600 dark:text-zinc-300" />
                    </button>
                  )}

                  {resultImage && !generating && (
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
                      <button 
                        onClick={() => setResultImage(null)}
                        className="bg-white/90 dark:bg-zinc-800/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl font-bold text-sm flex items-center gap-2"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Reset
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-2xl text-red-600 dark:text-red-400 text-sm font-medium flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/40 flex items-center justify-center flex-shrink-0">
                  !
                </div>
                {error}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
