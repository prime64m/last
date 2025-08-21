import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Krishi Bazaar',
    description: 'A marketplace platform built for farmers to sell their products directly to businesses, eliminating middlemen and promoting direct sales.',
    image: '/api/placeholder/600/400',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://krishibazar.vercel.app/',
    githubUrl: 'https://github.com/prime64m/krishibazaar',
    featured: true,
  },
  {
    id: 2,
    title: 'Portfolio Website v2',
    description: 'Second iteration of my personal portfolio website built with modern technologies and responsive design.',
    image: '/api/placeholder/600/400',
    technologies: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS'],
    demoUrl: 'https://priyansh02.vercel.app',
    githubUrl: 'https://github.com/prime64m/portupdate',
    featured: true,
  },
  {
    id: 3,
    title: 'Marketplace Platform',
    description: 'A real-time group project listing marketplace with advanced features for connecting buyers and sellers.',
    image: '/api/placeholder/600/400',
    technologies: ['React', 'Vite', 'JavaScript'],
    demoUrl: 'https://krishi-marketplace.vercel.app/',
    githubUrl: 'https://github.com/prime64m/marketplace',
    featured: false,
  },
  {
    id: 4,
    title: 'GDG Website',
    description: 'A website developed for Google Developer Groups community with modern design and functionality.',
    image: '/api/placeholder/600/400',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://prime64m.github.io/gdg_website/',
    githubUrl: 'https://github.com/prime64m/gdg_website',
    featured: false,
  },
  {
    id: 5,
    title: 'Trip Nest',
    description: 'A travel planning application to help users organize and manage their trips efficiently.',
    image: '/api/placeholder/600/400',
    technologies: ['React', 'JavaScript', 'CSS'],
    demoUrl: 'https://tripnestx.vercel.app/',
    githubUrl: 'https://github.com/prime64m/trip_nest',
    featured: false,
  },
  {
    id: 6,
    title: 'Portfolio v1',
    description: 'First iteration of my personal website showcasing early web development skills.',
    image: '/api/placeholder/600/400',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://alokk.vercel.app/',
    githubUrl: 'https://github.com/prime64m/priyansh',
    featured: false,
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
    },
  };

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient-primary mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore my latest creations that showcase the perfect blend of creativity, 
            technology, and user experience design.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className={`${project.featured ? 'lg:col-span-1' : ''}`}
            >
              <Card className="glass overflow-hidden group h-full">
                <div className="relative overflow-hidden">
                  <div className="aspect-video bg-gradient-card flex items-center justify-center">
                    <div className="text-muted-foreground text-6xl">🖼️</div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-gradient-primary transition-all duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-muted rounded-full text-xs font-medium text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* ✅ Fixed buttons with working links */}
                  <div className="flex gap-3">
                    <Button
                      asChild
                      size="sm"
                      className="bg-gradient-primary hover:shadow-neon-primary text-primary-foreground border-0 transition-all duration-300 hover:scale-105"
                    >
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-muted hover:border-primary hover:text-primary transition-all duration-300 hover:scale-105"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8 py-4 transition-all duration-300 hover:scale-105 hover:shadow-neon-primary"
          >
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
