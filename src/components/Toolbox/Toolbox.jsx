import React from 'react';
import { useDrag } from 'react-dnd';
import { ItemTypes } from '../Canvas/ItemTypes';
import { Button } from '@/components/ui/button';

// This is a new, reusable component for our toolbox items
const ToolboxItem = ({ type, children }) => {
  const [, drag] = useDrag(() => ({
    type: ItemTypes.TOOLBOX_ITEM,
    item: { type: type, isNew: true, x: 0, y: 0 }, // 'isNew' is key
  }));

  return (
    <Button ref={drag} variant='outline' className='cursor-grab'>
      {children}
    </Button>
  );
};

export const Toolbox = () => {
  return (
    <div className='flex flex-col gap-4'>
      <h3 className='text-lg font-semibold'>Components</h3>
      <ToolboxItem type='button'>Add Button</ToolboxItem>
      <ToolboxItem type='text'>Add Text</ToolboxItem>
    </div>
  );
};
