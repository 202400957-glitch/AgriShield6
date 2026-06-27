import React from 'react';
import { AlertOctagon, CheckCircle } from 'lucide-react';

export const ResearchOutbreaks: React.FC = () => {
  const researchArticles = [
    {
      title: 'Cassava Mosaic Disease (CMD) Vector Control Protocols',
      category: 'Pathology & Entomology',
      botanical: 'Whitefly (Bemisia tabaci) Vectors',
      symptoms: [
        'Chlorotic mosaic patterns on leaf blades',
        'Leaf twisting, deformation, and wrinkling anomalies',
        'Substantial stunting of stem cuttings'
      ],
      remedies: [
        'Plant CMD-resistant stem clones',
        'Quarantine affected propagation vectors',
        'Utilize neem extracts on early whitefly vectors'
      ]
    },
    {
      title: 'Coffee Leaf Rust (CLR) Preventive Spraying Routines',
      category: 'Mycology & Agronomy',
      botanical: 'Hemileia vastatrix Fungus',
      symptoms: [
        'Orange-yellow powdery spores on underside leaves',
        'Chlorotic lesions on upper foliage surface',
        'Premature defoliation resulting in bare branches'
      ],
      remedies: [
        'Spray copper-based contact fungicides early season',
        'Prune lower canopies for high aeration matrix',
        'Replace with Ruiru 11 rust-resistant hybrid strains'
      ]
    },
    {
      title: 'Maize Lethal Necrosis (MLN) Field Containment Matrix',
      category: 'Synergistic Virology',
      botanical: 'MCMV + SCMV double infection',
      symptoms: [
        'Yellowing and chlorotic streaks beginning from leaf bases',
        'Foliage margin necrosis moving inward to midrib',
        'Dry, rotted cobs with deformed kernel matrices'
      ],
      remedies: [
        'Enforce strict non-cereal crop rotation cycles',
        'Destroy weed host flanking grasses',
        'Deploy vector control systemic seeds'
      ]
    }
  ];

  return (
    <div className="p-8 space-y-8 bg-[#ffffff] dark:bg-[#020617] min-h-[calc(100vh-80px)] theme-transition">
      
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Research & Outbreaks Database</h2>
        <p className="text-xs text-slate-500 font-medium mt-1">Scientific bulletins, diagnostic guidelines, and recovery protocols for Sub-Saharan crops</p>
      </div>

      {/* Database list grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {researchArticles.map((article) => (
          <div key={article.title} className="p-6 rounded-2xl premium-card card-light dark:card-dark flex flex-col justify-between min-h-[380px]">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-850 pb-3 theme-transition">
                <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-450">{article.category}</span>
                <span className="text-[10px] text-slate-450 dark:text-slate-400 font-bold italic">{article.botanical}</span>
              </div>
              
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 leading-snug">{article.title}</h3>
              
              {/* Symptoms */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-455 dark:text-slate-450 font-bold uppercase tracking-wider block flex items-center gap-1">
                  <AlertOctagon size={12} className="text-red-500" />
                  Pathology Symptoms
                </span>
                <ul className="space-y-1.5 pl-1">
                  {article.symptoms.map((sym, idx) => (
                    <li key={idx} className="text-[11px] text-slate-600 dark:text-slate-400 flex items-start gap-1.5 font-medium leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-650 mt-1.5 shrink-0" />
                      {sym}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Remedies */}
            <div className="mt-4 pt-4 border-t border-slate-200/60 dark:border-slate-850 space-y-2 theme-transition">
              <span className="text-[10px] text-slate-455 dark:text-slate-450 font-bold uppercase tracking-wider block flex items-center gap-1">
                <CheckCircle size={12} className="text-emerald-500" />
                Agronomist Mitigation Steps
              </span>
              <ul className="space-y-1 pl-1">
                {article.remedies.map((rem, idx) => (
                  <li key={idx} className="text-[11px] text-slate-700 dark:text-slate-400 flex items-start gap-1.5 font-semibold">
                    <span className="text-emerald-600 dark:text-emerald-450 font-bold">{idx + 1}.</span>
                    {rem}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
