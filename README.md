# Blender Lite - Professional 3D Modeling Application

A professional-grade, web-based 3D modeling and animation application built as a competitive alternative to Blender. Built with cutting-edge web technologies including React, Three.js, and TypeScript.

## 🚀 Features

### Core 3D Viewport
- **Professional 3D rendering** with WebGL acceleration
- **Real-time lighting system** with multiple light types
- **Interactive orbit controls** for smooth navigation
- **Grid system** for precise modeling
- **Multiple render modes** (Solid, Material Preview, Rendered)

### Advanced Transform Tools
- **Select, Move, Rotate, Scale** tools with visual gizmos
- **Local/Global coordinate spaces**
- **Snap functionality** for precision
- **Keyboard shortcuts** for efficient workflow
- **Multi-object selection** support

### Primitive Creation
- **Cube, Sphere, Plane, Cylinder, Cone** primitives
- **Instant object creation** via toolbar and shortcuts
- **Automatic material assignment**

### Professional Material System
- **Real-time PBR material editor**
- **Base color, roughness, metalness, opacity** controls
- **Live preview** in the viewport
- **Professional sliders and color picker**

### Scene Management
- **Hierarchical scene outliner**
- **Object visibility controls**
- **Multi-selection support**
- **Property inspector**
- **Search and filter capabilities**

### File I/O System
- **Save/Load scenes** in custom format
- **Export functionality**
- **File management** with current file tracking
- **JSON-based scene format** for compatibility

### Professional UI/UX
- **Dark theme** optimized for 3D work
- **Resizable panels** for customizable workspace
- **Keyboard shortcuts** matching industry standards
- **Context-sensitive help panel**
- **Professional toolbar** with file operations

## 🎮 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `G` | Grab/Move tool |
| `R` | Rotate tool |
| `S` | Scale tool |
| `Tab` | Select mode |
| `Shift+A` | Add object |
| `X` / `Delete` | Delete selected |

## 🛠 Tech Stack

- **Frontend**: React 18 with TypeScript
- **3D Engine**: Three.js + React Three Fiber
- **UI Framework**: Ant Design (Dark theme)
- **State Management**: Zustand
- **Build Tool**: Vite
- **Type Safety**: TypeScript with strict mode

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd blender-lite

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Type checking
npm run typecheck

# Linting
npm run lint
```

### Development Server
The application will be available at:
- Local: http://localhost:3000
- Network: http://[your-ip]:3000

## 🏗 Architecture

### Component Structure
```
src/
├── components/          # React components
│   ├── Layout.tsx      # Main application layout
│   ├── Viewport3D.tsx  # 3D rendering viewport
│   ├── TopToolbar.tsx  # File and tool operations
│   ├── LeftPanel.tsx   # Scene outliner and properties
│   ├── RightPanel.tsx  # Transform tools and settings
│   ├── MaterialEditor.tsx # PBR material controls
│   ├── SceneObjects.tsx # 3D object rendering
│   ├── InteractiveObject.tsx # Selectable 3D objects
│   ├── TransformControls.tsx # 3D gizmos
│   └── HelpPanel.tsx   # Keyboard shortcuts help
├── stores/             # State management
│   ├── sceneStore.ts   # Scene and objects state
│   ├── uiStore.ts      # UI preferences
│   └── fileStore.ts    # File operations
├── types/              # TypeScript definitions
├── utils/              # Utility functions
│   ├── primitives.ts   # 3D primitive creation
│   └── fileIO.ts       # Scene serialization
└── hooks/              # Custom React hooks
    └── useKeyboard.ts  # Keyboard shortcut handling
```

### State Management
- **Scene Store**: Manages 3D objects, selection, transforms
- **UI Store**: Handles panels, viewport settings, render modes
- **File Store**: Manages file operations and scene persistence

## 🎨 Design Philosophy

1. **Professional First**: Designed to compete with industry-standard tools
2. **Web-Native**: Leverages modern web technologies for cross-platform compatibility
3. **Performance Focused**: Optimized rendering and state management
4. **User Experience**: Intuitive interface with familiar shortcuts
5. **Extensible**: Modular architecture for future enhancements

## 🔧 Performance Optimizations

- **Efficient 3D rendering** with Three.js optimization
- **State management** with Zustand for minimal re-renders
- **Component memoization** for complex UI elements
- **Lazy loading** of 3D assets
- **TypeScript** for compile-time optimization

## 🤝 Contributing

This is a professional-grade application built to compete with established 3D software. Contributions are welcome following these guidelines:

1. **Code Quality**: Maintain TypeScript strict mode compliance
2. **Performance**: Profile changes for 3D rendering impact
3. **UI/UX**: Follow established design patterns
4. **Testing**: Add tests for new functionality
5. **Documentation**: Update README for new features

## 📈 Roadmap

### Phase 1 ✅ (Completed)
- Core 3D viewport and navigation
- Basic transform tools (move, rotate, scale)
- Primitive object creation
- Material system with PBR support
- File I/O functionality
- Professional UI/UX

### Phase 2 (Future)
- Advanced mesh editing tools
- Animation timeline and keyframes
- Node-based shader editor
- Import/Export for standard 3D formats
- Rendering engine enhancements
- Plugin system for extensibility

## 📄 License

MIT License - Built for competitive advantage in the 3D software market.

---

**Blender Lite** - Where professional 3D modeling meets modern web technology. 🎨🚀