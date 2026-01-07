import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Lightbulb, Wrench, Rocket } from 'lucide-react';
import DiagramViewer from './DiagramViewer';
import { ProjectData, PTSRType } from '../data/projects';

const PTSR_CONFIG: Record<PTSRType, { icon: typeof AlertTriangle; color: string; label: string }> = {
  Problem: { 
    icon: AlertTriangle, 
    color: 'text-red-400', 
    label: 'Problem' 
  },
  Thinking: { 
    icon: Lightbulb, 
    color: 'text-yellow-400', 
    label: 'Thinking' 
  },
  Solution: { 
    icon: Wrench, 
    color: 'text-blue-400', 
    label: 'Solution' 
  },
  Result: { 
    icon: Rocket, 
    color: 'text-green-400', 
    label: 'Result' 
  },
};

interface ProjectCardProps {
  project: ProjectData;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  // 각 caseStudy별로 activeStep 관리
  const [activeCaseStudyIndex, setActiveCaseStudyIndex] = useState(0);
  const [activeStepTypes, setActiveStepTypes] = useState<Record<number, PTSRType>>({});

  const activeCaseStudy = project.caseStudies[activeCaseStudyIndex];
  
  // 현재 caseStudy의 activeStep 가져오기 (없으면 첫 번째 step)
  const getActiveStepType = (caseIndex: number): PTSRType => {
    return activeStepTypes[caseIndex] || activeCaseStudy.ptsr[0]?.type || 'Problem';
  };

  const activeStepType = getActiveStepType(activeCaseStudyIndex);
  const activeStep = activeCaseStudy.ptsr.find(step => step.type === activeStepType) || activeCaseStudy.ptsr[0];
  
  // 현재 step과 연결된 다이어그램 찾기
  const activeDiagram = activeStep?.diagramId 
    ? activeCaseStudy.diagrams.find(d => d.id === activeStep.diagramId)
    : null;
  
  // step에 직접 mermaid 다이어그램이 있는지 확인
  const hasDirectMermaid = activeStep?.diagram && activeStep.diagram !== null;

  const handleStepClick = (stepType: PTSRType) => {
    setActiveStepTypes(prev => ({
      ...prev,
      [activeCaseStudyIndex]: stepType,
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-24 space-y-8"
    >
      {/* Header */}
      <div className="border-b border-border pb-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <h2 className="text-2xl font-mono text-accent-keyword">{project.name}</h2>
            <p className="mt-1">
              <span className="font-mono text-[#4EC9B0]">{project.role}</span>
              <span className="text-text-secondary mx-2">•</span>
              <span className="font-mono text-[#569CD6]">{project.projectPeriod}</span>
            </p>
          </div>
          <span className="inline-block px-3 py-1 bg-accent/20 text-accent rounded font-mono text-sm">
            {project.concept}
          </span>
        </div>
        <p className="text-text-primary mt-2">{project.description}</p>
      </div>

      {/* Tech Chips */}
      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 bg-[#2D2D2D] border border-border rounded font-mono text-sm text-text-primary"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Case Studies Tabs */}
      {project.caseStudies.length > 1 && (
        <div className="flex gap-2 border-b border-border pb-2">
          {project.caseStudies.map((caseStudy, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveCaseStudyIndex(idx);
                setActiveStepTypes(prev => ({
                  ...prev,
                  [idx]: prev[idx] || caseStudy.ptsr[0]?.type || 'Problem',
                }));
              }}
              className={`px-4 py-2 font-mono text-sm transition-colors ${
                activeCaseStudyIndex === idx
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {caseStudy.title}
            </button>
          ))}
        </div>
      )}

      {/* P-T-S-R Interactive Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: P-T-S-R Tabs (4 col) */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          {activeCaseStudy.ptsr.map((step, index) => {
            const config = PTSR_CONFIG[step.type];
            const Icon = config.icon;
            const isActive = activeStepType === step.type;

            return (
              <motion.button
                key={index}
                onClick={() => handleStepClick(step.type)}
                className={`relative flex items-center gap-4 p-4 rounded-lg border text-left transition-all
                  ${isActive 
                    ? `bg-[#2D2D2D] ${config.color.replace('text-', 'border-')} ring-1 ${config.color.replace('text-', 'ring-')} ring-opacity-50` 
                    : 'bg-transparent border-border hover:bg-[#2D2D2D]/50'
                  }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Active Indicator Bar */}
                {isActive && (
                  <motion.div
                    layoutId={`active-bar-${project.id}-${activeCaseStudyIndex}`}
                    className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-lg ${config.color.replace('text-', 'bg-')}`}
                  />
                )}
                
                <div className={`p-2 rounded-md bg-[#1e1e1e] ${config.color}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <span className={`block text-xs font-mono ${config.color}`}>
                    {step.type.toUpperCase()}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Right: Content & Diagram Display (8 col) */}
        <div className="lg:col-span-8 bg-[#1E1E1E] border border-border rounded-xl p-6 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStepType}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Step Content */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className={`text-sm font-mono px-2 py-1 rounded bg-[#2D2D2D] ${PTSR_CONFIG[activeStepType].color}`}>
                    {activeCaseStudy.ptsr.findIndex(s => s.type === activeStepType) + 1} / {activeCaseStudy.ptsr.length}
                  </span>
                  <h3 className="text-xl font-bold text-text-primary">
                    {activeStep?.title || activeCaseStudy.title}
                  </h3>
                </div>
                <p className="text-text-secondary leading-relaxed whitespace-pre-line">
                  {activeStep?.description}
                </p>
              </div>

              {/* Image or Diagram */}
              {(activeStep?.image || activeStep?.diagram || activeDiagram) && (
                <div className="mt-8 border-t border-border pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-mono text-accent">Visualization</h4>
                    <span className="text-xs text-text-secondary">
                      {activeStep?.image ? 'Image' : (activeStep?.diagram || activeDiagram?.mermaid) ? 'Mermaid.js' : 'Diagram'}
                    </span>
                  </div>
                  <div className="bg-[#1a1a1a] rounded-lg p-4 border border-border/50">
                    {activeStep?.image ? (
                      <img 
                        src={activeStep.image} 
                        alt={activeStep.title}
                        className="w-full h-auto rounded"
                        onError={(e) => {
                          // 이미지 로드 실패 시 대체 처리
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : hasDirectMermaid ? (
                      <DiagramViewer diagram={activeStep.diagram!} />
                    ) : activeDiagram?.mermaid ? (
                      <DiagramViewer diagram={activeDiagram.mermaid} />
                    ) : activeDiagram?.image ? (
                      <img 
                        src={activeDiagram.image} 
                        alt={activeDiagram.title}
                        className="w-full h-auto rounded"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : null}
                  </div>
                  {(activeDiagram?.title || activeStep?.title) && (
                    <p className="text-xs text-text-secondary mt-2 text-center">
                      {activeDiagram?.title || activeStep?.title}
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
