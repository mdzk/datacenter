import React, { createContext, useContext, useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

const DatacenterContext = createContext();

export const useDatacenter = () => {
  const context = useContext(DatacenterContext);
  if (!context) {
    throw new Error('useDatacenter must be used within a DatacenterProvider');
  }
  return context;
};

const initialRacks = [
  { id: 'rack-1', name: 'Rack A', height: 42, devices: [] },
  { id: 'rack-2', name: 'Rack B', height: 42, devices: [] },
  { id: 'rack-3', name: 'Rack C', height: 42, devices: [] },
];

export const DatacenterProvider = ({ children }) => {
  const [racks, setRacks] = useState(initialRacks);
  const [selectedDevice, setSelectedDevice] = useState(null);

  const resolveCollisions = useCallback((rackDevices, newDevice, excludeDeviceId = null) => {
    // Clone devices to avoid mutating state directly during calculation
    let devices = rackDevices.map(d => ({ ...d }));
    
    // Remove the device being moved (if it exists in this rack)
    if (excludeDeviceId) {
      devices = devices.filter(d => d.id !== excludeDeviceId);
    }

    // Add the new device
    devices.push({ ...newDevice });

    // Sort devices by position (descending) to handle collisions from top to bottom
    // This helps but isn't strictly necessary for the loop, but good for debugging
    devices.sort((a, b) => b.position - a.position);

    let hasCollision = true;
    let iterations = 0;
    const MAX_ITERATIONS = 100; // Prevent infinite loops

    while (hasCollision && iterations < MAX_ITERATIONS) {
      hasCollision = false;
      iterations++;

      // Check every pair for collision
      for (let i = 0; i < devices.length; i++) {
        for (let j = 0; j < devices.length; j++) {
          if (i === j) continue;

          const d1 = devices[i];
          const d2 = devices[j];

          const d1Top = d1.position;
          const d1Bottom = d1.position - d1.uHeight + 1;
          const d2Top = d2.position;
          const d2Bottom = d2.position - d2.uHeight + 1;

          // Check overlap
          if (d1Top >= d2Bottom && d1Bottom <= d2Top) {
            hasCollision = true;

            // Resolve by moving the LOWER device down
            // If d1 is the one we just placed/moved (or higher up), move d2 down?
            // We need a strategy. The "New Device" should stay put.
            // But here we just have a list.
            // Strategy: The device that is "lower" or "was already there" should move?
            // Better: Identify the "aggressor" (the one causing the move).
            // Actually, simpler: If we have a collision, move the one that is NOT the newDevice?
            // But what if we push A, and A pushes B?
            
            // Let's assume d1 is the one we want to keep fixed (e.g. the one higher up or the new one).
            // But we don't know which is which easily here.
            
            // Alternative approach: "Gravity" from the insertion point.
            // We only need to shift things DOWN.
            // So if d1 overlaps d2, and d1.position > d2.position, move d2 down.
            // If d1.position == d2.position, move the one that isn't 'newDevice' down?
            
            let upper = d1;
            let lower = d2;
            
            // If same position, prioritize keeping 'newDevice' (by ID)
            if (d1.position === d2.position) {
               if (d1.id === newDevice.id) {
                 upper = d1;
                 lower = d2;
               } else {
                 upper = d2;
                 lower = d1;
               }
            } else if (d1.position < d2.position) {
              upper = d2;
              lower = d1;
            }

            // Move lower device to be just below upper
            // New Top for lower = upper.Bottom - 1
            // upper.Bottom = upper.position - upper.uHeight + 1
            const newLowerTop = (upper.position - upper.uHeight + 1) - 1;
            lower.position = newLowerTop;
          }
        }
      }
    }

    // Final validation: Check bounds
    const outOfBounds = devices.some(d => {
      const bottom = d.position - d.uHeight + 1;
      return d.position > 42 || bottom < 1; // Hardcoded 42 for now, or pass rack height
    });

    if (outOfBounds || iterations >= MAX_ITERATIONS) {
      return null;
    }

    return devices;
  }, []);

  const addDevice = useCallback((rackId, deviceData, position) => {
    const rack = racks.find(r => r.id === rackId);
    if (!rack) return;

    const newDevice = { ...deviceData, id: uuidv4(), position };
    const resolvedDevices = resolveCollisions(rack.devices, newDevice);

    if (!resolvedDevices) {
      console.warn("Cannot add device: No space to shift items down.");
      return;
    }

    setRacks((prevRacks) =>
      prevRacks.map((r) => {
        if (r.id === rackId) {
          return { ...r, devices: resolvedDevices };
        }
        return r;
      })
    );
  }, [racks, resolveCollisions]);

  const moveDevice = useCallback((deviceId, targetRackId, newPosition) => {
    // Find device info
    let deviceToMove = null;
    let sourceRackId = null;
    
    for (const rack of racks) {
      const d = rack.devices.find(d => d.id === deviceId);
      if (d) {
        deviceToMove = d;
        sourceRackId = rack.id;
        break;
      }
    }

    if (!deviceToMove) return;

    const targetRack = racks.find(r => r.id === targetRackId);
    if (!targetRack) return;

    // Prepare "new" device object for the target rack
    const newDeviceState = { ...deviceToMove, position: newPosition };
    
    // If moving within same rack, we need to exclude the old instance
    // resolveCollisions handles exclusion if we pass the ID, but here we pass the list.
    // Let's pass the list of the TARGET rack.
    // If source == target, we must exclude the device from the list passed to resolveCollisions.
    
    let targetDevices = targetRack.devices;
    if (sourceRackId === targetRackId) {
       targetDevices = targetDevices.filter(d => d.id !== deviceId);
    }

    const resolvedDevices = resolveCollisions(targetDevices, newDeviceState);

    if (!resolvedDevices) {
       console.warn("Cannot move device: No space to shift items down.");
       return;
    }

    setRacks((prevRacks) => {
      return prevRacks.map((rack) => {
        // If it's the source rack (and different from target), remove the device
        if (rack.id === sourceRackId && sourceRackId !== targetRackId) {
           return { ...rack, devices: rack.devices.filter(d => d.id !== deviceId) };
        }
        // If it's the target rack, update with resolved devices
        if (rack.id === targetRackId) {
           return { ...rack, devices: resolvedDevices };
        }
        return rack;
      });
    });
  }, [racks, resolveCollisions]);

  const updateDevice = useCallback((deviceId, updates) => {
    setRacks((prevRacks) =>
      prevRacks.map((rack) => ({
        ...rack,
        devices: rack.devices.map((d) =>
          d.id === deviceId ? { ...d, ...updates } : d
        ),
      }))
    );
  }, []);

  const selectDevice = useCallback((device) => {
    setSelectedDevice(device);
  }, []);

  return (
    <DatacenterContext.Provider
      value={{
        racks,
        selectedDevice,
        addDevice,
        moveDevice,
        updateDevice,
        selectDevice,
      }}
    >
      {children}
    </DatacenterContext.Provider>
  );
};
