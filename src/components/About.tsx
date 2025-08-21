import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

// These components must be inside Canvas context to use useFrame
function AnimatedSphere({ position }: { position: [number, number, number] }) {
  const sphereRef = useRef<any>();

  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x += 0.01;
      sphereRef.current.rotation.y += 0.01;
      sphereRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={sphereRef} position={position}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.2} />
      </mesh>
    </Float>
  );
}

function AnimatedBox({ position }: { position: [number, number, number] }) {
  const boxRef = useRef<any>();

  useFrame(() => {
    if (boxRef.current) {
      boxRef.current.rotation.x += 0.015;
      boxRef.current.rotation.z += 0.01;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={boxRef} position={position}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color="#ff006e" emissive="#ff006e" emissiveIntensity={0.2} />
      </mesh>
    </Float>
  );
}

function AnimatedTorus({ position }: { position: [number, number, number] }) {
  const torusRef = useRef<any>();

  useFrame(() => {
    if (torusRef.current) {
      torusRef.current.rotation.x += 0.02;
      torusRef.current.rotation.y += 0.01;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={2}>
      <mesh ref={torusRef} position={position}>
        <torusGeometry args={[0.6, 0.2, 16, 100]} />
        <meshStandardMaterial color="#fb8500" emissive="#fb8500" emissiveIntensity={0.2} />
      </mesh>
    </Float>
  );
}

function FloatingShapes() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} color="#00ffff" intensity={1} />
      <pointLight position={[-10, -10, -10]} color="#ff006e" intensity={0.8} />

      <AnimatedSphere position={[-1.5, 0, 0]} />
      <AnimatedBox position={[1.5, 0.5, -0.5]} />
      <AnimatedTorus position={[0, -1, 1]} />

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2} />
    </Canvas>
  );
}

export default function About() {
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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* 3D Text Animation */}
          <motion.div variants={itemVariants} className="h-64 lg:h-96">
            <FloatingShapes />
          </motion.div>

          {/* Content */}
          <div className="space-y-6">
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold text-gradient-secondary mb-6"
            >
              About Me
            </motion.h2>

            <motion.div variants={itemVariants} className="space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Hi! I am Priyanshu, a passionate fifth-semester engineering
                student who loves bringing ideas to life on the web. My journey
                into web development began just last year, and it's been an exciting 
                ride of learning and creating ever since!
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                From building projects that solve real-world problems to collaborating in hackathons,
                I have embraced every opportunity to grow as a developer. These experiences have not only
                sharpened my technical skills but also fueled my curiosity to explore new tools and technologies.
                Right now, I am focused on crafting functional, user-friendly web experiences and discovering
                the endless possibilities of coding.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 mt-8">
              <div className="glass p-4 rounded-lg">
                <h3 className="text-2xl font-bold text-primary mb-2">1+</h3>
                <p className="text-muted-foreground">Year Experience</p>
              </div>
              <div className="glass p-4 rounded-lg">
                <h3 className="text-2xl font-bold text-secondary mb-2">6+</h3>
                <p className="text-muted-foreground">Projects Completed</p>
              </div>
              <div className="glass p-4 rounded-lg">
                <h3 className="text-2xl font-bold text-accent mb-2">5+</h3>
                <p className="text-muted-foreground">Technologies</p>
              </div>
              <div className="glass p-4 rounded-lg">
                <h3 className="text-2xl font-bold text-primary mb-2">∞</h3>
                <p className="text-muted-foreground">Learning</p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mt-6">
              {['JavaScript (ES6+)', 'React', 'Node.js', 'TypeScript', 'HTML/CSS', 'C++'].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-gradient-card border border-glass-border rounded-full text-sm font-medium hover:shadow-neon-primary transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}