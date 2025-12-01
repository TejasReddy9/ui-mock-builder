import React, { useRef } from 'react';
import { useStore } from '../../store/useStore';
import { Button } from '@/components/ui/button';

export const ProjectControls = () => {
  // Get state and the new action from the store
  const components = useStore((state) => state.components);
  const loadProject = useStore((state) => state.loadProject);

  // We need a ref to trigger the hidden file input
  const fileInputRef = useRef(null);

  // --- EXPORT LOGIC ---
  const handleExport = () => {
    // Get the current component state
    const projectData = JSON.stringify(components, null, 2); // 'null, 2' for pretty-printing

    // Create a blob (a file in memory)
    const blob = new Blob([projectData], { type: 'application/json' });

    // Create a temporary URL
    const url = URL.createObjectURL(blob);

    // Create a temporary link element to trigger the download
    const a = document.createElement('a');
    a.href = url;
    a.download = 'uimock-project.json'; // The downloaded file name
    document.body.appendChild(a);
    a.click();

    // Clean up the temporary link and URL
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // --- LOAD LOGIC ---
  const handleLoadClick = () => {
    // Trigger the hidden file input
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const fileContent = e.target.result;
        const newComponents = JSON.parse(fileContent);

        // Validate if it's an array (basic check)
        if (Array.isArray(newComponents)) {
          // Use our new store action to load the project
          loadProject(newComponents);
        } else {
          alert('Error: Invalid project file format.');
        }
      } catch (error) {
        alert('Error reading or parsing file: ' + error.message);
      }
    };
    reader.readAsText(file);

    // Reset the file input so you can load the same file again
    event.target.value = null;
  };

  return (
    <div className='flex gap-4'>
      <Button variant='outline' onClick={handleExport}>
        Export Project
      </Button>
      <Button variant='outline' onClick={handleLoadClick}>
        Load Project
      </Button>

      {/* This is hidden but functional */}
      <input
        type='file'
        ref={fileInputRef}
        onChange={handleFileChange}
        accept='.json'
        className='hidden'
      />
    </div>
  );
};
