import React from 'react';
import Rack from '../Rack/Rack';
import { useDatacenter } from '../../store/datacenterStore';

const ServerRoom = () => {
  const { racks, selectDevice } = useDatacenter();

  return (
    <div className="flex-1 bg-slate-950 overflow-auto relative perspective-1000">
      {/* Background Grid/Floor */}
      <div className="absolute inset-0 bg-slate-950">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05),transparent_70%)]" />
      </div>
      
      <div className="p-10 min-h-full flex items-start justify-center gap-8 pt-20">
        {racks.map((rack) => (
          <Rack key={rack.id} rack={rack} onDeviceClick={selectDevice} />
        ))}
        
        {/* Add Rack Button Placeholder */}
        <div className="h-[800px] w-64 border-2 border-dashed border-slate-800 rounded-lg flex items-center justify-center cursor-pointer hover:border-slate-600 hover:bg-slate-900/30 transition-all group">
           <div className="text-center">
             <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-2 group-hover:bg-blue-600 transition-colors">
               <span className="text-2xl text-slate-400 group-hover:text-white">+</span>
             </div>
             <span className="text-slate-500 font-medium group-hover:text-slate-300">Add Rack</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ServerRoom;
