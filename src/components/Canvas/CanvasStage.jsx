import React from 'react';
import { useDrop } from 'react-dnd';
import { useStore } from '../../store/useStore';
import { DraggableItem } from './DraggableItem';
import { ItemTypes } from './ItemTypes'; // We'll create this file next

export const CanvasStage = () => {
  const { components, updateComponent, addComponent } = useStore();

  const [, drop] = useDrop(
    () => ({
      accept: [ItemTypes.COMPONENT, ItemTypes.TOOLBOX_ITEM], // Accepts new items and existing ones

      drop: (item, monitor) => {
        // Get the drop position relative to the canvas
        const delta = monitor.getDifferenceFromInitialOffset();
        const left = Math.round(item.x + delta.x);
        const top = Math.round(item.y + delta.y);

        if (item.isNew) {
          // This is a new item from the toolbox
          addComponent(item.type, { x: left, y: top });
        } else {
          // This is an existing item being moved
          updateComponent(item.id, { x: left, y: top });
        }
      },
    }),
    [updateComponent, addComponent]
  );

  const setSelectedComponentId = useStore(
    (state) => state.setSelectedComponentId
  );

  return (
    <div
      ref={drop}
      className='relative h-full w-full bg-gray-200'
      onClick={() => setSelectedComponentId(null)} // <-- ADD THIS
    >
      {components.map((component) => (
        <DraggableItem key={component.id} component={component} />
      ))}
    </div>
  );
};
