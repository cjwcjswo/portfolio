import { motion } from 'framer-motion';
import { FaGithub, FaEnvelope, FaBlog } from 'react-icons/fa';
import resumeData from '../../data/resume.json';

export default function FooterSection() {
  const { profile } = resumeData;

  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-6"
        >
          <h2 className="text-2xl font-mono text-accent-keyword">Contact</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href={`mailto:${profile.contact.email}`}
              className="flex items-center gap-2 text-text-primary hover:text-accent transition-colors"
            >
              <FaEnvelope />
              <span className="font-mono">{profile.contact.email}</span>
            </a>
            <a
              href={profile.channels.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-text-primary hover:text-accent transition-colors"
            >
              <FaGithub />
              <span className="font-mono">GitHub</span>
            </a>
            <a
              href={profile.channels.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-text-primary hover:text-accent transition-colors"
            >
              <FaBlog />
              <span className="font-mono">Blog</span>
            </a>
          </div>
          <p className="text-text-secondary text-sm font-mono mt-8">
            © {new Date().getFullYear()} {profile.engName}. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

