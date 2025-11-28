import React, { useState } from 'react';
import { DndContext, DragOverlay, defaultDropAnimationSideEffects } from '@dnd-kit/core';
import { DatacenterProvider, useDatacenter } from './store/datacenterStore';
import Sidebar from './components/UI/Sidebar';
import ServerRoom from './components/Layout/ServerRoom';
import DeviceDetails from './components/Details/DeviceDetails';
import Device, { DeviceVisual } from './components/Device/Device';
import { createPortal } from 'react-dom';

const DatacenterApp = () => {
  const { addDevice, moveDevice } = useDatacenter();
  const [activeDragItem, setActiveDragItem] = useState(null);

  const handleDragStart = (event) => {
    setActiveDragItem(event.active.data.current);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveDragItem(null);

    if (!over) return;

    // Parse drop target ID (format: "rackId-uPosition")
    // Example: "rack-1-u10"
    const dropData = over.data.current;
    
    if (!dropData || !dropData.rackId) return;

    const { rackId, u } = dropData;
    const dragData = active.data.current;

    // Calculate effective U position (Top U) to ensure device fits in rack
    // If dropping a multi-U device at the bottom (e.g. 2U at U1), shift it up.
    // Position represents the Top U. Occupied range is [Position, Position - Height + 1].
    // We need Position - Height + 1 >= 1 => Position >= Height.
    let targetU = u;
    const height = dragData.uHeight || 1;
    
    if (targetU < height) {
      targetU = height;
    }

    if (dragData.isTemplate) {
      // Create new device
      addDevice(rackId, {
        name: dragData.name,
        type: dragData.type,
        uHeight: dragData.uHeight,
        status: 'online', // Default status
      }, targetU);
    } else {
      // Move existing device
      moveDevice(dragData.id, rackId, targetU);
    }
  };

  const dropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({
      styles: {
        active: {
          opacity: '0.5',
        },
      },
    }),
  };

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex h-screen bg-slate-950 text-slate-200 font-sans overflow-hidden selection:bg-blue-500/30">
        <Sidebar />
        <ServerRoom />
        <DeviceDetails />
      </div>

      {createPortal(
        <DragOverlay dropAnimation={dropAnimation}>
          {activeDragItem ? (
            <div className="w-64 opacity-90 rotate-2 shadow-2xl cursor-grabbing">
               <DeviceVisual 
                 device={{
                   ...activeDragItem, 
                   name: activeDragItem.name || activeDragItem.label, // Handle template vs device data diff
                   status: activeDragItem.status || 'new'
                 }} 
                 isPreview={true}
               />
            </div>
          ) : null}
        </DragOverlay>,
        document.body
      )}
    </DndContext>
  );
};

function App() {
  return (
    <DatacenterProvider>
      <DatacenterApp />
    </DatacenterProvider>
  );
}

export default App;
