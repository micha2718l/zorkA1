// Interactive Zork Code Explorer - Main Application
// This app connects the Z-machine game with live source code viewing

class ZorkExplorer {
    constructor() {
        this.currentLocation = 'WEST-OF-HOUSE';
        this.gameStarted = false;
        this.autoSync = true;
        this.sourceFiles = {};
        this.locationMap = {};
        this.codeViewer = null;
        this.codeEditor = null;
        this.moveCount = 0;
        this.score = 0;
        this.parserDebugger = null;
        this.showParserDebug = false;
        this.objectTree = null;
        this.showObjectTree = false;
        this.zmachine = null;
        
        this.init();
    }

    async init() {
        console.log('🎮 Initializing Zork Explorer...');
        
        // Show tutorial on first visit
        if (!localStorage.getItem('zork-tutorial-seen')) {
            this.showTutorial();
        }
        
        // Initialize UI components
        this.initializeCodeMirror();
        this.setupEventListeners();
        await this.loadSourceFiles();
        this.buildLocationMap();
        this.initializeZMachine();
        this.initializeGame();
        
        console.log('✅ Zork Explorer ready!');
    }
    
    async initializeZMachine() {
        // Initialize enhanced Z-machine
        if (typeof GnustoZMachine !== 'undefined') {
            this.zmachine = new GnustoZMachine();
            
            // Set up callbacks
            this.zmachine.outputCallback = (text) => {
                const output = document.getElementById('game-output');
                output.innerHTML += text.replace(/\n/g, '<br>');
                output.scrollTop = output.scrollHeight;
            };
            
            this.zmachine.statusCallback = (state) => {
                this.currentLocation = state.location;
                this.score = state.score;
                this.moveCount = state.moves;
                this.updateGameState();
                if (this.autoSync) {
                    this.syncCodeToLocation();
                }
            };
            
            // Load story file
            await this.zmachine.loadStory('COMPILED/zork1.z3');
            console.log('✓ Z-machine initialized');
        }
    }

    initializeCodeMirror() {
        // Code Viewer (read-only)
        this.codeViewer = CodeMirror.fromTextArea(document.getElementById('code-viewer'), {
            mode: 'commonlisp',
            theme: 'monokai',
            readOnly: true,
            lineNumbers: true,
            lineWrapping: true,
            viewportMargin: Infinity
        });

        // Code Editor (editable)
        this.codeEditor = CodeMirror.fromTextArea(document.getElementById('code-editor'), {
            mode: 'commonlisp',
            theme: 'monokai',
            lineNumbers: true,
            lineWrapping: true
        });
    }

    setupEventListeners() {
        // Game input
        const gameInput = document.getElementById('game-input');
        gameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleGameCommand(gameInput.value);
                gameInput.value = '';
            }
        });

        // Game controls
        document.getElementById('restart-game').addEventListener('click', () => this.restartGame());
        document.getElementById('save-game').addEventListener('click', () => this.saveGame());
        document.getElementById('load-game').addEventListener('click', () => this.loadGame());

        // Code viewer controls
        document.getElementById('file-selector').addEventListener('change', (e) => {
            this.loadFile(e.target.value);
        });
        document.getElementById('sync-code').addEventListener('click', (e) => {
            this.autoSync = !this.autoSync;
            e.target.classList.toggle('active');
            if (this.autoSync) {
                this.syncCodeToLocation();
            }
        });

        // Editor controls
        document.getElementById('toggle-editor').addEventListener('click', () => {
            document.getElementById('editor-panel').classList.toggle('collapsed');
        });
        document.getElementById('run-code').addEventListener('click', () => this.compileAndReload());
        document.getElementById('reset-code').addEventListener('click', () => this.resetCode());

        // Header controls
        document.getElementById('toggle-layout').addEventListener('click', () => this.toggleLayout());
        document.getElementById('toggle-theme').addEventListener('click', () => this.toggleTheme());
        document.getElementById('show-tutorial').addEventListener('click', () => this.showTutorial());

        // Inspector tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Tutorial
        document.getElementById('close-tutorial').addEventListener('click', () => this.closeTutorial());
        document.getElementById('start-playing').addEventListener('click', () => this.closeTutorial());

        // Refresh state
        document.getElementById('refresh-state').addEventListener('click', () => this.updateGameState());
        
        // Parser debugger toggle
        document.getElementById('toggle-parser-debug').addEventListener('click', () => {
            this.showParserDebug = !this.showParserDebug;
            const container = document.getElementById('parser-debugger-container');
            const button = document.getElementById('toggle-parser-debug');
            
            if (this.showParserDebug) {
                container.style.display = 'block';
                button.textContent = 'Hide';
            } else {
                container.style.display = 'none';
                button.textContent = 'Show';
            }
        });
        
        // Object tree toggle
        document.getElementById('toggle-object-tree').addEventListener('click', () => {
            this.showObjectTree = !this.showObjectTree;
            const container = document.getElementById('object-tree-container');
            const button = document.getElementById('toggle-object-tree');
            
            if (this.showObjectTree) {
                container.style.display = 'block';
                button.textContent = 'Hide';
                // Initialize object tree if not already done
                if (!this.objectTree) {
                    this.objectTree = new ObjectTreeVisualizer('object-tree-container');
                    this.updateObjectTree();
                }
            } else {
                container.style.display = 'none';
                button.textContent = 'Show';
            }
        });
    }

    async loadSourceFiles() {
        // Define source files to load
        const files = [
            'zork1.zil',
            '1dungeon.zil',
            '1actions.zil',
            'gmain.zil',
            'gparser.zil',
            'gverbs.zil',
            'gglobals.zil',
            'gmacros.zil',
            'gsyntax.zil',
            'gclock.zil'
        ];

        const fileSelector = document.getElementById('file-selector');
        
        for (const file of files) {
            try {
                const response = await fetch(`/${file}`);
                const content = await response.text();
                this.sourceFiles[file] = content;
                
                // Add to file selector
                const option = document.createElement('option');
                option.value = file;
                option.textContent = file;
                fileSelector.appendChild(option);
                
                console.log(`✓ Loaded ${file}`);
            } catch (error) {
                console.warn(`Could not load ${file}:`, error);
            }
        }
    }

    buildLocationMap() {
        // Parse dungeon file to map locations to code
        const dungeonSource = this.sourceFiles['1dungeon.zil'];
        if (!dungeonSource) return;

        const lines = dungeonSource.split('\n');
        let currentObject = null;
        let currentLine = 0;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            
            // Match OBJECT or ROOM declarations
            const objMatch = line.match(/<(?:OBJECT|ROOM)\s+([A-Z-]+)/);
            if (objMatch) {
                currentObject = objMatch[1];
                this.locationMap[currentObject] = {
                    file: '1dungeon.zil',
                    line: i + 1,
                    name: currentObject
                };
            }
        }

        // Also parse actions file
        const actionsSource = this.sourceFiles['1actions.zil'];
        if (actionsSource) {
            const actionLines = actionsSource.split('\n');
            for (let i = 0; i < actionLines.length; i++) {
                const line = actionLines[i];
                const routineMatch = line.match(/<ROUTINE\s+([A-Z-]+)/);
                if (routineMatch) {
                    const routineName = routineMatch[1];
                    if (!this.locationMap[routineName]) {
                        this.locationMap[routineName] = {
                            file: '1actions.zil',
                            line: i + 1,
                            name: routineName
                        };
                    }
                }
            }
        }

        console.log('📍 Location map built:', Object.keys(this.locationMap).length, 'locations');
    }

    initializeGame() {
        const output = document.getElementById('game-output');
        
        if (this.zmachine) {
            // Use Z-machine
            this.zmachine.start();
            this.gameStarted = true;
            this.currentLocation = 'WEST-OF-HOUSE';
        } else {
            // Fallback: Simulate game start
            output.innerHTML = `<div style="color: #00ff9f; font-weight: bold;">ZORK I: The Great Underground Empire</div>
<div style="color: #8a9ba8; font-style: italic;">Copyright (c) 1983 Infocom, Inc. All Rights Reserved.</div>
<div style="color: #8a9ba8; margin-top: 1em;">ZORK is a registered trademark of Infocom, Inc.</div>
<div style="margin-top: 1em;">Release 88 / Serial number 840726</div>
<div style="margin-top: 1em; padding: 1em; border-left: 3px solid #00ff9f;">
<div style="font-weight: bold;">West of House</div>
<div>You are standing in an open field west of a white house, with a boarded front door.</div>
<div style="margin-top: 0.5em;">There is a small mailbox here.</div>
</div>`;
            this.gameStarted = true;
            this.currentLocation = 'WEST-OF-HOUSE';
        }
        
        this.syncCodeToLocation();
        this.addTraceEntry('Game started');
        this.updateGameState();
    }

    handleGameCommand(command) {
        if (!command.trim()) return;

        const output = document.getElementById('game-output');
        const cmd = command.toLowerCase().trim();
        
        this.addTraceEntry(`Command: ${command}`);
        
        // Use Z-machine if available
        if (this.zmachine && this.zmachine.running) {
            this.zmachine.sendInput(command);
        } else {
            // Fallback to simulated responses
            output.innerHTML += `\n<div style="color: #00ff9f; margin-top: 1em;">&gt; ${command}</div>\n`;
            this.moveCount++;
            const responses = this.simulateGameResponse(cmd);
            output.innerHTML += `<div style="margin-top: 0.5em;">${responses}</div>`;
        }
        
        // Show parser debugger if enabled
        if (this.showParserDebug && typeof ParserDebugger !== 'undefined') {
            if (!this.parserDebugger) {
                const container = document.getElementById('parser-debugger-container');
                this.parserDebugger = new ParserDebugger(container);
            }
            this.parserDebugger.visualize(command);
            this.addTraceEntry('Parser visualization updated');
        }
        
        // Auto-scroll
        output.scrollTop = output.scrollHeight;
        
        // Update state
        this.updateGameState();
        
        // Sync code if auto-sync is on
        if (this.autoSync) {
            this.syncCodeToLocation();
        }
    }

    simulateGameResponse(command) {
        // This is a simplified simulator - in production, this would connect to actual Z-machine
        const cmd = command.toLowerCase();
        
        // Movement commands
        if (cmd.match(/^(north|n|south|s|east|e|west|w)$/)) {
            return this.handleMovement(cmd);
        }
        
        // Examine commands
        if (cmd.match(/^(examine|x|look|l)/)) {
            return this.handleExamine(cmd);
        }
        
        // Take commands
        if (cmd.match(/^(take|get)/)) {
            return this.handleTake(cmd);
        }
        
        // Inventory
        if (cmd.match(/^(inventory|i)$/)) {
            return "You are empty-handed.";
        }
        
        // Open
        if (cmd.match(/^open/)) {
            return this.handleOpen(cmd);
        }
        
        return "I don't understand that command. Try HELP for assistance.";
    }

    handleMovement(direction) {
        const locations = {
            'north': { name: 'NORTH-OF-HOUSE', desc: 'North of House', text: 'You are facing the north side of a white house. There is no door here, and all the windows are boarded up. To the north a narrow path winds through the trees.' },
            'south': { name: 'SOUTH-OF-HOUSE', desc: 'South of House', text: 'You are facing the south side of a white house. There is no door here, and all the windows are boarded.' },
            'east': { name: 'EAST-OF-HOUSE', desc: 'Behind House', text: 'You are behind the white house. A path leads into the forest to the east. In one corner of the house there is a small window which is slightly ajar.' },
            'west': { name: 'WEST-OF-HOUSE', desc: 'West of House', text: 'You are standing in an open field west of a white house, with a boarded front door. There is a small mailbox here.' }
        };

        const loc = locations[direction.charAt(0)] || locations[direction];
        if (loc) {
            this.currentLocation = loc.name;
            this.addTraceEntry(`Moved to ${loc.desc}`);
            return `<div style="font-weight: bold;">${loc.desc}</div><div>${loc.text}</div>`;
        }
        
        return "You can't go that way.";
    }

    handleExamine(cmd) {
        if (cmd.includes('house')) {
            return "The house is a beautiful colonial house which is painted white. It is clear that the owners must have been extremely wealthy.";
        }
        if (cmd.includes('mailbox')) {
            return "The small mailbox is closed.";
        }
        if (cmd.includes('window')) {
            return "The window is slightly ajar, but not enough to allow entry.";
        }
        return "You see nothing special about that.";
    }

    handleTake(cmd) {
        if (cmd.includes('mailbox')) {
            return "It is securely anchored.";
        }
        return "You can't take that.";
    }

    handleOpen(cmd) {
        if (cmd.includes('mailbox')) {
            this.score += 5;
            this.addTraceEntry('Opened mailbox (+5 points)');
            return "Opening the small mailbox reveals a leaflet.";
        }
        if (cmd.includes('window')) {
            return "With great effort, you open the window far enough to allow entry.";
        }
        return "You can't open that.";
    }

    syncCodeToLocation() {
        const locInfo = this.locationMap[this.currentLocation];
        
        if (locInfo) {
            this.loadFile(locInfo.file, locInfo.line);
            document.getElementById('current-location').innerHTML = 
                `Location: <strong>${this.formatLocationName(this.currentLocation)}</strong>`;
            this.addTraceEntry(`Synced to ${locInfo.file}:${locInfo.line}`);
        } else {
            // Try to find action routine
            const actionName = this.currentLocation.replace(/-/g, '-') + '-F';
            const actionInfo = this.locationMap[actionName];
            if (actionInfo) {
                this.loadFile(actionInfo.file, actionInfo.line);
            }
        }
    }

    loadFile(filename, highlightLine = null) {
        if (!filename || !this.sourceFiles[filename]) return;
        
        const content = this.sourceFiles[filename];
        this.codeViewer.setValue(content);
        
        document.getElementById('current-file').innerHTML = 
            `File: <strong>${filename}</strong>`;
        
        // Update file selector
        document.getElementById('file-selector').value = filename;
        
        // Highlight line
        if (highlightLine) {
            setTimeout(() => {
                this.codeViewer.scrollIntoView({ line: highlightLine - 1, ch: 0 }, 100);
                this.codeViewer.addLineClass(highlightLine - 1, 'background', 'highlighted-line');
            }, 100);
        }
        
        // Copy to editor
        this.codeEditor.setValue(content);
    }

    formatLocationName(name) {
        return name.split('-').map(w => w.charAt(0) + w.slice(1).toLowerCase()).join(' ');
    }

    updateGameState() {
        // Update location
        document.getElementById('state-location').textContent = 
            this.formatLocationName(this.currentLocation);
        
        // Update score
        document.getElementById('state-score').textContent = `${this.score} / 350`;
        
        // Update moves
        document.getElementById('state-moves').textContent = this.moveCount;
        
        // Update light
        document.getElementById('state-light').textContent = 
            this.currentLocation.includes('DARK') ? 'No' : 'Yes';
        
        // Update object tree if visible
        if (this.showObjectTree && this.objectTree) {
            this.updateObjectTree();
        }
    }
    
    updateObjectTree() {
        // Get game objects from the Z-machine or create sample data
        let objects = [];
        
        if (this.zmachine && this.zmachine.objects) {
            objects = this.zmachine.objects;
        } else {
            // Sample object hierarchy for demo purposes
            objects = [
                {
                    id: 1,
                    name: 'West of House',
                    parent: 0,
                    children: [2, 3],
                    properties: {
                        desc: 'You are standing in an open field west of a white house',
                        exits: ['NORTH', 'SOUTH', 'EAST']
                    },
                    flags: ['LOCATION', 'VISITED']
                },
                {
                    id: 2,
                    name: 'Mailbox',
                    parent: 1,
                    children: [4],
                    properties: {
                        desc: 'A small mailbox',
                        capacity: 10
                    },
                    flags: ['CONTAINER', 'OPENABLE']
                },
                {
                    id: 3,
                    name: 'Doormat',
                    parent: 1,
                    children: [],
                    properties: {
                        desc: 'A rubber mat saying "Welcome to Zork!"'
                    },
                    flags: ['READABLE']
                },
                {
                    id: 4,
                    name: 'Leaflet',
                    parent: 2,
                    children: [],
                    properties: {
                        desc: 'A small leaflet',
                        text: 'WELCOME TO ZORK!'
                    },
                    flags: ['READABLE', 'TAKEABLE']
                },
                {
                    id: 5,
                    name: 'Player Inventory',
                    parent: 0,
                    children: [],
                    properties: {
                        capacity: 100
                    },
                    flags: ['INVENTORY']
                }
            ];
        }
        
        // Render the object tree
        this.objectTree.render(objects);
    }

    addTraceEntry(message) {
        const trace = document.getElementById('execution-trace');
        const time = new Date().toLocaleTimeString();
        const entry = document.createElement('div');
        entry.className = 'trace-item';
        entry.innerHTML = `
            <span class="trace-time">${time}</span>
            <span class="trace-msg">${message}</span>
        `;
        trace.appendChild(entry);
        trace.scrollTop = trace.scrollHeight;
    }

    switchTab(tabName) {
        // Update buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        
        // Update content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `tab-${tabName}`);
        });
    }

    toggleLayout() {
        const main = document.getElementById('main-content');
        const classes = ['', 'layout-2col', 'layout-focus'];
        const current = classes.findIndex(c => main.classList.contains(c) || c === '');
        const next = (current + 1) % classes.length;
        
        main.className = 'main-content ' + classes[next];
    }

    toggleTheme() {
        document.body.classList.toggle('light-theme');
        const isDark = !document.body.classList.contains('light-theme');
        this.codeViewer.setOption('theme', isDark ? 'monokai' : 'default');
        this.codeEditor.setOption('theme', isDark ? 'monokai' : 'default');
    }

    showTutorial() {
        document.getElementById('tutorial-overlay').style.display = 'flex';
    }

    closeTutorial() {
        document.getElementById('tutorial-overlay').style.display = 'none';
        localStorage.setItem('zork-tutorial-seen', 'true');
    }

    restartGame() {
        if (confirm('Are you sure you want to restart the game?')) {
            this.initializeGame();
            this.moveCount = 0;
            this.score = 0;
        }
    }

    saveGame() {
        const state = {
            location: this.currentLocation,
            moves: this.moveCount,
            score: this.score,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem('zork-save', JSON.stringify(state));
        alert('Game saved!');
        this.addTraceEntry('Game saved');
    }

    loadGame() {
        const saved = localStorage.getItem('zork-save');
        if (saved) {
            const state = JSON.parse(saved);
            this.currentLocation = state.location;
            this.moveCount = state.moves;
            this.score = state.score;
            this.updateGameState();
            this.syncCodeToLocation();
            alert('Game loaded!');
            this.addTraceEntry('Game loaded');
        } else {
            alert('No saved game found.');
        }
    }

    compileAndReload() {
        // This would require a ZILF compiler integration
        document.getElementById('editor-status').textContent = 'Compiling...';
        document.getElementById('editor-status').style.background = 'var(--warning-color)';
        
        setTimeout(() => {
            alert('⚠️ Live compilation requires ZILF compiler integration.\n\nThis feature would:\n1. Take the edited ZIL code\n2. Compile it using ZILF\n3. Generate a new .z3 file\n4. Reload the game with changes\n\nFor now, you can edit and study the code!');
            document.getElementById('editor-status').textContent = 'Ready';
            document.getElementById('editor-status').style.background = 'var(--success-color)';
        }, 500);
    }

    resetCode() {
        const currentFile = document.getElementById('file-selector').value;
        if (currentFile && this.sourceFiles[currentFile]) {
            this.codeEditor.setValue(this.sourceFiles[currentFile]);
            this.addTraceEntry(`Reset ${currentFile}`);
        }
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.zorkExplorer = new ZorkExplorer();
});

// Add CSS for highlighted lines
const style = document.createElement('style');
style.textContent = `
    .CodeMirror .highlighted-line {
        background: rgba(0, 255, 159, 0.1);
        border-left: 3px solid var(--accent-color);
    }
`;
document.head.appendChild(style);
