import React from "react";

const templates = [
  {
    id: "modern-business",
    name: "Modern Business",
    description: "Clean and professional design for corporate presentations",
    colors: { 
      primary: "#2563EB", 
      secondary: "#1E40AF", 
      bg: "#F8FAFC",
      accent: "#60A5FA"
    },
    preview: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    fontFamily: "Arial"
  },
  {
    id: "creative-bold",
    name: "Creative Bold",
    description: "Vibrant and eye-catching for innovative ideas",
    colors: { 
      primary: "#EC4899", 
      secondary: "#DB2777", 
      bg: "#FDF2F8",
      accent: "#F472B6"
    },
    preview: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    fontFamily: "Verdana"
  },
  {
    id: "corporate-classic",
    name: "Corporate Classic",
    description: "Traditional business style with authority",
    colors: { 
      primary: "#1F4788", 
      secondary: "#0F2F5F", 
      bg: "#F1F5F9",
      accent: "#3B82F6"
    },
    preview: "linear-gradient(135deg, #4b6cb7 0%, #182848 100%)",
    fontFamily: "Times New Roman"
  },
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Simple and elegant with refined aesthetics",
    colors: { 
      primary: "#374151", 
      secondary: "#1F2937", 
      bg: "#FFFFFF",
      accent: "#6B7280"
    },
    preview: "linear-gradient(135deg, #e0e0e0 0%, #757575 100%)",
    fontFamily: "Helvetica"
  },
  {
    id: "nature-green",
    name: "Nature",
    description: "Calm and organic with earth tones",
    colors: { 
      primary: "#059669", 
      secondary: "#047857", 
      bg: "#ECFDF5",
      accent: "#34D399"
    },
    preview: "linear-gradient(135deg, #a8e063 0%, #56ab2f 100%)",
    fontFamily: "Georgia"
  },
  {
    id: "tech-futuristic",
    name: "Tech Futuristic",
    description: "Modern technology theme with sharp edges",
    colors: { 
      primary: "#06B6D4", 
      secondary: "#0891B2", 
      bg: "#ECFEFF",
      accent: "#22D3EE"
    },
    preview: "linear-gradient(135deg, #00d2ff 0%, #3a47d5 100%)",
    fontFamily: "Courier New"
  },
  {
    id: "sunset-warm",
    name: "Sunset Warm",
    description: "Warm and inviting with sunset colors",
    colors: { 
      primary: "#F59E0B", 
      secondary: "#D97706", 
      bg: "#FEF3C7",
      accent: "#FCD34D"
    },
    preview: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    fontFamily: "Arial"
  },
  {
    id: "dark-professional",
    name: "Dark Professional",
    description: "Sleek dark theme for modern presentations",
    colors: { 
      primary: "#10B981", 
      secondary: "#059669", 
      bg: "#111827",
      accent: "#34D399"
    },
    preview: "linear-gradient(135deg, #232526 0%, #414345 100%)",
    fontFamily: "Arial"
  },
];

const TemplateSelector = ({ selectedTemplate, onSelectTemplate }) => {
  const handleTemplateClick = (template) => {
    // Toggle: if already selected, unselect it
    if (selectedTemplate?.id === template.id) {
      onSelectTemplate(null);
    } else {
      onSelectTemplate(template);
    }
  };

  return (
    <div className="mb-6 animate-fadeIn">
      <h3 className="text-white text-xl font-semibold mb-4 flex items-center gap-2">
        🎨 Choose Your Presentation Style
        {selectedTemplate && (
          <span className="text-sm font-normal text-white/70">
            (Click again to unselect)
          </span>
        )}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {templates.map((template) => {
          const isSelected = selectedTemplate?.id === template.id;
          
          return (
            <div
              key={template.id}
              onClick={() => handleTemplateClick(template)}
              className={`cursor-pointer rounded-xl p-4 transition-all transform hover:scale-105 ${
                isSelected
                  ? "ring-4 ring-white/60 bg-white/20 shadow-2xl"
                  : "bg-white/10 hover:bg-white/15"
              } backdrop-blur-sm border border-white/20`}
            >
              {/* Preview Box */}
              <div
                className="h-20 rounded-lg mb-3 shadow-lg relative overflow-hidden"
                style={{ background: template.preview }}
              >
                {/* Mini slide preview */}
                <div className="absolute inset-0 p-2 flex flex-col justify-between">
                  <div className="w-full h-1 rounded" style={{background: template.colors.primary}}></div>
                  <div className="space-y-1">
                    <div className="w-3/4 h-1 rounded bg-white/40"></div>
                    <div className="w-1/2 h-1 rounded bg-white/30"></div>
                  </div>
                </div>
              </div>

              {/* Template Info */}
              <h4 className="text-white font-semibold text-sm mb-1">
                {template.name}
              </h4>
              <p className="text-white/70 text-xs line-clamp-2">
                {template.description}
              </p>

              {/* Selected Badge */}
              {isSelected && (
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-green-400 text-xs font-semibold">
                    <span>✓</span> Selected
                  </div>
                  <span className="text-white/50 text-xs">Click to unselect</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TemplateSelector;
export { templates };
