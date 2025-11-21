# Interactive Zork Explorer - Implementation Guide

## 🎯 Current Status

✅ **Complete MVP Features:**
- Multi-pane interface (Game | Code | Inspector)
- Syntax-highlighted ZIL code viewer
- Location-to-code mapping system
- Game state inspector with tabs
- Educational tutorial system
- Retro terminal aesthetic
- Responsive layout with theme switching
- Execution trace logging

⚠️ **Stub/Demo Features:**
- Game commands (simulated responses)
- Z-machine interpreter (interface only)
- Code compilation (UI ready, needs ZILF integration)

## 🚀 Making It Fully Functional

### Phase 1: Real Z-Machine Integration (CRITICAL)

Currently, the game uses simulated responses. To make it truly functional:

#### Option A: Use Parchment (Recommended)

```html
<!-- Add to index.html -->
<script src="https://cdn.jsdelivr.net/gh/curiousdannii/parchment@master/dist/parchment.min.js"></script>
```

```javascript
// Replace ZMachine stub in app.js
class ParchmentIntegration {
    constructor() {
        this.parchment = null;
        this.gameOutput = document.getElementById('game-output');
    }
    
    async init() {
        this.parchment = new Parchment({
            container: this.gameOutput,
            lib: {
                /* Parchment configuration */
            }
        });
        
        await this.parchment.open('../COMPILED/zork1.z3');
    }
    
    sendCommand(text) {
        this.parchment.input(text);
    }
    
    // Hook into Parchment's output stream
    captureOutput() {
        // Parse Parchment's output to extract:
        // - Current location
        // - Room description
        // - Objects present
        // - Score/moves
    }
}
```

#### Option B: Use Emglken/ZVM

```bash
# Download ZVM
curl -o web/zvm-full.js https://raw.githubusercontent.com/curiousdannii/ifvms.js/master/dist/zvm.min.js
```

```javascript
// In app.js
import { ZVM } from './zvm-full.js';

const vm = new ZVM();
await vm.load('../COMPILED/zork1.z3');

// Hook output
vm.on('output', (text) => {
    this.handleGameOutput(text);
});

// Send input
vm.input(command);
```

### Phase 2: Enhanced State Inspection

Currently shows simulated state. To make it real:

```javascript
// Add to ZorkExplorer class
async inspectZMachineState() {
    // Read Z-machine memory directly
    const globals = this.zvm.readGlobals();
    const player = this.zvm.findPlayerObject();
    const location = this.zvm.getObjectParent(player);
    
    return {
        location: this.zvm.getObjectName(location),
        score: globals[1],  // Score is typically global 1
        moves: globals[2],   // Moves in global 2
        inventory: this.zvm.getChildObjects(player),
        nearbyObjects: this.zvm.getChildObjects(location)
    };
}

// Parse object tree
getObjectTree() {
    const objects = [];
    for (let i = 1; i <= this.zvm.getObjectCount(); i++) {
        objects.push({
            id: i,
            name: this.zvm.getObjectName(i),
            parent: this.zvm.getObjectParent(i),
            sibling: this.zvm.getObjectSibling(i),
            child: this.zvm.getObjectChild(i),
            properties: this.zvm.getObjectProperties(i)
        });
    }
    return objects;
}
```

### Phase 3: Live Code Compilation

Requires server-side ZILF compilation:

#### Setup ZILF Server

```python
# server/compile_server.py
from flask import Flask, request, jsonify
import subprocess
import os

app = Flask(__name__)

@app.route('/api/compile', methods=['POST'])
def compile_zil():
    code = request.json['code']
    filename = request.json['filename']
    
    # Write code to temp file
    temp_path = f'/tmp/{filename}'
    with open(temp_path, 'w') as f:
        f.write(code)
    
    # Run ZILF compiler
    result = subprocess.run(
        ['zilf', temp_path, '-o', '/tmp/output.z3'],
        capture_output=True,
        text=True
    )
    
    if result.returncode == 0:
        # Read compiled file
        with open('/tmp/output.z3', 'rb') as f:
            compiled = f.read()
        
        return jsonify({
            'success': True,
            'z3': compiled.hex()  # Send as hex string
        })
    else:
        return jsonify({
            'success': False,
            'error': result.stderr
        })

if __name__ == '__main__':
    app.run(port=5000)
```

#### Client Integration

```javascript
// In app.js
async compileAndReload() {
    const code = this.codeEditor.getValue();
    const filename = document.getElementById('file-selector').value;
    
    this.updateStatus('Compiling...', 'warning');
    
    try {
        const response = await fetch('http://localhost:5000/api/compile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code, filename })
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Convert hex back to binary
            const z3Data = this.hexToBytes(result.z3);
            
            // Reload Z-machine with new file
            await this.zvm.loadStory(z3Data);
            this.zvm.restart();
            
            this.updateStatus('Compiled successfully!', 'success');
            this.addTraceEntry('Code recompiled and reloaded');
        } else {
            this.updateStatus('Compilation failed', 'error');
            alert('Compilation Error:\n' + result.error);
        }
    } catch (error) {
        this.updateStatus('Error', 'error');
        console.error('Compilation error:', error);
    }
}
```

### Phase 4: Advanced Debugger

Add breakpoints and step-through debugging:

```javascript
class ZMachineDebugger {
    constructor(zvm) {
        this.zvm = zvm;
        this.breakpoints = new Set();
        this.watchpoints = new Map();
        this.stepping = false;
        this.callStack = [];
    }
    
    // Set breakpoint at Z-machine PC address
    setBreakpoint(address) {
        this.breakpoints.add(address);
    }
    
    // Watch memory address
    watchMemory(address, callback) {
        this.watchpoints.set(address, callback);
    }
    
    // Step through instructions
    step() {
        this.stepping = true;
        const instruction = this.zvm.stepInstruction();
        this.updateCallStack(instruction);
        return instruction;
    }
    
    // Map PC to source code
    mapPCToSource(pc) {
        // This requires debug info from ZILF compilation
        // ZILF can output .dbg files with PC -> source line mapping
        const debugInfo = this.loadDebugInfo();
        return debugInfo.findSourceLine(pc);
    }
}
```

### Phase 5: Object Tree Visualizer

Add visual representation of object containment:

```javascript
class ObjectTreeVisualizer {
    constructor(zvm) {
        this.zvm = zvm;
    }
    
    generateTree() {
        const tree = this.buildObjectTree();
        return this.renderD3Tree(tree);
    }
    
    buildObjectTree() {
        const objects = this.zvm.getAllObjects();
        const root = { name: 'World', children: [] };
        
        // Build hierarchical structure
        objects.forEach(obj => {
            if (obj.parent === 0) {
                root.children.push(this.buildNode(obj));
            }
        });
        
        return root;
    }
    
    buildNode(obj) {
        return {
            name: obj.name,
            id: obj.id,
            properties: obj.properties,
            children: this.zvm.getChildObjects(obj.id)
                .map(child => this.buildNode(child))
        };
    }
    
    renderD3Tree(data) {
        // Use D3.js for interactive visualization
        const svg = d3.select('#object-tree-svg');
        const tree = d3.tree().size([height, width]);
        // ... D3 tree rendering code
    }
}
```

## 🎓 Educational Enhancement Ideas

### 1. Annotated Code Tours

```javascript
const codeTours = {
    'intro': {
        title: 'Introduction to ZIL',
        steps: [
            {
                file: 'zork1.zil',
                line: 1,
                highlight: [1, 10],
                explanation: 'This is the main entry point. ZIL uses angle brackets for forms, like LISP.'
            },
            {
                file: '1dungeon.zil',
                line: 14,
                highlight: [14, 20],
                explanation: 'Object definitions start with <OBJECT name>. Each object has properties...'
            }
        ]
    },
    'parser': {
        title: 'How the Parser Works',
        steps: [
            // Parser tour steps
        ]
    }
};

// Implement tour player
class CodeTour {
    start(tourName) {
        const tour = codeTours[tourName];
        this.showStep(tour.steps[0]);
    }
    
    showStep(step) {
        this.loadFile(step.file, step.line);
        this.highlightLines(step.highlight);
        this.showExplanation(step.explanation);
    }
}
```

### 2. Interactive Challenges

```javascript
const challenges = [
    {
        id: 'add-object',
        title: 'Challenge: Add a New Object',
        description: 'Add a golden key to the mailbox',
        hint: 'Look at how other objects are defined in 1dungeon.zil',
        solution: `
<OBJECT GOLDEN-KEY
    (IN MAILBOX)
    (SYNONYM KEY)
    (ADJECTIVE GOLDEN GOLD)
    (DESC "golden key")
    (FLAGS TAKEBIT)>
        `,
        validation: (code) => {
            return code.includes('GOLDEN-KEY') && 
                   code.includes('(IN MAILBOX)');
        }
    }
];
```

### 3. Code Diff Viewer

```javascript
class CodeDiff {
    showDiff(original, modified) {
        const diff = this.computeDiff(original, modified);
        this.renderDiff(diff);
    }
    
    computeDiff(original, modified) {
        // Use diff-match-patch library
        const dmp = new diff_match_patch();
        const diffs = dmp.diff_main(original, modified);
        dmp.diff_cleanupSemantic(diffs);
        return diffs;
    }
    
    renderDiff(diffs) {
        // Render side-by-side with highlighting
    }
}
```

## 📊 Performance Optimizations

### 1. Lazy Load Source Files

```javascript
async loadSourceFile(filename) {
    if (!this.sourceFiles[filename]) {
        const response = await fetch(`../${filename}`);
        this.sourceFiles[filename] = await response.text();
    }
    return this.sourceFiles[filename];
}
```

### 2. Virtual Scrolling for Large Files

```javascript
// Use CodeMirror's viewport
codeViewer.setOption('viewportMargin', 50); // Only render 50 lines above/below
```

### 3. Debounce State Updates

```javascript
updateGameState = debounce(() => {
    // Update UI
}, 100);
```

## 🐛 Debugging Tips

### 1. Z-Machine Memory Inspector

```javascript
// Add memory viewer tab
function showMemoryDump(address, length) {
    const bytes = this.zvm.memory.slice(address, address + length);
    return formatHexDump(bytes, address);
}
```

### 2. Instruction Tracer

```javascript
class InstructionTracer {
    trace() {
        const instruction = this.zvm.decodeInstruction();
        console.log(`PC: ${instruction.pc.toString(16)}`);
        console.log(`Opcode: ${instruction.opcode}`);
        console.log(`Operands: ${instruction.operands}`);
    }
}
```

## 🌐 Deployment

### Static Hosting (GitHub Pages)

```bash
# Push to gh-pages branch
git subtree push --prefix web origin gh-pages
```

### With Backend (Heroku)

```yaml
# Procfile
web: python server/compile_server.py
```

## 📱 Mobile Support

Add touch gestures and responsive layout:

```css
@media (max-width: 768px) {
    .main-content {
        grid-template-columns: 1fr;
        grid-template-rows: 1fr 1fr 1fr;
    }
    
    .panel {
        min-height: 300px;
    }
}
```

```javascript
// Add swipe gestures
let touchStartX = 0;
document.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
});

document.addEventListener('touchend', e => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > 50) {
        // Swipe detected
        this.switchPanel(diff > 0 ? 'next' : 'prev');
    }
});
```

## 🎯 Next Steps

1. **Integrate real Z-machine** (Phase 1)
2. **Test with actual Zork gameplay**
3. **Add ZILF compilation server** (Phase 3)
4. **Create educational content** (Tours, challenges)
5. **Deploy to web** (GitHub Pages)
6. **Gather feedback** from IF community
7. **Iterate and improve**

---

**This is a powerful educational tool waiting to happen!**

The foundation is solid. With a real Z-machine interpreter integrated, this becomes an incredible way to learn about classic game development, parsers, and interactive fiction.
