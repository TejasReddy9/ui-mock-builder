import React from 'react';
import { useStore } from '../../store/useStore';

export const PropertiesPanel = () => {
  // Get the ID and the full list of components
  const selectedComponentId = useStore((state) => state.selectedComponentId);
  const components = useStore((state) => state.components);

  // Find the full component object
  const selectedComponent = components.find(
    (c) => c.id === selectedComponentId
  );

  // If nothing is selected, show a placeholder
  if (!selectedComponent) {
    return (
      <div className='p-4 text-sm text-gray-500'>
        Select an item on the canvas to see its properties.
      </div>
    );
  }

  // If something is selected, display its properties
  return (
    <div className='flex flex-col gap-4 p-4'>
      <h3 className='text-lg font-semibold'>Properties</h3>

      {/* We'll use this for editing later */}
      <div className='flex flex-col gap-2'>
        <label className='text-sm font-medium text-gray-700'>ID</label>
        <input
          type='text'
          readOnly
          value={selectedComponent.id}
          className='rounded border bg-gray-100 p-2 text-sm text-gray-600'
        />
      </div>

      <div className='flex flex-col gap-2'>
        <label className='text-sm font-medium text-gray-700'>Type</label>
        <input
          type='text'
          readOnly
          value={selectedComponent.type}
          className='rounded border bg-gray-100 p-2 text-sm text-gray-600'
        />
      </div>

      <div className='flex flex-col gap-2'>
        <label className='text-sm font-medium text-gray-700'>
          Text Content
        </label>
        <input
          type='text'
          readOnly
          value={selectedComponent.props.text}
          className='rounded border bg-gray-100 p-2 text-sm text-gray-600'
        />
        {/* TODO: Next step will be to remove 'readOnly' and add 
          an 'onChange' handler that calls 'updateComponent'.
        */}
      </div>
    </div>
  );
};
