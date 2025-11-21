# 🎮 Zork Explorer - Quick Reference Card

## 🚀 Quick Start
```bash
cd /Users/mjhaas/code/zorkA1/web
python3 -m http.server 8000
# Open browser to http://localhost:8000
```

---

## 🎯 Main Features

### 🎮 Game Terminal (Left Panel)
- Type commands: `look`, `north`, `south`, `east`, `west`
- Actions: `take`, `drop`, `open`, `read`, `inventory`
- View game output and responses
- Track moves and score in status bar

### 📝 Code Viewer (Middle Panel)
- View ZIL source code with syntax highlighting
- **Auto-sync** button: Auto-scroll to current location
- **File selector**: Switch between different .zil files
- Search: `Cmd/Ctrl + F`

### 🔍 State Inspector (Right Panel)

#### Tab: Overview
- Current location
- Score (X/350)
- Moves count
- Light status
- **Refresh State** button

#### Tab: Objects
- Object statistics
- **🌳 Object Tree Visualizer**
  - Toggle: **Show/Hide** button
  - Views: **Tree** | **Graph** | **List**
  - Click objects to see details
  - Expand/collapse nodes

#### Tab: Execution
- Execution trace/log
- **⚡ Parser Flow Debugger**
  - Toggle: **Show/Hide** button
  - Controls: **▶️ Play** | **⏩ Step** | **🎚️ Speed**
  - 6 Stages: Token → Lexical → Syntax → Object → Disambig → Action

#### Tab: Variables
- Game variables display
- Updates with game state

### ✏️ Code Editor (Bottom Panel)
- Toggle: **▼ Editor** button
- Edit code live
- **Run Code**: Compile and reload
- **Reset Code**: Revert changes

---

## ⌨️ Keyboard Shortcuts

- `Enter` - Submit command in terminal
- `Cmd/Ctrl + F` - Search code
- `Tab` - Cycle through inputs
- `Esc` - Close modals

---

## 🎨 UI Controls

### Header Buttons
- **🎮 Restart**: Reset game
- **💾 Save**: Save game state
- **📂 Load**: Load saved state
- **📐 Layout**: Change layout (3 modes)
- **🌓 Theme**: Toggle dark/light theme
- **❓ Tutorial**: Show tutorial overlay

---

## 🔧 Advanced Features

### Parser Debugger Usage
1. **Enable**: Execution tab → Show parser debugger
2. **Type command**: e.g., "take the brass lantern"
3. **Watch**: Animated 6-stage parsing
4. **Control**: 
   - **Play/Pause**: Control animation
   - **Step**: Advance one stage
   - **Speed**: Adjust animation speed
5. **Inspect**: Click any stage to see details

### Object Tree Usage
1. **Enable**: Objects tab → Show object tree
2. **Select View**:
   - **Tree**: Hierarchical view (good for exploring)
   - **Graph**: Network diagram (good for relationships)
   - **List**: Table view (good for searching)
3. **Interact**:
   - Click nodes to select
   - Expand/collapse tree branches
   - View object properties
   - See parent/child relationships

---

## 📖 Common Commands

### Movement
```
north / n      - Go north
south / s      - Go south
east / e       - Go east
west / w       - Go west
up / u         - Go up
down / d       - Go down
in             - Enter
out            - Exit
```

### Actions
```
look / l       - Look around
examine X      - Examine object
take X         - Take object
drop X         - Drop object
open X         - Open container
close X        - Close container
read X         - Read text
inventory / i  - Show inventory
```

### System
```
save           - Save game
restore        - Load game
restart        - Restart game
quit           - Quit game
```

---

## 🎯 Typical Workflow

### 1. Start Playing
```
> look
> open mailbox
> take leaflet
> read leaflet
```

### 2. Explore Code
- Watch code viewer sync to location
- Click file selector to view other files
- Use Cmd+F to search for specific routines

### 3. Debug Parsing
- Enable parser debugger
- Type command
- Watch parsing stages
- Understand how parser works

### 4. Examine Objects
- Enable object tree
- Browse object hierarchy
- Click objects to see properties
- Understand game structure

---

## 🐛 Troubleshooting

### Page won't load
- Check server is running on port 8000
- Try hard refresh: `Cmd/Ctrl + Shift + R`

### Code viewer blank
- Check file selector dropdown
- Click "Refresh State" button
- Check browser console for errors

### Parser debugger not showing
- Click "Show" button in Execution tab
- Type a command to trigger visualization
- Check that parser-debugger.js loaded

### Object tree not showing
- Click "Show" button in Objects tab
- Check that object-tree.js loaded
- Look for sample data (mailbox, leaflet, etc.)

### Commands not working
- Check terminal input field is focused
- Press Enter after typing command
- Try simple commands: `look`, `inventory`

---

## 📚 Documentation Index

- **README.md** - Main overview
- **QUICKSTART.md** - Fast setup
- **IMPLEMENTATION.md** - Technical details
- **ENHANCEMENTS.md** - New features guide
- **TESTING.md** - Test procedures
- **IDEAS.md** - Future enhancements
- **SUMMARY.md** - Project summary
- **VISUAL_GUIDE.md** - UI guide
- **THIS FILE** - Quick reference

---

## 💡 Tips & Tricks

### Learning Tips
- Play game first to understand mechanics
- Then explore code to see implementation
- Use parser debugger to learn parsing
- Use object tree to understand structure

### Efficiency Tips
- Enable auto-sync for automatic code following
- Use keyboard shortcuts for speed
- Switch between tabs to correlate information
- Save frequently during exploration

### Advanced Usage
- Edit code in editor panel
- Watch execution trace for debugging
- Study object relationships in tree view
- Analyze parsing stages for your commands

---

## 🎮 Sample Session

```
1. Start game
   > look
   
2. Enable features
   - Turn on parser debugger (Execution tab)
   - Turn on object tree (Objects tab)
   - Enable auto-sync

3. Play and learn
   > open mailbox
   [Watch parser break down the command]
   [See mailbox in object tree]
   [Code viewer shows MAILBOX definition]
   
4. Continue exploring
   > take leaflet
   > read leaflet
   [Trace execution in all three panels]
   
5. Study the code
   - Search for "MAILBOX" in code
   - Look at object properties in tree
   - Review parser stages for understanding
```

---

## 🌟 Pro Features

### For Programmers
- Study ZIL language syntax
- Understand object-oriented design
- Learn parser implementation
- Explore compiler concepts

### For Game Designers
- Analyze room connections
- Study object relationships
- Understand game state management
- Learn interactive fiction structure

### For Students
- See compilers in action
- Learn about interpreters
- Study natural language processing
- Understand virtual machines

---

## 🎨 Customization

### Themes
- Click **🌓 Theme** button to toggle
- Dark theme: Default
- Light theme: Alternative

### Layouts
- Click **📐 Layout** button to cycle
- 3-column: Default
- 2-column: Simplified
- Focus: Game emphasis

---

## 📞 Need Help?

1. Check **Tutorial** (❓ button in header)
2. Review **TESTING.md** for troubleshooting
3. Read **ENHANCEMENTS.md** for feature details
4. Check browser console for errors

---

## 🎉 Have Fun!

> *"You are in a maze of twisty little passages, all alike."*

Happy exploring! 🚀✨

---

**Zork Explorer v2.0**  
*Now with Parser Debugger & Object Tree!*
