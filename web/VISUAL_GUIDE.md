# 🎮 Interactive Zork Code Explorer - Visual Guide

```
╔═══════════════════════════════════════════════════════════════════════════╗
║                  🗝️  INTERACTIVE ZORK CODE EXPLORER                       ║
║          Play the legendary text adventure while exploring its code       ║
╚═══════════════════════════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────────────────────────────┐
│ Header: [⚡ Toggle Layout] [🌓 Dark/Light] [📚 Tutorial]                    │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────────┬──────────────────────┬────────────────────────────────┐
│   GAME PANEL     │   CODE VIEWER        │   STATE INSPECTOR              │
│                  │                      │                                │
│ 🎮 Terminal      │ 📜 Source Code       │ 🔍 Current State               │
│ ┌──────────────┐ │ ┌──────────────────┐ │ ┌────────────────────────────┐ │
│ │ ZORK I       │ │ │ <OBJECT WEST-OF  │ │ │ ┌───┬──────┬───────┬─────┐ │ │
│ │ West of House│ │ │   -HOUSE         │ │ │ │Var│Object│Execute│Help │ │ │
│ │              │ │ │   (IN ROOMS)     │ │ │ └───┴──────┴───────┴─────┘ │ │
│ │ You are      │ │ │   (DESC "west    │ │ │                            │ │
│ │ standing in  │ │ │    of house")    │ │ │ Location: West of House    │ │
│ │ an open      │ │ │   (LDESC         │ │ │ Score: 0 / 350             │ │
│ │ field...     │ │ │    "You are      │ │ │ Moves: 5                   │ │
│ │              │ │ │     standing")   │ │ │ Light: Yes                 │ │
│ │ There is a   │ │ │   (NORTH TO      │ │ │                            │ │
│ │ small mailbox│ │ │    NORTH-OF-     │ │ │ Inventory:                 │ │
│ │ here.        │ │ │    HOUSE)        │ │ │ • Nothing                  │ │
│ │              │ │ │   (SOUTH TO      │ │ │                            │ │
│ │              │ │ │    SOUTH-OF-     │ │ │ Nearby Objects:            │ │
│ │              │ │ │    HOUSE)>       │ │ │ • Mailbox                  │ │
│ │              │ │ │                  │ │ │                            │ │
│ └──────────────┘ │ │ ; This is the    │ │ │ Execution Trace:           │ │
│ > open mailbox   │ │ ; starting       │ │ │ 10:23 - Game started       │ │
│                  │ │ ; location       │ │ │ 10:24 - Moved north        │ │
│ [🔄 Restart]     │ │                  │ │ │ 10:24 - Moved south        │ │
│ [💾 Save]        │ │ File: 1dungeon   │ │ │ 10:25 - Examined mailbox   │ │
│ [📂 Load]        │ │ [📁 Select File] │ │ │ 10:26 - Opened mailbox     │ │
│                  │ │ [🔗 Auto-Sync ON]│ │ │                            │ │
└──────────────────┴──────────────────────┴────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 📝 CODE EDITOR (Expandable)                                    [📌 Toggle]  │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │ <OBJECT MAILBOX                                                         │ │
│ │   (IN WEST-OF-HOUSE)                                                    │ │
│ │   (SYNONYM MAILBOX BOX)                                                 │ │
│ │   (DESC "small mailbox")                                                │ │
│ │   (FLAGS CONTBIT OPENBIT)                                               │ │
│ │   (CAPACITY 10)>                                                        │ │
│ │                                                                         │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
│ [▶️ Compile & Reload] [↩️ Reset] [Status: Ready]                            │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 🎯 Key Features Illustrated

### 1. Multi-Pane Layout
```
┌─────────┬─────────┬─────────┐
│  GAME   │  CODE   │  STATE  │  ← Simultaneous views
└─────────┴─────────┴─────────┘
```

### 2. Auto-Sync Magic
```
Player types: "north"
      ↓
Game moves to: NORTH-OF-HOUSE
      ↓
Code viewer automatically shows:
┌──────────────────────────────┐
│ <OBJECT NORTH-OF-HOUSE       │
│   (DESC "north of house")    │
│   ...                        │
└──────────────────────────────┘
```

### 3. State Inspection
```
┌─────────────────────────┐
│ Game State              │
├─────────────────────────┤
│ Location: Kitchen       │
│ Score: 25 / 350        │
│ Moves: 42              │
│                        │
│ Inventory:             │
│ ✓ Brass Lantern       │
│ ✓ Leaflet             │
│                        │
│ Nearby:                │
│ • Table                │
│ • Window (open)        │
└─────────────────────────┘
```

### 4. Code Navigation
```
File Selector:
┌─────────────────────┐
│ zork1.zil          │ ← Entry point
│ 1dungeon.zil       │ ← Rooms & objects
│ 1actions.zil       │ ← Action handlers
│ gparser.zil        │ ← Command parser
│ gverbs.zil         │ ← Verb definitions
│ gmain.zil          │ ← Game loop
│ ...                │
└─────────────────────┘
```

### 5. Learning Flow
```
1. PLAY                2. SEE CODE         3. UNDERSTAND
   ↓                      ↓                    ↓
"open mailbox"  →  <OBJECT MAILBOX    →  "Objects have
                      (FLAGS OPENBIT)      properties and
                      (CAPACITY 10)>       can contain things"
                      
                      ACTION-ROUTINE   →  "Actions check
                      (COND              flags and run
                       (<FSET? OPENBIT>  conditional code"
                        ...))
```

## 📊 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                      Browser (Frontend)                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │     UI       │  │   Parser     │  │   Code Mapper    │  │
│  │  Components  │◄─┤   Handler    │◄─┤   (location →    │  │
│  │   (HTML)     │  │  (Game I/O)  │  │    code line)    │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
│         ▲                  ▲                    ▲            │
│         │                  │                    │            │
│         └──────────────────┴────────────────────┘            │
│                            │                                 │
│                  ┌─────────▼─────────┐                       │
│                  │  ZorkExplorer     │                       │
│                  │  Main Controller  │                       │
│                  └─────────┬─────────┘                       │
│                            │                                 │
│         ┌──────────────────┼──────────────────┐              │
│         ▼                  ▼                  ▼              │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  CodeMirror │  │  Z-Machine   │  │  LocalStorage│       │
│  │   Editor    │  │  Interface   │  │  (Saves)     │       │
│  └─────────────┘  └──────────────┘  └──────────────┘       │
│                            │                                 │
└────────────────────────────┼─────────────────────────────────┘
                             │
                   ┌─────────▼──────────┐
                   │   Source Files     │
                   │   *.zil files      │
                   │   zork1.z3 (game)  │
                   └────────────────────┘
```

## 🎓 Learning Paths

### Path 1: Complete Beginner
```
Week 1: Play & Observe
├─ Day 1: Play the game, watch code change
├─ Day 2: Understand room definitions
├─ Day 3: See how objects work
├─ Day 4: Follow movement commands
├─ Day 5: Examine action handlers
└─ Weekend: Free exploration

Week 2: Understand Patterns
├─ Day 1: Study similar rooms
├─ Day 2: Compare different objects
├─ Day 3: Look at verb definitions
├─ Day 4: Trace a command end-to-end
└─ Day 5: Read parser basics
```

### Path 2: Programming Student
```
Session 1: Architecture
├─ Main game loop (gmain.zil)
├─ Parser structure (gparser.zil)
└─ State management (gglobals.zil)

Session 2: Data Structures
├─ Object system
├─ Property lists
└─ Containment hierarchy

Session 3: Control Flow
├─ Conditional logic
├─ Function calls
└─ State machines
```

### Path 3: Game Designer
```
Focus Areas:
├─ 📍 World Design
│   └─ How rooms connect
├─ 🎯 Puzzle Structure
│   └─ Gates and keys
├─ 📝 Writing Style
│   └─ Descriptions and atmosphere
└─ ⚙️ Game Mechanics
    └─ Inventory and interactions
```

## 🚀 Quick Start Scenarios

### Scenario A: "I want to play Zork"
```bash
./web/start.sh
# Click through tutorial
# Type: north, examine house, etc.
# Enjoy the game!
```

### Scenario B: "I want to understand the code"
```bash
./web/start.sh
# Enable auto-sync (🔗 button)
# Move around the game
# Watch code change automatically
# Click on interesting parts
```

### Scenario C: "I want to learn to code"
```bash
./web/start.sh
# Read the tutorial
# Follow suggested learning path
# Study similar patterns
# Try the code challenges
```

### Scenario D: "I want to modify the game"
```bash
./web/start.sh
# Find object you want to change
# Copy code to editor panel
# Modify it
# (Need ZILF for compilation)
# Test your changes
```

## 🎨 Themes & Layouts

### Dark Theme (Default)
```
Background: Deep space blue (#0a0e27)
Text: Bright cyan/green (#00ff9f)
Accents: Electric purple (#7b2cbf)
Style: Retro terminal, cyberpunk
```

### Light Theme
```
Background: Clean white (#ffffff)
Text: Dark blue (#2c3e50)
Accents: Professional blue (#0066cc)
Style: Modern, readable
```

### Layout Options
```
Standard:  [Game] [Code] [State]    ← Default
2-Column:  [Game + Code] [State]    ← Focus mode
Vertical:  [Game]                   ← Mobile
           [Code]
           [State]
```

## 📱 Platform Support

### Desktop (Optimal)
```
✅ Chrome/Edge (Recommended)
✅ Firefox
✅ Safari
✅ Opera
Screen: 1280x720+ recommended
```

### Tablet (Good)
```
✅ iPad / Android tablets
⚠️ Layout adapts to vertical
📱 Touch-friendly buttons
```

### Mobile (Basic)
```
✅ Works but cramped
⚠️ Single column layout
💡 Good for reading code
```

## 🎯 Success Indicators

### You're Learning When...
```
✓ You can predict what code will run
✓ You understand room connections
✓ You see patterns in object definitions
✓ You follow command execution
✓ You want to modify things
```

### You've Mastered It When...
```
✓ You can create new rooms
✓ You understand the parser fully
✓ You can add new objects
✓ You know the game flow
✓ You can explain ZIL to others
```

## 💡 Pro Tips

### Efficiency
```
1. Use keyboard shortcuts (Ctrl+F for search)
2. Keep auto-sync ON while playing
3. Use tabs to organize information
4. Save your progress frequently
5. Toggle layout for your workflow
```

### Learning
```
1. Start simple (examine one room)
2. Compare similar code sections
3. Follow one command completely
4. Ask "why" for every line
5. Try to predict before looking
```

### Exploration
```
1. Browse all file types
2. Search for specific words
3. Follow cross-references
4. Check action routines
5. Study error handling
```

---

## 🎉 You're Ready!

Everything you need is set up and documented. Start exploring:

```bash
cd /Users/mjhaas/code/zorkA1
./web/start.sh
```

**The Great Underground Empire of Code awaits! 🗝️**
