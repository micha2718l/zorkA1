# 🗝️ Zork I - Interactive Code Explorer

> **Original Zork I Source Code + Modern Interactive Learning Tool**

This repository contains the original 1983 source code for **Zork I: The Great Underground Empire** by Infocom, enhanced with a **brand new interactive web-based code explorer** that lets you play the game while learning from its source code in real-time.

---

## 🎮 NEW: Interactive Code Explorer!

**Play Zork while exploring its source code in a beautiful web interface!**

### ⚡ Quick Start

```bash
cd zorkA1
./web/start.sh
```

Opens an interactive browser experience at http://localhost:8000

### ✨ What You Get

- 🎮 **Play Zork** in a retro terminal interface
- 📜 **View source code** that auto-syncs with your location
- 🔍 **Inspect game state** in real-time (variables, objects, inventory)
- ✏️ **Edit code** and experiment (with future compilation support)
- 📚 **Learn through tutorials** and interactive help
- 🎨 **Beautiful design** with dark/light themes

### 📖 Documentation

All documentation is in the `/web` directory:

- **[QUICKSTART.md](web/QUICKSTART.md)** - Get started in 60 seconds
- **[README.md](web/README.md)** - Complete feature documentation
- **[VISUAL_GUIDE.md](web/VISUAL_GUIDE.md)** - Visual walkthrough
- **[IDEAS.md](web/IDEAS.md)** - 15+ amazing feature ideas
- **[IMPLEMENTATION.md](web/IMPLEMENTATION.md)** - Developer guide

### 🎯 Perfect For

- 📚 **CS Students** - Study parsers, compilers, game engines
- 🎮 **Game Designers** - Learn interactive fiction design
- 💻 **Programmers** - Explore classic software architecture
- 🕰️ **Retro Computing Fans** - See 1983 code in action
- 🎓 **Educators** - Use in programming courses

---

## 📂 Original Source Code

### About This Repository

Zork I is a 1980 interactive fiction game written by Marc Blank, Dave Lebling, Bruce Daniels and Tim Anderson and published by Infocom.

Further information on Zork I:

* [Wikipedia](https://en.wikipedia.org/wiki/Zork_I)
* [The Digital Antiquarian](https://www.filfre.net/2012/01/selling-zork/)
* [The Interactive Fiction Database](https://ifdb.tads.org/viewgame?id=0dbnusxunq7fw5ro)
* [The Infocom Gallery](http://gallery.guetech.org/zork1/zork1.html)
* [IFWiki](http://www.ifwiki.org/index.php/Zork_I)

### What's in This Repository

This repository contains the original source code for Zork I, written in **ZIL (Zork Implementation Language)**, a LISP dialect created at MIT. The code represents a snapshot of the Infocom development system at the time of company shutdown.

**Key Files:**
- `zork1.zil` - Main entry point
- `1dungeon.zil` - Room and object definitions (2600+ lines)
- `1actions.zil` - Action handlers (4100+ lines)
- `gparser.zil` - Natural language parser (1400+ lines)
- `gverbs.zil` - Verb definitions
- `gmain.zil` - Main game loop
- `COMPILED/zork1.z3` - Compiled Z-machine game file

### Historical Context

The source code was contributed anonymously and represents the Infocom development system at shutdown. While there's no official Infocom compiler available, the community-maintained [ZILF](http://zilf.io) compiler can compile these files.

Throughout its history, Infocom used a TOPS20 mainframe with the ZILCH compiler. This repository mirrors their source code archive and provides a window into professional game development practices from the 1980s.

### Purpose

This collection is for **education, discussion, and historical research**, allowing students and researchers to study:
- Interactive fiction game design
- Natural language parsing techniques
- Classic software architecture
- Game state management
- 1980s programming practices

---

## 🚀 Two Ways to Use This Repo

### Option 1: Interactive Explorer (NEW! Recommended)

**Modern web-based learning experience:**

```bash
./web/start.sh
```

- Play and learn simultaneously
- Beautiful interface with syntax highlighting
- Real-time code synchronization
- Built-in tutorials and help
- State inspection and debugging

👉 **See [web/README.md](web/README.md) for full details**

### Option 2: Traditional Study

**Classic source code exploration:**

- Browse the `.zil` files directly
- Study the game architecture
- Compile with ZILF compiler
- Read the code in your editor

---

## 📚 Learning Resources

### For Beginners
1. Start with the **Interactive Explorer** (`./web/start.sh`)
2. Follow the built-in tutorial
3. Read `web/QUICKSTART.md`
4. Play while watching code change

### For Programmers
1. Read `1dungeon.zil` - See object definitions
2. Study `gparser.zil` - Understand parsing
3. Explore `gmain.zil` - Learn game loop
4. Check `web/IDEAS.md` for advanced concepts

### For Educators
1. Review `web/README.md` for course integration
2. Use Interactive Explorer for live demos
3. Assign code reading exercises
4. Create challenges from `web/IDEAS.md`

---

## 🎓 What You'll Learn

### Game Design Concepts
- Text adventure structure
- Puzzle design patterns
- World building with code
- Player interaction modeling

### Programming Concepts
- Natural language parsing
- State machine design
- Object-oriented patterns (in LISP!)
- Memory-efficient coding (1980s constraints)

### Software Engineering
- Modular architecture
- Code organization at scale
- Maintainable game engines
- Professional 1980s practices

---

## 🛠️ Technical Stack

### Original Code
- **Language:** ZIL (Zork Implementation Language)
- **Paradigm:** LISP-based, functional + imperative
- **Target:** Z-machine virtual machine
- **Era:** 1980-1983

### Interactive Explorer
- **Frontend:** Pure JavaScript, HTML5, CSS3
- **Editor:** CodeMirror with LISP syntax
- **Server:** Python HTTP server (built-in)
- **Design:** Retro terminal + modern UI

---

## 🌟 Project Highlights

### What Makes This Special

1. **Authentic Code** - Real commercial source from 1983
2. **Interactive Learning** - Play while seeing what executes
3. **Beautiful Design** - Modern interface, retro feel
4. **Well Documented** - 3000+ words of guides
5. **Extensible** - Easy to add features (see IDEAS.md)
6. **Educational Focus** - Built for learning

### Recognition

This combines:
- Historical preservation ✓
- Modern technology ✓
- Educational value ✓
- Open source spirit ✓

---

## 📊 Repository Structure

```
zorkA1/
├── web/                    # Interactive Explorer (NEW!)
│   ├── index.html         # Main interface
│   ├── app.js             # Application logic
│   ├── style.css          # Beautiful styling
│   ├── start.sh           # One-command launcher
│   └── *.md               # Comprehensive docs
├── *.zil                  # Original ZIL source files
├── COMPILED/
│   └── zork1.z3          # Compiled game
└── README.md              # This file
```

---

## 🤝 Contributing

Ideas for enhancement? See **[web/IDEAS.md](web/IDEAS.md)** for:
- Time-travel debugging concepts
- AI code explanation integration
- Visual object graph ideas
- Multiplayer exploration features
- 10+ more innovative concepts

---

## 📜 License & Credits

### Original Source Code
- **Copyright:** (c) 1983 Infocom, Inc.
- **Authors:** Marc Blank, Dave Lebling, Bruce Daniels, Tim Anderson
- **Purpose:** Educational and historical use

### Interactive Explorer
- **License:** MIT (see web/ directory)
- **Created:** November 2024
- **Purpose:** Educational enhancement

---

## 🔗 Links & Resources

### Zork Resources
- [Play Zork Online](https://playclassic.games/games/adventure-dos-games-online/play-zork-great-underground-empire-online/)
- [Infocom Documentation Project](http://www.infocom-if.org/)
- [IF Archive](https://ifarchive.org/)

### ZIL & Z-Machine
- [ZILF Compiler](http://zilf.io)
- [Z-Machine Standards](https://www.inform-fiction.org/zmachine/)
- [Learning ZIL](http://www.xlisp.org/zil.pdf)

### Interactive Fiction
- [Interactive Fiction Database](https://ifdb.org)
- [Inform 7](http://inform7.com) - Modern IF language
- [IF Community](https://intfiction.org)

---

## 🎯 Quick Links

| Resource | Description | Link |
|----------|-------------|------|
| 🚀 Quick Start | Launch in 60 seconds | [web/QUICKSTART.md](web/QUICKSTART.md) |
| 📖 Full Docs | Complete documentation | [web/README.md](web/README.md) |
| 💡 Feature Ideas | Future enhancements | [web/IDEAS.md](web/IDEAS.md) |
| 🔧 Dev Guide | Implementation details | [web/IMPLEMENTATION.md](web/IMPLEMENTATION.md) |
| 🎨 Visual Guide | Screenshots & examples | [web/VISUAL_GUIDE.md](web/VISUAL_GUIDE.md) |

---

## 🎮 Get Started Now!

```bash
# Clone the repository (if not already)
git clone <your-repo-url>

# Launch the Interactive Explorer
cd zorkA1
./web/start.sh

# Opens browser at http://localhost:8000
# Play, learn, explore!
```

---

**🗝️ Welcome to the Great Underground Empire of Code!**

*Preserving history. Enabling learning. Inspiring creation.*

---

<div align="center">

**Made with ❤️ for game developers, students, and retro computing enthusiasts**

[🎮 Launch Explorer](web/start.sh) • [📚 Read Docs](web/README.md) • [💡 See Ideas](web/IDEAS.md)

</div>
