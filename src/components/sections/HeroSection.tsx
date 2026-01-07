import { motion } from 'framer-motion';
import { useTypewriter } from '../../hooks/useTypewriter';
import CodeBlock from '../CodeBlock';
import { FaGithub, FaFileDownload } from 'react-icons/fa';
import resumeData from '../../data/resume.json';

export default function HeroSection() {
  const { displayedText: whoamiText, isTyping: whoamiTyping } = useTypewriter('whoami', 100);
  const nameReady = !whoamiTyping && whoamiText === 'whoami';
  const { displayedText: nameText, isTyping: nameTyping } = useTypewriter(
    'Choi Jin-woo (Server Architect, 8+ Years)',
    50,
    nameReady
  );
  const echoReady = nameReady && !nameTyping && nameText.length > 0;
  const { displayedText: echoText, isTyping: echoTyping } = useTypewriter(
    'echo $MISSION',
    100,
    echoReady
  );
  const missionReady = echoReady && !echoTyping && echoText === 'echo $MISSION';
  const { displayedText: missionText } = useTypewriter(
    '"Development Productivity leads to Player Experience."',
    30,
    missionReady
  );

  const terminalCode = `> ${whoamiText}${nameReady && nameText ? '\n' + nameText : ''}
> ${echoText}${missionReady && missionText ? '\n' + missionText : ''}`;

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl w-full space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <h1 className="text-5xl md:text-6xl font-mono text-accent-keyword">
            {resumeData.profile.engName}
          </h1>
          <p className="text-2xl md:text-3xl font-mono text-accent">
            {resumeData.profile.title}
          </p>
          <p className="text-lg text-text-secondary mt-4 max-w-2xl mx-auto">
            {resumeData.introduction.catchphrase}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CodeBlock code={terminalCode} language="bash" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-accent-keyword text-white rounded font-mono hover:bg-accent-keyword/80 transition-colors"
            aria-label="프로젝트 섹션으로 이동"
          >
            View Projects
          </a>
          <a
            href={resumeData.profile.channels.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-[#2D2D2D] border border-border text-text-primary rounded font-mono hover:bg-[#3D3D3D] transition-colors flex items-center gap-2"
          >
            <FaGithub /> GitHub
          </a>
          <button
            className="px-6 py-3 bg-[#2D2D2D] border border-border text-text-primary rounded font-mono hover:bg-[#3D3D3D] transition-colors flex items-center gap-2"
          >
            <FaFileDownload /> Resume
          </button>
        </motion.div>
      </div>
    </section>
  );
}

