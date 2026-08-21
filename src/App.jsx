import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import DeploymentFlow from './components/DeploymentFlow';
import Environments from './components/Environments';
import SimulatorModal from './components/SimulatorModal';
import WorkflowModal from './components/WorkflowModal';
import Footer from './components/Footer';

export default function App() {
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isYamlOpen, setIsYamlOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Navigation Bar */}
      <Navbar
        onOpenSimulator={() => setIsSimulatorOpen(true)}
        onOpenYaml={() => setIsYamlOpen(true)}
      />

      {/* Main Page Content */}
      <main style={{ flex: 1 }}>
        <Hero
          onOpenSimulator={() => setIsSimulatorOpen(true)}
          onOpenYaml={() => setIsYamlOpen(true)}
        />
        <About />
        <TechStack />
        <DeploymentFlow
          onOpenSimulator={() => setIsSimulatorOpen(true)}
        />
        <Environments />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <SimulatorModal
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
      />

      <WorkflowModal
        isOpen={isYamlOpen}
        onClose={() => setIsYamlOpen(false)}
      />

    </div>
  );
}
