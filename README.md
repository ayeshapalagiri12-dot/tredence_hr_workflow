# Tredence HR Workflow Designer Module

This is a functional prototype of a mini-HR Workflow Designer built as part of the Tredence AI Agentic Engineering Internship case study. It allows HR admins to visually create, configure, and simulate internal workflows using a drag-and-drop canvas.

## Features Built
- **Interactive Workflow Canvas**: Built using `reactflow` with full drag-and-drop capabilities.
- **Custom Node Types**: Implemented `Start`, `Task`, `Approval`, `Automated`, and `End` nodes with a premium glassmorphic UI.
- **Dynamic Configuration Forms**: Each node has an editable properties panel that dynamically updates based on the selected node type.
- **Mock API Integration**: Simulates fetching available automated actions and running the workflow simulation.
- **Workflow Sandbox**: A built-in testing modal that serializes the graph, detects cycles/missing connections, and generates a step-by-step execution log.
- **Bonus Features**: Includes the ability to **Export/Import** the workflow graph as JSON, alongside node resizing capabilities.

## Tech Stack
- **Framework**: React 18 with Vite
- **Language**: TypeScript
- **State Management**: Zustand
- **Canvas Engine**: React Flow v11
- **Styling**: Tailwind CSS v4

## How to Run Locally

1. **Clone the repository**:
   ```bash
   git clone <your-repository-url>
   cd "CASE STUDY IMPLEMENTATION"
   ```

2. **Install dependencies**:
   Ensure you have Node.js installed, then run:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   *(If you encounter execution policy errors on Windows, run `cmd /c npm run dev` instead)*

4. Open your browser and navigate to `http://localhost:5173`.

## Architecture & Design Decisions
- **Modularity**: Components are strictly divided into UI primitives (`src/components/ui`), workflow nodes (`src/components/nodes`), forms (`src/components/forms`), and the canvas (`src/components/canvas`).
- **State Management**: Zustand was chosen over Context for handling the React Flow state to prevent unnecessary re-renders across the large canvas.
- **UI Design**: I opted for a modern, dark-mode glassmorphic theme to ensure the prototype looks premium, standing out beyond a standard MVP.

## Notes
- Some folders like `hooks` or `utils` were created for architectural scaling but might appear empty in this initial prototype phase. This is intentional to show the planned folder structure for a larger application.
