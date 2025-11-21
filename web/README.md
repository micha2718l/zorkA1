# 🗝️ Interactive Zork Code Explorer

An innovative educational web application that lets you **play Zork** while **exploring and modifying its source code in real-time**. Perfect for learning about interactive fiction, game programming, retro computing, and LISP-based languages.

![Interactive Zork Screenshot](screenshot.png)

## 🎮 What Is This?

This project transforms the classic 1983 text adventure **Zork I** into an interactive learning experience where you can:

- **Play the game** in a retro terminal interface
- **View the ZIL source code** that powers each location and action
- **See live execution traces** as you explore
- **Inspect game state** (variables, objects, inventory)
- **Edit the code** and experiment with modifications
- **Learn about classic game architecture** from the 1980s

## 🌟 Features

### Core Features
- ✅ **Multi-pane interface**: Game, Code Viewer, State Inspector
- ✅ **Auto-sync code viewer**: Automatically shows source code for your current location
- ✅ **Syntax highlighting**: ZIL (LISP-based) syntax with CodeMirror
- ✅ **Location mapping**: Intelligent mapping between game locations and source files
- ✅ **Live state inspector**: Real-time view of game variables and objects
- ✅ **Execution tracer**: See what's happening under the hood
- ✅ **Built-in tutorial**: Learn how to use the explorer

### Educational Features
- 📚 Inline code annotations explaining ZIL constructs
- 🎯 Guided tours through the codebase
- 🔍 Search and navigate through all source files
- 📖 Help system with Zork commands and ZIL syntax
- 🎨 Multiple layout modes for different learning styles

### Advanced Features (Planned)
- 🔥 Live code compilation with ZILF
- 🐛 Breakpoint debugging
- 📊 Object tree visualization
- 🎬 Record/replay gameplay sessions
- 🏆 Coding challenges and puzzles

## 🚀 Quick Start

### Option 1: Simple HTTP Server (Recommended)

```bash
cd zorkA1/web
python3 -m http.server 8000
```

Then open: http://localhost:8000

### Option 2: Node.js Server

```bash
cd zorkA1/web
npx http-server -p 8000
```

### Option 3: VS Code Live Server

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📁 Project Structure

```
zorkA1/
├── web/                      # Web application
│   ├── index.html           # Main HTML structure
│   ├── style.css            # Retro-terminal styling
│   ├── app.js               # Main application logic
│   └── zvm.js               # Z-machine interface
├── *.zil                    # ZIL source files
├── COMPILED/
│   └── zork1.z3            # Compiled Z-machine file
└── README.md
```

### Source Files Explained

- **zork1.zil** - Main entry point, includes all other files
- **1dungeon.zil** - Room and object definitions (~2600 lines)
- **1actions.zil** - Action handlers for objects (~4100 lines)
- **gparser.zil** - Natural language parser (~1400 lines)
- **gverbs.zil** - Verb definitions and handlers
- **gmain.zil** - Main game loop and initialization
- **gglobals.zil** - Global variables and constants
- **gmacros.zil** - ZIL macro definitions
- **gsyntax.zil** - Grammar and syntax rules
- **gclock.zil** - Game clock and daemon system

## 🎓 Learning Path

### Beginner: Understanding the Basics

1. **Start with simple exploration**
   - Type basic commands: `north`, `south`, `examine mailbox`
   - Watch the code viewer automatically show relevant code
   - Notice the structure of OBJECT declarations

2. **Explore room definitions**
   - Open `1dungeon.zil`
   - Find the `<OBJECT WEST-OF-HOUSE>` declaration
   - See how properties like DESC and FLAGS work

3. **Understand the parser**
   - Type different commands
   - Look at `gparser.zil` to see how input is processed
   - Notice the verb-noun pattern matching

### Intermediate: Diving Deeper

1. **Study action handlers**
   - Look at `1actions.zil`
   - Find the `WEST-HOUSE` routine
   - See how different `RARG` values trigger different responses

2. **Explore the game loop**
   - Open `gmain.zil`
   - Study the `MAIN-LOOP` function
   - Understand how turns are processed

3. **Examine verbs**
   - Check `gverbs.zil`
   - See how verbs like TAKE, OPEN, EXAMINE are defined
   - Notice the syntax patterns

### Advanced: Mastering ZIL

1. **Modify the game**
   - Edit a room description
   - Add a new object
   - Create custom actions

2. **Understand macros**
   - Study `gmacros.zil`
   - Learn about ZIL's meta-programming features
   - See how macros simplify common patterns

3. **Analyze the parser deeply**
   - Trace how a command flows through the system
   - Understand disambiguation
   - Learn about the object matching algorithm

## 🔧 Technical Architecture

### How It Works

```
User Input → Game Terminal → Z-Machine Interpreter
                                      ↓
                              Game State Update
                                      ↓
                    ┌─────────────────┴─────────────────┐
                    ↓                                   ↓
            Location Mapper                     State Inspector
                    ↓                                   ↓
            Code Viewer (syncs)              Variables, Objects
```

### Components

1. **Z-Machine Interpreter** (`zvm.js`)
   - Runs the compiled `.z3` file
   - Currently a stub - integrate Parchment or ZVM for full functionality
   - Provides hooks for state inspection

2. **Location Mapper** (in `app.js`)
   - Parses ZIL source files
   - Builds map of locations → code lines
   - Enables auto-sync feature

3. **Code Viewer** (CodeMirror)
   - Syntax highlighting for ZIL/LISP
   - Line highlighting for current location
   - Search and navigation

4. **State Inspector**
   - Real-time game state display
   - Inventory management
   - Execution trace log

## 🎨 Customization

### Change Theme

```javascript
// In app.js, modify colors
const darkTheme = {
    primaryBg: '#0a0e27',
    accentColor: '#00ff9f',
    terminalGreen: '#00ff9f'
};
```

### Add New Features

```javascript
// Example: Add a new inspector tab
// 1. Add tab button in HTML
<button class="tab-btn" data-tab="memory">Memory</button>

// 2. Add tab content
<div class="tab-content" id="tab-memory">
    <!-- Your content -->
</div>

// 3. Tab switching is automatic!
```

### Modify Layout

```css
/* In style.css, adjust grid */
.main-content {
    grid-template-columns: 1fr 1.5fr 1fr;  /* Adjust ratios */
}
```

## 🚀 Advanced Integration

### Integrate Real Z-Machine Interpreter

Replace the stub `zvm.js` with Parchment:

```html
<script src="https://cdn.jsdelivr.net/npm/parchment@latest/dist/parchment.min.js"></script>
```

```javascript
// Initialize Parchment
const zvm = Parchment.create({
    container: document.getElementById('game-output')
});
await zvm.load('../COMPILED/zork1.z3');
```

### Add Live Compilation

Integrate ZILF compiler (requires server):

```javascript
async compileCode(zilCode) {
    const response = await fetch('/api/compile', {
        method: 'POST',
        body: JSON.stringify({ code: zilCode })
    });
    const { z3File } = await response.json();
    await this.reloadGame(z3File);
}
```

### Memory Watching

```javascript
// Watch specific memory addresses
zvm.watchMemory(0x4E38, (oldValue, newValue) => {
    console.log('Score changed:', oldValue, '→', newValue);
    this.updateScore(newValue);
});
```

## 📚 Resources

### Learn ZIL
- [ZIL Language Documentation](http://www.xlisp.org/zil.pdf)
- [ZILF Compiler](http://zilf.io)
- [Infocom Fact Sheet](http://www.infocom-if.org/fact-sheets/zork1.html)

### Z-Machine Specs
- [Z-Machine Standards Document](https://www.inform-fiction.org/zmachine/standards/)
- [Understanding the Z-Machine](https://www.if-wiki.org/Z-machine)

### Interactive Fiction
- [Interactive Fiction Database](https://ifdb.org)
- [Inform Documentation](http://inform7.com)

## 🎯 Use Cases

### Education
- **CS Courses**: Teach parsers, interpreters, game engines
- **Game Design**: Learn narrative structures and puzzle design
- **Programming History**: Experience 1980s software development

### Game Development
- **Learn IF**: Understand text adventure mechanics
- **Study Parsers**: See natural language processing in action
- **Explore State Management**: Learn game state architecture

### Retro Computing
- **Historical Analysis**: Study commercial 1980s game code
- **Language Design**: Explore LISP dialect (ZIL) features
- **Compiler Study**: Learn about early compilation techniques

## 🤝 Contributing Ideas

Want to enhance this project? Here are some ideas:

### Features to Add
- [ ] Real-time collaborative exploration
- [ ] Code diff viewer (original vs. modified)
- [ ] Visual object tree navigator
- [ ] Built-in ZIL documentation browser
- [ ] Achievement system for learning milestones
- [ ] Export modified game as playable file
- [ ] Mobile-responsive layout
- [ ] Voice input for commands
- [ ] Accessibility features

### Educational Content
- [ ] Annotated code walkthrough videos
- [ ] Interactive coding challenges
- [ ] "Modify this room" tutorials
- [ ] Parser design workshop
- [ ] Game architecture deep-dive

### Technical Improvements
- [ ] WebAssembly ZILF compiler
- [ ] Full Z-machine debugger
- [ ] Performance profiler
- [ ] Memory visualizer
- [ ] Automated testing framework

## 📝 License

This project uses:
- **Zork I source code**: Historical software, educational use
- **Web application**: MIT License (see LICENSE)
- **Dependencies**: See individual library licenses

## 🙏 Acknowledgments

- **Infocom** - For creating Zork and pioneering interactive fiction
- **Marc Blank, Dave Lebling, Bruce Daniels, Tim Anderson** - Original Zork creators
- **Jesse McGrew** - ZILF compiler author
- **The IF Community** - For preserving and documenting these treasures

## 🔮 Future Vision

This project aims to become:

1. **The** definitive way to learn about classic interactive fiction
2. A **template** for making other vintage games explorable
3. A **bridge** between retro and modern game development
4. An **inspiration** for new educational programming tools

---

**Made with ❤️ for game programmers, IF enthusiasts, and retro computing fans**

*Start your journey: `cd web && python3 -m http.server 8000`*
