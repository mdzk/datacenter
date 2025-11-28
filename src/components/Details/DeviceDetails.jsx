import React, { useState, useEffect } from 'react';
import { X, Save, Plus, Trash2, Terminal, Globe, Lock, Cpu } from 'lucide-react';
import { useDatacenter } from '../../store/datacenterStore';

const Section = ({ title, icon: Icon, children, onAdd }) => (
  <div className="mb-8">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2 text-slate-300">
        <Icon size={18} />
        <h3 className="font-medium text-sm uppercase tracking-wider">{title}</h3>
      </div>
      {onAdd && (
        <button 
          onClick={onAdd}
          className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-blue-400 transition-colors"
        >
          <Plus size={16} />
        </button>
      )}
    </div>
    <div className="space-y-3">
      {children}
    </div>
  </div>
);

const SSHAccountList = ({ accounts, onChange, title }) => {
  const addAccount = () => {
    const newAccount = { id: Date.now(), username: '', password: '', port: '22' };
    onChange([...(accounts || []), newAccount]);
  };

  const updateAccount = (index, field, value) => {
    const newAccounts = [...(accounts || [])];
    newAccounts[index] = { ...newAccounts[index], [field]: value };
    onChange(newAccounts);
  };

  const removeAccount = (index) => {
    const newAccounts = [...(accounts || [])];
    newAccounts.splice(index, 1);
    onChange(newAccounts);
  };

  return (
    <div className="bg-slate-900/40 p-2 rounded border border-slate-700/30 mb-2">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Lock size={10} className="text-slate-500" />
          <span className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">{title}</span>
        </div>
        <button 
          onClick={addAccount}
          className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1"
        >
          <Plus size={10} /> Add User
        </button>
      </div>
      
      {(accounts || []).map((acc, i) => (
        <div key={acc.id} className="grid grid-cols-7 gap-2 mb-2 items-center">
          <div className="col-span-2">
            <input 
              type="text"
              value={acc.username}
              onChange={(e) => updateAccount(i, 'username', e.target.value)}
              placeholder="User"
              className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="col-span-2">
             <input 
              type="password"
              value={acc.password}
              onChange={(e) => updateAccount(i, 'password', e.target.value)}
              placeholder="Pass"
              className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="col-span-2">
            <input 
              type="text"
              value={acc.port}
              onChange={(e) => updateAccount(i, 'port', e.target.value)}
              placeholder="Port"
              className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="col-span-1 flex justify-end">
             <button 
              onClick={() => removeAccount(i)}
              className="text-slate-600 hover:text-red-400"
            >
              <X size={12} />
            </button>
          </div>
        </div>
      ))}
      {(!accounts || accounts.length === 0) && (
         <p className="text-[10px] text-slate-600 italic px-1">No SSH users configured.</p>
      )}
    </div>
  );
};

const DeviceDetails = () => {
  const { selectedDevice, selectDevice, updateDevice } = useDatacenter();
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    setFormData(selectedDevice);
  }, [selectedDevice]);

  if (!selectedDevice || !formData) return null;

  const handleChange = (field, value) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
  };

  const handleSave = () => {
    updateDevice(selectedDevice.id, formData);
  };

  const addVM = () => {
    const newVM = { id: Date.now(), name: 'New VM', ip: '', apps: [], sshAccounts: [] };
    setFormData({ ...formData, vms: [...(formData.vms || []), newVM] });
  };

  const updateVM = (index, field, value) => {
    const newVMs = [...(formData.vms || [])];
    newVMs[index] = { ...newVMs[index], [field]: value };
    setFormData({ ...formData, vms: newVMs });
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[450px] bg-slate-950/80 border-l border-slate-800 shadow-[-10px_0_40px_rgba(0,0,0,0.7)] backdrop-blur-xl z-50 overflow-y-auto transform transition-transform duration-300 ease-in-out">
      <div className="sticky top-0 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800 p-6 flex items-center justify-between z-10">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Device Configuration</h2>
          <p className="text-xs text-slate-500 mt-1">ID: <span className="font-mono text-slate-400">{formData.id.slice(0, 8)}...</span></p>
        </div>
        <div className="flex items-center gap-2">
           <button 
            onClick={handleSave}
            className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)] hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]"
            title="Save Changes"
          >
            <Save size={18} />
          </button>
          <button 
            onClick={() => selectDevice(null)}
            className="p-2 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Device Name</label>
            <input 
              type="text" 
              value={formData.name} 
              onChange={(e) => handleChange('name', e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
            />
          </div>
           <div className="col-span-2">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Operational Status</label>
            <div className="relative">
              <select 
                value={formData.status || 'offline'} 
                onChange={(e) => handleChange('status', e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500 appearance-none"
              >
                <option value="online">Online</option>
                <option value="offline">Offline</option>
                <option value="maintenance">Maintenance</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <div className={`w-2 h-2 rounded-full ${formData.status === 'online' ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-slate-500'}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Specs */}
        <Section title="Hardware Specifications" icon={Cpu}>
           <textarea 
              value={formData.specs || ''} 
              onChange={(e) => handleChange('specs', e.target.value)}
              placeholder="Processor, RAM, Storage configuration..."
              className="w-full h-32 bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none font-mono"
            />
        </Section>

        {/* Device IPs */}
        <Section title="Network Interfaces" icon={Globe}>
          <div className="space-y-2">
             <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">IP Addresses</span>
                <button 
                  onClick={() => {
                    const newIps = [...(formData.ips || []), ''];
                    handleChange('ips', newIps);
                  }}
                  className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                  <Plus size={10} /> Add IP
                </button>
              </div>
              {(formData.ips || []).map((ip, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input 
                    type="text"
                    value={ip}
                    onChange={(e) => {
                      const newIps = [...(formData.ips || [])];
                      newIps[index] = e.target.value;
                      handleChange('ips', newIps);
                    }}
                    placeholder="192.168.1.x"
                    className="bg-slate-900/50 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 text-sm w-full focus:outline-none focus:border-blue-500 font-mono"
                  />
                  <button 
                    onClick={() => {
                      const newIps = [...(formData.ips || [])];
                      newIps.splice(index, 1);
                      handleChange('ips', newIps);
                    }}
                    className="text-slate-600 hover:text-red-400"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
              {(!formData.ips || formData.ips.length === 0) && (
                <div className="text-center py-4 border-2 border-dashed border-slate-800 rounded-lg">
                  <p className="text-xs text-slate-500">No IP addresses configured</p>
                  <button 
                    onClick={() => handleChange('ips', [''])}
                    className="text-blue-400 text-xs mt-1 hover:underline"
                  >
                    Add Primary IP
                  </button>
                </div>
              )}
          </div>
        </Section>

        {/* VMs */}
        <Section title="Virtual Machines" icon={Terminal} onAdd={addVM}>
          {(formData.vms || []).map((vm, i) => (
            <div key={vm.id} className="bg-slate-900/40 rounded-xl p-4 border border-slate-800 hover:border-slate-700 transition-colors group">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-slate-500">
                    <Terminal size={16} />
                  </div>
                  <input 
                    type="text"
                    value={vm.name}
                    onChange={(e) => updateVM(i, 'name', e.target.value)}
                    className="bg-transparent border-b border-transparent focus:border-blue-500 font-medium text-slate-200 focus:outline-none w-full transition-colors"
                    placeholder="VM Name"
                  />
                </div>
                <button 
                  onClick={() => {
                    const newVMs = [...(formData.vms || [])];
                    newVMs.splice(i, 1);
                    setFormData({ ...formData, vms: newVMs });
                  }}
                  className="text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              
              {/* IPs */}
              <div className="mb-4 pl-11">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">IP Addresses</span>
                  <button 
                    onClick={() => {
                      const newVMs = [...(formData.vms || [])];
                      newVMs[i].ips = [...(newVMs[i].ips || []), ''];
                      setFormData({ ...formData, vms: newVMs });
                    }}
                    className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1"
                  >
                    <Plus size={10} /> Add
                  </button>
                </div>
                {(vm.ips || (vm.ip ? [vm.ip] : [])).map((ip, ipIndex) => (
                  <div key={ipIndex} className="flex items-center gap-2 mb-2">
                    <input 
                      type="text"
                      value={ip}
                      onChange={(e) => {
                        const newVMs = [...(formData.vms || [])];
                        if (!newVMs[i].ips) newVMs[i].ips = vm.ip ? [vm.ip] : [];
                        newVMs[i].ips[ipIndex] = e.target.value;
                        newVMs[i].ip = newVMs[i].ips[0]; 
                        setFormData({ ...formData, vms: newVMs });
                      }}
                      placeholder="192.168.1.x"
                      className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-xs text-slate-300 w-full focus:outline-none focus:border-blue-500 font-mono"
                    />
                    <button 
                      onClick={() => {
                        const newVMs = [...(formData.vms || [])];
                        if (!newVMs[i].ips) newVMs[i].ips = vm.ip ? [vm.ip] : [];
                        newVMs[i].ips.splice(ipIndex, 1);
                        newVMs[i].ip = newVMs[i].ips[0] || '';
                        setFormData({ ...formData, vms: newVMs });
                      }}
                      className="text-slate-600 hover:text-red-400"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Applications */}
              <div className="mb-4 pl-11">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">Services</span>
                  <button 
                    onClick={() => {
                      const newApp = { id: Date.now(), name: '', port: '', type: 'web' };
                      const newVMs = [...(formData.vms || [])];
                      newVMs[i].apps = [...(newVMs[i].apps || []), newApp];
                      setFormData({ ...formData, vms: newVMs });
                    }}
                    className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1"
                  >
                    <Plus size={10} /> Add
                  </button>
                </div>
                
                {(vm.apps || []).map((app, appIndex) => (
                  <div key={app.id} className="flex items-center gap-2 bg-slate-950 p-2 rounded border border-slate-800 mb-2">
                    <Globe size={14} className="text-slate-500 shrink-0" />
                    <input 
                      type="text"
                      value={app.name}
                      onChange={(e) => {
                        const newVMs = [...(formData.vms || [])];
                        newVMs[i].apps[appIndex].name = e.target.value;
                        setFormData({ ...formData, vms: newVMs });
                      }}
                      placeholder="Service Name"
                      className="bg-transparent text-xs text-slate-300 w-full focus:outline-none font-medium"
                    />
                    <div className="h-4 w-px bg-slate-800" />
                    <input 
                      type="text"
                      value={app.port}
                      onChange={(e) => {
                        const newVMs = [...(formData.vms || [])];
                        newVMs[i].apps[appIndex].port = e.target.value;
                        setFormData({ ...formData, vms: newVMs });
                      }}
                      placeholder="Port"
                      className="bg-transparent text-xs text-slate-400 w-16 text-center focus:outline-none font-mono"
                    />
                    <button 
                      onClick={() => {
                        const newVMs = [...(formData.vms || [])];
                        newVMs[i].apps.splice(appIndex, 1);
                        setFormData({ ...formData, vms: newVMs });
                      }}
                      className="text-slate-600 hover:text-red-400"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>

              {/* VM SSH Access */}
              <div className="pl-11">
                 <SSHAccountList 
                  title="VM Access Control" 
                  accounts={vm.sshAccounts} 
                  onChange={(newAccounts) => updateVM(i, 'sshAccounts', newAccounts)} 
                />
              </div>

            </div>
          ))}
          {(!formData.vms || formData.vms.length === 0) && (
            <div className="text-center py-8 border-2 border-dashed border-slate-800 rounded-xl">
              <p className="text-sm text-slate-500">No Virtual Machines configured</p>
              <button onClick={addVM} className="text-blue-400 text-xs mt-2 hover:underline">Create your first VM</button>
            </div>
          )}
        </Section>
        
        {/* Device Auth */}
        <Section title="Device Access Control" icon={Lock}>
           <SSHAccountList 
             title="Root / Management Access"
             accounts={formData.sshAccounts}
             onChange={(newAccounts) => handleChange('sshAccounts', newAccounts)}
           />
        </Section>

      </div>
    </div>
  );
};

export default DeviceDetails;
