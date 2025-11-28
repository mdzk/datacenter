import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import Device from '../Device/Device';

const RackSlot = ({ u, rackId, children, isOccupied }) => {
  const { isOver, setNodeRef } = useDroppable({
    id: `${rackId}-u${u}`,
    data: { rackId, u },
    disabled: isOccupied,
  });

  return (
    <div
      ref={setNodeRef}
      className={`
        relative w-full h-12 border-b border-slate-700/50 flex items-center justify-center
        ${isOver && !isOccupied ? 'bg-blue-500/20 shadow-[inset_0_0_20px_rgba(59,130,246,0.2)]' : ''}
        ${isOccupied ? 'bg-slate-900/40' : 'bg-transparent'}
        transition-colors
      `}
    >
      {/* Rack U Number */}
      <div className="absolute left-0 -translate-x-full pr-2 h-full flex items-center">
        <span className="text-[10px] font-mono text-slate-600 select-none">{u}</span>
      </div>
      
      {/* Mounting Holes Visuals */}
      <div className="absolute left-1 top-1 w-1 h-1 rounded-full bg-slate-800" />
      <div className="absolute left-1 bottom-1 w-1 h-1 rounded-full bg-slate-800" />
      <div className="absolute right-1 top-1 w-1 h-1 rounded-full bg-slate-800" />
      <div className="absolute right-1 bottom-1 w-1 h-1 rounded-full bg-slate-800" />

      {children}
    </div>
  );
};

const Rack = ({ rack, onDeviceClick }) => {
  // Create array of 42 units, reversed so U42 is at top
  const units = Array.from({ length: rack.height }, (_, i) => i + 1).reverse();

  return (
    <div className="flex flex-col items-center mx-4">
      <div className="mb-4 text-center">
        <h3 className="text-slate-200 font-bold tracking-widest uppercase text-sm">{rack.name}</h3>
        <div className="h-1 w-12 bg-blue-500 mx-auto mt-1 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
      </div>
      
      <div className="
        relative w-72 bg-slate-900 border-x border-slate-800 
        shadow-[0_0_50px_rgba(0,0,0,0.6)] 
        rounded-t-lg overflow-hidden
        before:content-[''] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-gradient-to-r before:from-slate-700 before:to-transparent before:z-20
        after:content-[''] after:absolute after:inset-y-0 after:right-0 after:w-1 after:bg-gradient-to-l after:from-slate-700 after:to-transparent after:z-20
      ">
        {/* Top Panel / Vents */}
        <div className="h-6 bg-slate-800 w-full border-b border-slate-950 flex items-center justify-center gap-1">
           {Array.from({ length: 12 }).map((_, i) => (
             <div key={i} className="w-1 h-3 bg-slate-950 rounded-full opacity-50" />
           ))}
        </div>

        <div className="flex flex-col">
          {units.map((u) => {
            const device = rack.devices.find((d) => d.position === u);
            
            // Check if this slot is covered by a multi-U device starting ABOVE it (higher U number)
            // A device at pos P with height H covers [P, P-1, ..., P-H+1]
            // So we are covered if there exists a device d where:
            // d.position > u AND d.position - d.uHeight + 1 <= u
            const isCovered = rack.devices.some(
              (d) => d.position > u && d.position - d.uHeight + 1 <= u
            );

            if (isCovered) return null; // Don't render slot if covered

            return (
              <RackSlot key={u} u={u} rackId={rack.id} isOccupied={!!device}>
                {device && (
                  <div 
                    className="absolute top-0 left-0 right-0 z-10 px-1" 
                    style={{ 
                      height: `${device.uHeight * 3}rem`, // 3rem = 12 tailwind units (h-12)
                      zIndex: 10 + device.uHeight // Higher U devices sit on top if needed, though collision prevents overlap
                    }}
                  >
                    <Device device={device} onClick={onDeviceClick} />
                  </div>
                )}
              </RackSlot>
            );
          })}
        </div>
        
        {/* Bottom Panel */}
        <div className="h-8 bg-slate-800 w-full border-t border-slate-700 flex justify-center items-center">
           <div className="w-3/4 h-1 bg-slate-900 rounded-full" />
        </div>
      </div>
      
      {/* Floor Reflection/Shadow */}
      <div className="w-56 h-4 bg-black/40 blur-md rounded-[100%] mt-2" />
    </div>
  );
};

export default Rack;
