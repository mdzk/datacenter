import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Server, Router, HardDrive, Cpu, Activity, Settings } from 'lucide-react';

export const DeviceVisual = ({ device, isPreview = false }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'router': return <Router size={16} />;
      case 'storage': return <HardDrive size={16} />;
      default: return <Server size={16} />;
    }
  };

  return (
    <div
      className={`
        relative w-full h-full bg-slate-800 border-y border-slate-950 
        flex items-center justify-between px-2 
        ${isPreview ? 'cursor-grabbing shadow-2xl scale-105' : 'cursor-grab active:cursor-grabbing hover:bg-slate-700 shadow-inner'}
        transition-all group
        before:absolute before:inset-0 before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.05)_50%,transparent_100%)] before:opacity-0 hover:before:opacity-100 before:transition-opacity
      `}
      title={device.name}
    >
      {/* Rack Ears */}
      <div className="absolute left-0 inset-y-0 w-1 bg-slate-600 border-r border-slate-950" />
      <div className="absolute right-0 inset-y-0 w-1 bg-slate-600 border-l border-slate-950" />

      <div className="flex items-center gap-3 pl-2 z-10">
        {/* Status LEDs */}
        <div className="flex gap-1">
           <div className={`w-1.5 h-1.5 rounded-full ${device.status === 'online' ? 'bg-emerald-500 shadow-[0_0_5px_#10b981] animate-pulse' : 'bg-red-500'}`} />
           <div className="w-1.5 h-1.5 rounded-full bg-amber-500/50" />
           <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
        </div>
        
        <div className="flex items-center gap-2 text-slate-300">
          {getIcon(device.type)}
          <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-400 truncate max-w-[80px]">
            {device.name}
          </span>
        </div>
      </div>
      
      {/* Vents / Ports Visuals */}
      <div className="flex-1 mx-4 h-1/2 bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,#000_2px,#000_4px)] opacity-30" />

      <div className="flex items-center gap-2 z-10 pr-2">
        {!isPreview && (
          <button 
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              // e.stopPropagation() is handled by parent if needed, but good to have here too
            }}
            className="p-1 hover:bg-slate-900 rounded text-slate-500 hover:text-blue-400 transition-colors"
            title="View Details"
          >
            <Settings size={12} />
          </button>
        )}
      </div>

      {/* U height indicator if > 1U */}
      {device.uHeight > 1 && (
        <div className="absolute -right-1 -top-1 bg-blue-500 text-white text-[8px] px-1 rounded-full">
          {device.uHeight}U
        </div>
      )}
    </div>
  );
};

const Device = ({ device, onClick }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: device.id,
    data: device,
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: isDragging ? 999 : 'auto', // Ensure dragging item is on top (though overlay handles this usually)
    opacity: isDragging ? 0 : 1, // Hide original when dragging
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onClick={() => onClick(device)}
      className="w-full h-full"
    >
      <DeviceVisual device={device} />
    </div>
  );
};

export default Device;
