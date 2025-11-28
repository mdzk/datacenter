import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Server, Router, HardDrive, Box } from 'lucide-react';

const DraggableTemplate = ({ type, label, icon: Icon, uHeight = 1 }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `template-${type}`,
    data: { type, isTemplate: true, uHeight, name: label },
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="
        flex items-center gap-3 p-3 mb-3 
        bg-slate-800/50 border border-slate-700 rounded-lg 
        cursor-grab active:cursor-grabbing hover:bg-slate-700/50 
        transition-all hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)]
      "
    >
      <div className="p-2 bg-slate-900 rounded-md text-blue-400">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-200">{label}</p>
        <p className="text-xs text-slate-500">{uHeight}U Unit</p>
      </div>
    </div>
  );
};

const Sidebar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-[60] p-2 bg-slate-900 text-blue-500 rounded-lg border border-slate-800 shadow-lg"
      >
        <div className="space-y-1">
          <div className={`w-5 h-0.5 bg-current transition-transform ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-5 h-0.5 bg-current transition-opacity ${isOpen ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-0.5 bg-current transition-transform ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </div>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className={`
        fixed lg:static inset-y-0 left-0 w-80 bg-slate-950/80 border-r border-slate-800 
        p-6 flex flex-col backdrop-blur-md z-50 shadow-[5px_0_30px_rgba(0,0,0,0.5)]
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="mb-8 relative">
          <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-emerald-500" />
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Data<span className="text-blue-500">Center</span>
          </h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] mt-1">Infrastructure Manager</p>
        </div>

        <div className="space-y-8 overflow-y-auto flex-1">
          <div>
            <h2 className="text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-4 pl-2 border-l-2 border-slate-800">Infrastructure</h2>
            <DraggableTemplate type="server" label="Standard Server" icon={Server} />
            <DraggableTemplate type="storage" label="Storage Array" icon={HardDrive} uHeight={2} />
            <DraggableTemplate type="router" label="Network Switch" icon={Router} />
          </div>

          <div>
             <h2 className="text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-4 pl-2 border-l-2 border-slate-800">Miscellaneous</h2>
             <DraggableTemplate type="generic" label="Generic Device" icon={Box} />
          </div>
        </div>
        
        <div className="mt-auto pt-6 border-t border-slate-800/50">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-900/50 transition-colors cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-emerald-600 shadow-lg flex items-center justify-center text-xs font-bold text-white">
              B
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">Baginda Sang Raja</p>
              <p className="text-[10px] text-slate-500">Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
