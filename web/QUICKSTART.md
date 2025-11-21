# 🚀 Quick Start Guide

## Getting Started in 60 Seconds

### 1. Start the Server

```bash
cd /Users/mjhaas/code/zorkA1
./web/start.sh
```

Or manually:

```bash
cd web
python3 -m http.server 8000
```

### 2. Open Your Browser

Navigate to: **http://localhost:8000**

### 3. Play!

- Type commands in the game terminal
- Watch the code viewer show relevant source code
- Explore different files using the dropdown
- Check the State Inspector to see what's happening

## 📖 First Time User Guide

### Tutorial Mode

When you first open the app, a tutorial will appear. It explains:
- What Zork is
- What ZIL is
- How to use the explorer
- How to navigate the interface

### Basic Commands to Try

```
north
south  
east
west
examine mailbox
open mailbox
take leaflet
read leaflet
inventory
```

### Understanding the Interface

**Left Panel (Game Terminal)**
- This is where you play Zork
- Type commands and press Enter
- Game responses appear here

**Middle Panel (Code Viewer)**
- Shows ZIL source code
- Auto-syncs with your current location (when 🔗 is highlighted)
- Use dropdown to browse all files
- CodeMirror editor with syntax highlighting

**Right Panel (State Inspector)**
- **Variables Tab:** Current location, score, moves
- **Objects Tab:** Items in your location
- **Execution Tab:** Log of what's happening
- **Help Tab:** Quick reference

**Bottom Panel (Code Editor)**
- Click 📌 to expand/collapse
- Edit code here (experimental)
- Changes don't affect game yet (needs ZILF integration)

## 🎮 Gameplay Tips

### Movement
- `north`, `n` - Go north
- `south`, `s` - Go south  
- `east`, `e` - Go east
- `west`, `w` - Go west

### Interaction
- `examine [thing]` or `x [thing]` - Look closely
- `take [thing]` or `get [thing]` - Pick up
- `drop [thing]` - Drop item
- `inventory` or `i` - Check what you're carrying
- `open [thing]` - Open something
- `close [thing]` - Close something
- `read [thing]` - Read text

### Information
- `look` or `l` - Look around
- `help` - Get help
- `save` - Save your progress
- `restore` - Load saved game
- `quit` - Exit

## 🔍 Exploring the Code

### Following Your Location

1. Make sure auto-sync is ON (🔗 button highlighted green)
2. Move to a new location in the game
3. Code viewer automatically shows that location's definition

### Manual Browsing

1. Use the file dropdown to select any `.zil` file
2. Browse through the code
3. Click 🔗 again to re-enable auto-sync

### Key Files to Explore

**Start Here:**
- `1dungeon.zil` - All rooms and objects defined here
- `1actions.zil` - What happens when you interact with things

**Parser Magic:**
- `gparser.zil` - How commands are understood
- `gverbs.zil` - Verb definitions
- `gsyntax.zil` - Grammar rules

**Game Engine:**
- `gmain.zil` - Main game loop
- `gclock.zil` - Daemon system (things that happen automatically)
- `gglobals.zil` - Global variables

## 🎓 Learning Path

### Day 1: Understand Objects
1. Play until you find the mailbox
2. Type `open mailbox`
3. Look at the code viewer - see the MAILBOX object definition
4. Find where it says `(SYNONYM MAILBOX ...)`
5. Try using those synonyms in the game

### Day 2: Follow Actions  
1. Go north from west of house
2. Watch code viewer show NORTH-OF-HOUSE
3. Look in `1actions.zil` for the action handler
4. See how the `M-LOOK` message creates the description

### Day 3: Trace the Parser
1. Type a complex command: `examine the small mailbox`
2. Open `gparser.zil`
3. Find the PARSER function
4. See how it tokenizes your input

### Week 1: Make a Change
1. Find a room description you like
2. Copy it to the code editor
3. Modify the description text
4. (Would need ZILF to compile - see IMPLEMENTATION.md)

## ⚡ Pro Tips

### Keyboard Shortcuts
- `Ctrl+F` in code viewer - Search code
- `Cmd/Ctrl+[` and `Cmd/Ctrl+]` - Navigate code
- Arrow up in game terminal - Previous command

### Hidden Features
- Click the header to change themes 🌓
- Toggle layout for different screen sizes ⚡
- Save/load games to experiment 💾

### Best Learning Approach
1. **Play first** - Get familiar with the game
2. **Then read** - Look at code for places you visited  
3. **Ask why** - Why is the code structured this way?
4. **Experiment** - Try to predict what code does what
5. **Compare** - Look at similar objects/rooms

## 🐛 Troubleshooting

### "Can't connect to server"
- Make sure you started the Python server
- Check that nothing else is using port 8000
- Try: `python3 -m http.server 8001` (different port)

### Code viewer not syncing
- Check that 🔗 button is highlighted
- Try clicking it to toggle off and back on
- Some locations might not be mapped yet

### Files not loading
- Make sure you're running from the correct directory
- Files should be at `../filename.zil` relative to web folder
- Check browser console (F12) for errors

### Styling looks broken
- Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Win/Linux)
- Check that `style.css` loaded properly
- Try a different browser

## 📱 Mobile Access

The interface is responsive! Access from your phone:

1. Find your computer's local IP: `ifconfig` or `ipconfig`
2. Start server on `0.0.0.0`: `python3 -m http.server 8000 --bind 0.0.0.0`
3. On phone, go to: `http://YOUR_IP:8000`

## 🎯 Next Steps

Once you're comfortable:

1. Read `IDEAS.md` for amazing feature ideas
2. Check `IMPLEMENTATION.md` for how to add real Z-machine
3. Try `README.md` for comprehensive documentation
4. Explore the source code files directly

## 💬 Questions?

This is an educational project. The goal is to learn! Some things to explore:

- How does the parser handle ambiguity?
- How are objects organized in memory?
- How does the game track state?
- What makes text adventures work?

**Enjoy exploring the Great Underground Empire of Code! 🗝️**
