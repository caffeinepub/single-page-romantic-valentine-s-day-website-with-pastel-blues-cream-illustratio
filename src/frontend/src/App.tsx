import { useEffect } from 'react';
import { Heart, Flower2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEditableSections } from '@/hooks/useEditableSections';
import { EditModeToolbar } from '@/components/editing/EditModeToolbar';
import { EditableGallery } from '@/components/editing/EditableGallery';
import { EditableLoveReasons } from '@/components/editing/EditableLoveReasons';
import { EditableLoveLetter } from '@/components/editing/EditableLoveLetter';

function App() {
  const {
    isEditMode,
    content,
    enterEditMode,
    saveChanges,
    cancelChanges,
    resetToDefaults,
    updateDraft,
  } = useEditableSections();

  useEffect(() => {
    // Enable smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Edit Mode Toolbar */}
      <EditModeToolbar
        isEditMode={isEditMode}
        onEnterEdit={enterEditMode}
        onSave={saveChanges}
        onCancel={cancelChanges}
        onReset={resetToDefaults}
      />

      {/* Hero Section */}
      <section className="hero-gradient relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        {/* Floating decorative hearts */}
        <div className="absolute top-20 left-10 floating-slow">
          <Heart className="w-12 h-12 text-powder-blue/40 fill-powder-blue/20" />
        </div>
        <div className="absolute top-40 right-20 floating-medium">
          <Heart className="w-8 h-8 text-light-blue/40 fill-light-blue/20" />
        </div>
        <div className="absolute bottom-32 left-1/4 floating-fast">
          <Flower2 className="w-10 h-10 text-powder-blue/40" />
        </div>
        <div className="absolute bottom-20 right-1/3 floating-slow">
          <Flower2 className="w-14 h-14 text-light-blue/40" />
        </div>

        {/* Wildflowers decoration */}
        <img
          src="/assets/generated/wildflowers-cluster.dim_1200x600.png"
          alt=""
          className="absolute bottom-0 left-0 w-full h-48 object-cover opacity-30"
        />

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="mb-8 floating-slow inline-block">
            <img
              src="/assets/generated/hearts-set.dim_512x512.png"
              alt=""
              className="w-24 h-24 mx-auto opacity-80"
            />
          </div>
          <h1 className="hero-title text-5xl md:text-7xl mb-6 text-powder-blue-dark">
            To My Favorite Person:
          </h1>
          <h2 className="hero-title text-4xl md:text-6xl mb-12 text-light-blue-dark">
            Happy Valentine's Day, Gullooo!!
          </h2>
          <Button
            onClick={() => scrollToSection('moments')}
            size="lg"
            className="journey-button text-lg px-8 py-6 rounded-full shadow-soft"
          >
            Our Journey
          </Button>
        </div>
      </section>

      {/* Floral Divider */}
      <div className="w-full py-8">
        <img
          src="/assets/generated/floral-divider.dim_1600x200.png"
          alt=""
          className="w-full h-16 object-contain opacity-60"
        />
      </div>

      {/* Photo Memories Section */}
      <section id="moments" className="section-padding bg-cream">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="inline-block floating-medium mb-4">
              <Flower2 className="w-12 h-12 text-powder-blue mx-auto" />
            </div>
            <h2 className="section-title text-4xl md:text-5xl text-powder-blue-dark">
              Moments with You
            </h2>
            {isEditMode && (
              <p className="text-powder-blue-dark/70 mt-4">
                Upload your own photos or use image URLs, and add captions
              </p>
            )}
          </div>

          <EditableGallery
            items={content.gallery}
            isEditMode={isEditMode}
            onChange={(gallery) => updateDraft({ gallery })}
          />
        </div>
      </section>

      {/* Floral Divider */}
      <div className="w-full py-8">
        <img
          src="/assets/generated/floral-divider.dim_1600x200.png"
          alt=""
          className="w-full h-16 object-contain opacity-60 transform rotate-180"
        />
      </div>

      {/* Why I Love You Section */}
      <section className="section-padding bg-light-blue/10">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="inline-block floating-slow mb-4">
              <Heart className="w-12 h-12 text-powder-blue fill-powder-blue/30" />
            </div>
            <h2 className="section-title text-4xl md:text-5xl text-powder-blue-dark">
              Why I Love You
            </h2>
            {isEditMode && (
              <p className="text-powder-blue-dark/70 mt-4">
                Edit the 4 reasons why you love them
              </p>
            )}
          </div>

          <EditableLoveReasons
            reasons={content.loveReasons}
            isEditMode={isEditMode}
            onChange={(loveReasons) => updateDraft({ loveReasons })}
          />
        </div>
      </section>

      {/* Floral Divider */}
      <div className="w-full py-8">
        <img
          src="/assets/generated/floral-divider.dim_1600x200.png"
          alt=""
          className="w-full h-16 object-contain opacity-60"
        />
      </div>

      {/* Love Letter Section */}
      <section className="section-padding bg-cream">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-12">
            <div className="inline-block floating-fast mb-4">
              <Heart className="w-12 h-12 text-powder-blue fill-powder-blue/30" />
            </div>
            <h2 className="section-title text-4xl md:text-5xl text-powder-blue-dark">
              A Letter for You
            </h2>
            {isEditMode && (
              <p className="text-powder-blue-dark/70 mt-4">
                Edit, add, remove, or reorder paragraphs
              </p>
            )}
          </div>

          <EditableLoveLetter
            paragraphs={content.loveLetter}
            isEditMode={isEditMode}
            onChange={(loveLetter) => updateDraft({ loveLetter })}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-powder-blue/20 py-8 text-center">
        <div className="container-custom">
          <div className="flex items-center justify-center gap-2 text-powder-blue-dark/70">
            <span>Built with</span>
            <Heart className="w-4 h-4 fill-powder-blue text-powder-blue" />
            <span>using</span>
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-powder-blue transition-colors"
            >
              caffeine.ai
            </a>
          </div>
          <p className="text-powder-blue-dark/60 text-sm mt-2">
            © {new Date().getFullYear()} • Made with endless love
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
