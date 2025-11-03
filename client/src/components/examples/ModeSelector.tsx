import { useState } from 'react';
import ModeSelector from '../ModeSelector';

export default function ModeSelectorExample() {
  const [selectedMode, setSelectedMode] = useState<"daily" | "weekly" | null>(null);

  return (
    <div className="p-6">
      <ModeSelector
        selectedMode={selectedMode}
        onSelect={(mode) => {
          setSelectedMode(mode);
          console.log('Selected mode:', mode);
        }}
      />
    </div>
  );
}
