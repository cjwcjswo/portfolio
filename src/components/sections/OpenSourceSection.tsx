import { motion } from 'framer-motion';
import ProjectCard from '../ProjectCard';
import { projects } from '../../data/projects';

export default function OpenSourceSection() {
  // central 프로젝트 찾기
  const centralProject = projects.find(p => p.id === 'central');

  if (!centralProject) {
    return null;
  }

  return (
    <section id="open-source" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-mono text-accent-keyword mb-4">Open Source & R&D</h2>
          <p className="text-text-secondary">Code Quality & Tooling</p>
        </motion.div>

        <ProjectCard project={centralProject} />
      </div>
    </section>
  );
}
