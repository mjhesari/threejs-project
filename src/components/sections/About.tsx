'use client';

import { motion } from 'framer-motion';
import { Code, Database, Globe, Smartphone, Zap, Palette } from 'lucide-react';

const skills = [
  {
    name: 'Frontend',
    icon: Code,
    color: 'from-blue-500 to-cyan-500',
    description: 'React, Next.js, TypeScript',
  },
  {
    name: 'Backend',
    icon: Database,
    color: 'from-green-500 to-emerald-500',
    description: 'Node.js, Python, APIs',
  },
  {
    name: 'Full Stack',
    icon: Globe,
    color: 'from-purple-500 to-pink-500',
    description: 'End-to-end solutions',
  },
  {
    name: 'Mobile',
    icon: Smartphone,
    color: 'from-orange-500 to-red-500',
    description: 'React Native, Flutter',
  },
  {
    name: 'Performance',
    icon: Zap,
    color: 'from-yellow-500 to-orange-500',
    description: 'Optimization & Speed',
  },
  {
    name: 'Design',
    icon: Palette,
    color: 'from-pink-500 to-purple-500',
    description: 'UI/UX, Figma, Tailwind',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen py-24 px-4 bg-gradient-to-b from-black via-gray-900 to-black"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-8 text-white">
            About{' '}
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto font-light leading-relaxed">
            Passionate developer crafting digital experiences with modern
            technologies
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black mb-12 text-white">
              Turning Ideas Into{' '}
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Reality
              </span>
            </h3>
            <div className="space-y-8 text-gray-300 text-lg leading-relaxed font-light">
              <p>
                I&apos;m a full-stack developer with a passion for creating
                immersive digital experiences. With expertise in React, Next.js,
                Three.js, and modern web technologies, I bring creative ideas to
                life through clean code and innovative solutions.
              </p>
              <p>
                My journey in web development started with curiosity and has
                evolved into a professional pursuit of excellence. I believe in
                writing maintainable code, creating user-friendly interfaces,
                and staying up-to-date with the latest industry trends and
                technologies.
              </p>
              <p>
                When I&apos;m not coding, you can find me exploring new
                technologies, contributing to open-source projects, or sharing
                knowledge with the developer community.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-8"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-white/20"
              >
                <div
                  className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${skill.color} flex items-center justify-center shadow-2xl`}
                >
                  <skill.icon size={36} className="text-white" />
                </div>
                <h4 className="text-white font-bold text-xl mb-3">
                  {skill.name}
                </h4>
                <p className="text-gray-400 text-sm font-light">
                  {skill.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black mb-16 text-white">
            Technologies I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
            {[
              'React',
              'Next.js',
              'TypeScript',
              'Node.js',
              'Three.js',
              'Tailwind CSS',
              'MongoDB',
              'PostgreSQL',
              'AWS',
              'Docker',
              'Git',
              'Figma',
              'Python',
              'GraphQL',
            ].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-full text-gray-300 hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-white/20 font-medium text-lg"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
