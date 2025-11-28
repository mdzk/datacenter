# Datacenter Infrastructure Manager

A modern, interactive web application designed for visualizing and managing datacenter infrastructure. This tool provides a visual interface for organizing server racks, managing devices, and documenting network configurations with a premium, glassmorphism-inspired UI.

![Datacenter UI](public/screenshot.png)

## Features

### 🖥️ Interactive Visualization
- **Visual Server Room**: Realistic rack representations with depth effects and dynamic lighting.
- **Drag & Drop Interface**: Intuitive drag-and-drop system for placing devices (Servers, Storage, Routers) into racks.
- **Smart Positioning**: 
  - **Collision Detection**: Prevents devices from overlapping.
  - **Auto-Cascade**: Automatically shifts existing devices down when a new device is inserted, maintaining order without manual rearrangement.

### ⚙️ Device Management
- **Detailed Configuration**: Manage hardware specifications, operational status, and access credentials.
- **Virtualization Support**: Document Virtual Machines (VMs) running on servers, including their specific IP addresses and hosted applications/services.
- **Network Management**: Manage IP addresses for both physical devices and virtual machines.
- **Multi-U Support**: Correctly renders and handles devices of varying heights (1U, 2U, 4U, etc.).

### 🎨 Modern UI/UX
- **Responsive Design**: Fully functional on desktop and mobile devices.
- **Glassmorphism**: Premium aesthetic with frosted glass panels and smooth transitions.
- **Dynamic Feedback**: Interactive elements with hover states, blinking LED animations, and visual cues.

## Tech Stack

- **Framework**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Drag & Drop**: [@dnd-kit/core](https://dndkit.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/datacenter-manager.git
   ```

2. Navigate to the project directory:
   ```bash
   cd datacenter-manager
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173`.

## Usage

1. **Add Devices**: Drag device templates from the Sidebar (left panel) into any available slot in a Rack.
2. **Move Devices**: Drag existing devices between slots or across different racks.
3. **View Details**: Click the "Settings" icon on any device to open the Details Panel.
4. **Edit Configuration**: In the Details Panel, you can add VMs, configure IP addresses, and document running services.
5. **Mobile**: On smaller screens, use the hamburger menu to toggle the sidebar.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
