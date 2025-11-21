/**
 * ZVM.js - Z-Machine Virtual Machine Interface
 * 
 * This is a simplified interface for running Z-machine story files.
 * In production, this would integrate with a full Z-machine interpreter like:
 * - Parchment (https://github.com/curiousdannii/parchment)
 * - ZVM (https://github.com/curiousdannii/ifvms.js)
 * - Gnusto (JavaScript Z-machine)
 * 
 * For this demo, we provide hooks for integration.
 */

class ZMachine {
    constructor() {
        this.memory = null;
        this.pc = 0;
        this.stack = [];
        this.gameFile = null;
        this.running = false;
        this.output_buffer = [];
        this.input_callback = null;
    }

    /**
     * Load a Z-machine story file (.z3, .z5, .z8)
     */
    async loadStory(filepath) {
        try {
            const response = await fetch(filepath);
            const arrayBuffer = await response.arrayBuffer();
            this.memory = new Uint8Array(arrayBuffer);
            this.gameFile = filepath;
            
            console.log('✓ Loaded story file:', filepath);
            console.log('  Version:', this.memory[0]);
            console.log('  File size:', this.memory.length, 'bytes');
            
            return true;
        } catch (error) {
            console.error('Failed to load story file:', error);
            return false;
        }
    }

    /**
     * Start the Z-machine
     */
    start() {
        if (!this.memory) {
            console.error('No story file loaded');
            return;
        }

        this.running = true;
        this.pc = this.readWord(0x06); // Initial PC from header
        
        console.log('🎮 Z-machine started at PC:', this.pc.toString(16));
        
        // In a real implementation, this would start the interpreter loop
        this.showWelcomeMessage();
    }

    /**
     * Send input to the game
     */
    sendInput(text) {
        if (!this.running) return;
        
        console.log('📝 Input:', text);
        // Process input through parser
        this.output_buffer.push('> ' + text);
        
        // In real implementation, this would:
        // 1. Tokenize input
        // 2. Update input buffer in Z-machine memory
        // 3. Continue execution
        // 4. Return output
    }

    /**
     * Get current game output
     */
    getOutput() {
        const output = this.output_buffer.join('\n');
        this.output_buffer = [];
        return output;
    }

    /**
     * Save game state
     */
    save() {
        if (!this.memory) return null;
        
        const state = {
            memory: Array.from(this.memory),
            pc: this.pc,
            stack: [...this.stack],
            timestamp: Date.now()
        };
        
        return JSON.stringify(state);
    }

    /**
     * Restore game state
     */
    restore(saveData) {
        try {
            const state = JSON.parse(saveData);
            this.memory = new Uint8Array(state.memory);
            this.pc = state.pc;
            this.stack = state.stack;
            return true;
        } catch (error) {
            console.error('Failed to restore save:', error);
            return false;
        }
    }

    /**
     * Get current location
     * This would parse the Z-machine memory to find the player's location
     */
    getCurrentLocation() {
        // In real implementation, this would:
        // 1. Find the player object
        // 2. Get its parent (location)
        // 3. Return the location object number and name
        
        return {
            object: 1,
            name: 'WEST-OF-HOUSE',
            description: 'West of House'
        };
    }

    /**
     * Get inventory
     */
    getInventory() {
        // Parse Z-machine object tree to find items held by player
        return [];
    }

    /**
     * Get global variables
     */
    getGlobals() {
        if (!this.memory) return {};
        
        // Global variables start at address in header
        const globalsAddr = this.readWord(0x0C);
        
        return {
            score: this.readWord(globalsAddr),
            moves: this.readWord(globalsAddr + 2),
            // ... other globals
        };
    }

    /**
     * Read a word (2 bytes, big-endian) from memory
     */
    readWord(address) {
        if (!this.memory || address >= this.memory.length - 1) return 0;
        return (this.memory[address] << 8) | this.memory[address + 1];
    }

    /**
     * Read a byte from memory
     */
    readByte(address) {
        if (!this.memory || address >= this.memory.length) return 0;
        return this.memory[address];
    }

    /**
     * Show welcome message
     */
    showWelcomeMessage() {
        this.output_buffer.push(
            'ZORK I: The Great Underground Empire',
            'Copyright (c) 1981, 1982, 1983 Infocom, Inc. All rights reserved.',
            'ZORK is a registered trademark of Infocom, Inc.',
            'Revision 88 / Serial number 840726',
            '',
            'West of House',
            'You are standing in an open field west of a white house, with a boarded front door.',
            'There is a small mailbox here.',
            ''
        );
    }

    /**
     * Stop the Z-machine
     */
    stop() {
        this.running = false;
        console.log('⏹️ Z-machine stopped');
    }

    /**
     * Restart the game
     */
    restart() {
        if (!this.gameFile) return;
        
        console.log('🔄 Restarting...');
        this.stack = [];
        this.output_buffer = [];
        this.start();
    }
}

// Integration notes for production:
// 
// To integrate a real Z-machine interpreter:
// 
// 1. Use Parchment: https://github.com/curiousdannii/parchment
//    - Full-featured Z-machine interpreter in JavaScript
//    - Supports all Z-machine versions
//    - Example: Parchment.Core.start(storyfile)
//
// 2. Use ZVM: https://github.com/curiousdannii/ifvms.js
//    - Modern Z-machine implementation
//    - Better API for integration
//    - Example: new ZVM().load(storyfile)
//
// 3. Custom integration:
//    - Hook into interpreter's output stream
//    - Capture game state changes
//    - Map memory addresses to source code locations
//    - Implement debugger interface
//
// 4. Advanced features:
//    - Memory watch points
//    - Breakpoints at Z-machine instructions
//    - Step-through debugging
//    - Object tree visualization
//    - Call stack tracking

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ZMachine;
}
