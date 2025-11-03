import { useState } from 'react';
import WorkModeSelector from '../WorkModeSelector';

export default function WorkModeSelectorExample() {
  const [selectedMode, setSelectedMode] = useState<"wfh" | "onsite" | null>(null);

  return (
    <div className="p-6">
      <WorkModeSelector
        selectedMode={selectedMode}
        onSelect={(mode) => {
          setSelectedMode(mode);
          console.log('Selected work mode:', mode);
        }}
      />
    </div>
  );
}
