import React from 'react';
import { Rnd } from 'react-rnd'; // The new library
import { useStore } from '../../store/useStore';

// This is our new "renderer" that returns real HTML
const ComponentRenderer = ({ component }) => {
  switch (component.type) {
    case 'button':
      return (
        <button
          className='h-full w-full rounded border border-gray-600 bg-gray-200 p-2'
          style={{ fontSize: `${component.props.fontSize}px` }}
        >
          {component.props.text}
        </button>
      );
    case 'text':
      return (
        <div
          className='h-full w-full'
          style={{
            fontSize: `${component.props.fontSize}px`,
            color: component.props.color,
          }}
        >
          {component.props.text}
        </div>
      );
    default:
      return <div className='h-full w-full bg-red-500'>Unknown Component</div>;
  }
};

export const DraggableItem = ({ component }) => {
  const { updateComponent, setSelectedComponentId, selectedComponentId } =
    useStore();

  const isSelected = component.id === selectedComponentId;

  return (
    <Rnd
      // --- Position and Size ---
      size={{ width: component.width, height: component.height }}
      position={{ x: component.x, y: component.y }}
      // --- Event Handlers ---
      onDragStop={(e, d) => {
        // On drag stop, update the store
        updateComponent(component.id, { x: d.x, y: d.y });
      }}
      onResizeStop={(e, direction, ref, delta, position) => {
        // On resize stop, update the store
        updateComponent(component.id, {
          width: ref.style.width,
          height: ref.style.height,
          ...position,
        });
      }}
      // --- Selection Handling ---
      onClick={(e) => {
        e.stopPropagation(); // Prevent canvas from deselecting
        setSelectedComponentId(component.id);
      }}
      // --- Styling ---
      className={isSelected ? 'ring-2 ring-blue-500' : ''}
      // This bounds the dragging to the canvas
      bounds='parent'
    >
      {/* Render the actual HTML element inside */}
      <ComponentRenderer component={component} />
    </Rnd>
  );
};
