import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const skills = [
  {
    category: 'Frontend',
    color: '#00ffff',
    items: [
      { name: 'JavaScript (ES6+)', level: 80 },
      { name: 'React', level: 80 },
      { name: 'HTML/CSS', level: 95 },
      { name: 'TypeScript', level: 60 },
      { name: 'Next.js', level: 80 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    category: 'Backend & Tools',
    color: '#ff006e',
    items: [
      { name: 'Node.js', level: 70 },
      { name: 'Git/GitHub', level: 85 },
      { name: 'Vite', level: 80 },
      { name: 'Vercel', level: 75 },
      { name: 'Figma', level: 65 },
      { name: 'VS Code', level: 95 },
    ],
  },
  {
    category: 'Programming',
    color: '#fb8500',
    items: [
      { name: 'C++', level: 80 },
      { name: 'JavaScript', level: 90 },
      { name: 'TypeScript', level: 75 },
      { name: 'Problem Solving', level: 85 },
      { name: 'Data Structures', level: 80 },
      { name: 'Algorithms', level: 60 },
    ],
  },
  {
    category: 'Learning & Exploring',
    color: '#8338ec',
    items: [
      { name: 'Three.js', level: 60 },
      { name: 'WebGL', level: 55 },
      { name: 'Advanced React', level: 60 },
      { name: 'Full Stack Development', level: 50 },
      { name: 'UI/UX Design', level: 80 },
      { name: 'DevOps', level: 50 },
    ],
  },
];

function SkillSphere({ position, color }: any) {
  const meshRef = useRef<any>();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.2}
          transparent
          opacity={0.8}
        />
      </mesh>
    </Float>
  );
}

function Skills3D() {
  return (
    <Canvas camera={{ position: [0, 0, 8] }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} color="#00ffff" intensity={1} />
      <pointLight position={[-10, -10, -10]} color="#ff006e" intensity={0.8} />

      <SkillSphere position={[-2, 1, 0]} color="#00ffff" />
      <SkillSphere position={[2, -0.5, -1]} color="#ff006e" />
      <SkillSphere position={[0, 1.5, 1]} color="#fb8500" />
      <SkillSphere position={[-1.5, -1, 2]} color="#8338ec" />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1}
      />
    </Canvas>
  );
}

export default function Skills() {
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
    hidden: { opacity: 0, y: 50, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
    },
  };

  return (
    <section id="skills" className="py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient-accent mb-6">
            Skills & Technologies
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for creating cutting-edge digital experiences
            that push the boundaries of web technology.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="h-96"
          >
            <Skills3D />
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid gap-6"
          >
            {skills.map((skillGroup) => (
              <motion.div
                key={skillGroup.category}
                variants={cardVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass p-6 rounded-xl group"
              >
                <h3
                  className="text-xl font-bold mb-4 flex items-center gap-3"
                  style={{ color: skillGroup.color }}
                >
                  <div
                    className="w-3 h-3 rounded-full animate-pulse-glow"
                    style={{
                      backgroundColor: skillGroup.color,
                      boxShadow: `0 0 10px ${skillGroup.color}`,
                    }}
                  />
                  {skillGroup.category}
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: skillIndex * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.05 }}
                      className="relative bg-muted rounded-lg p-3 text-center text-sm font-medium 
                                 hover:bg-gradient-card transition-all duration-300 cursor-pointer group"
                    >
                      {/* Skill name */}
                      <span>{skill.name}</span>

                      {/* Hover percentage overlay */}
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        className="absolute inset-0 flex items-center justify-center 
                                   bg-black/70 text-white text-xs font-bold rounded-lg opacity-0 
                                   group-hover:opacity-100 transition-all duration-300"
                      >
                        {skill.level}%
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
