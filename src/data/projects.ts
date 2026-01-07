import resumeData from './resume.json';

export interface Diagram {
  id: string;
  title: string;
  mermaid?: string;
  image?: string;
  description?: string;
}

export type PTSRType = 'Problem' | 'Thinking' | 'Solution' | 'Result';

export interface PTSRStep {
  type: PTSRType;
  title: string;
  description: string;
  image?: string | null;
  diagram?: string | null; // Mermaid 다이어그램 코드
  diagramId?: string;
}

export interface CaseStudy {
  title: string;
  category: string;
  ptsr: PTSRStep[];
  diagrams: Diagram[];
}

export interface ProjectData {
  id: string;
  name: string;
  role: string;
  period: string;
  projectPeriod: string;
  description: string;
  concept: string;
  techStack: string[];
  caseStudies: CaseStudy[];
}

// resume.json 데이터를 ProjectData로 변환
function transformResumeData(): ProjectData[] {
  return resumeData.workExperience.map((work) => {
    const caseStudies: CaseStudy[] = work.caseStudies.map((caseStudy) => {
      const ptsr: PTSRStep[] = [];
      const diagrams: Diagram[] = [];
      
      // PTSR 순서: Problem -> Thinking -> Solution -> Result
      const ptsrOrder: Array<{ key: keyof typeof caseStudy.ptsr; type: PTSRType }> = [
        { key: 'problem', type: 'Problem' },
        { key: 'thinking', type: 'Thinking' },
        { key: 'solution', type: 'Solution' },
        { key: 'result', type: 'Result' },
      ];

      ptsrOrder.forEach(({ key, type }) => {
        const step = caseStudy.ptsr[key] as any; // resume.json의 동적 구조를 위해 any 사용
        if (step) {
          const stepId = `${caseStudy.title.toLowerCase().replace(/\s+/g, '-')}-${type.toLowerCase()}`;
          const hasImage = step.image && step.image !== null;
          const hasDiagram = step.diagram && step.diagram !== null;
          
          ptsr.push({
            type,
            title: caseStudy.title,
            description: step.text,
            image: step.image || null,
            diagram: step.diagram || null,
            diagramId: (hasImage || hasDiagram) ? stepId : undefined,
          });

          // 이미지가 있으면 다이어그램으로 추가
          if (hasImage) {
            diagrams.push({
              id: stepId,
              title: `${caseStudy.title} - ${type}`,
              image: step.image,
            });
          }
          
          // Mermaid 다이어그램이 있으면 다이어그램으로 추가
          if (hasDiagram) {
            diagrams.push({
              id: stepId,
              title: `${caseStudy.title} - ${type}`,
              mermaid: step.diagram,
            });
          }
        }
      });

      return {
        title: caseStudy.title,
        category: caseStudy.category,
        ptsr,
        diagrams,
      };
    });

    return {
      id: work.id,
      name: work.projectName,
      role: work.role,
      period: work.period,
      projectPeriod: work.projectPeriod,
      description: work.summary,
      concept: work.techStack.join(' & '), // 임시로 techStack으로 concept 생성
      techStack: work.techStack,
      caseStudies,
    };
  });
}

export const projects: ProjectData[] = transformResumeData();
