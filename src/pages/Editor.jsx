import React from 'react';
import { Toolbox } from '../components/Toolbox/Toolbox';
import { CanvasStage } from '../components/Canvas/CanvasStage';
import { Button } from '@/components/ui/button'; // Shadcn button
import { useStore } from '../store/useStore';
import { ProjectControls } from '../components/Controls/ProjectControls';
import { PropertiesPanel } from '../components/Properties/PropertiesPanel';

export const Editor = () => {
  const { undo, redo } = useStore();

  return (
    <div className='flex h-screen w-full flex-col'>
      {/* Top Bar for Undo/Redo */}
      <header className='flex h-16 w-full items-center justify-between border-b bg-gray-50 p-4'>
        <div /> {/* Left spacer */}
        <div className='flex items-center gap-4'>
          <Button onClick={undo}>Undo</Button>
          <Button onClick={redo}>Redo</Button>
        </div>
        <ProjectControls />
      </header>

      <div className='flex flex-1 overflow-hidden'>
        {/* Left Toolbox */}
        <aside className='w-64 border-r bg-gray-50 p-4'>
          <Toolbox />
        </aside>

        {/* Main Canvas Area */}
        <main className='flex-1 overflow-auto bg-gray-200'>
          <CanvasStage />
        </main>

        {/* Right Properties Panel */}
        <aside className='w-72 border-l bg-gray-50 p-4'>
          <PropertiesPanel />
        </aside>
      </div>
    </div>
  );
};
