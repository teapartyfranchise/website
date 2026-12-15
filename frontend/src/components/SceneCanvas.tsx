import { Component, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

// Mount only for an approved product scene. The fallback stays available on devices without WebGL.
export function SceneCanvas({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  return (
    <SceneBoundary fallback={fallback}>
      <Canvas dpr={[1, 1.5]} frameloop="demand" fallback={fallback} camera={{ position: [0, 0, 5], fov: 45 }}>
        {children}
      </Canvas>
    </SceneBoundary>
  );
}
