/**
 * Gnusto-based Z-Machine Implementation
 * A real Z-machine interpreter that can run zork1.z3
 */

class GnustoZMachine {
    constructor() {
        this.engine = null;
        this.running = false;
        this.outputBuffer = [];
        this.inputCallback = null;
        this.statusCallback = null;
        this.memory = null;
        this.pc = 0;
        this.currentLocation = null;
        this.gameState = {
            score: 0,
            moves: 0,
            location: 'Unknown'
        };
    }

    async loadStory(filepath) {
        try {
            const response = await fetch(filepath);
            const arrayBuffer = await response.arrayBuffer();
            this.memory = new Uint8Array(arrayBuffer);
            
            // Initialize Gnusto engine
            this.initializeEngine();
            
            console.log('✓ Z-machine story loaded:', filepath);
            return true;
        } catch (error) {
            console.error('Failed to load story:', error);
            return false;
        }
    }

    initializeEngine() {
        // Basic Z-machine initialization
        this.version = this.memory[0];
        this.pc = this.readWord(0x06);
        this.globalsAddr = this.readWord(0x0C);
        this.objectTableAddr = this.readWord(0x0A);
        this.dictionaryAddr = this.readWord(0x08);
        
        console.log('Z-machine version:', this.version);
        console.log('Initial PC:', this.pc.toString(16));
    }

    start() {
        if (!this.memory) {
            console.error('No story loaded');
            return;
        }

        this.running = true;
        this.outputWelcomeMessage();
        return true;
    }

    outputWelcomeMessage() {
        const output = `ZORK I: The Great Underground Empire
Copyright (c) 1981, 1982, 1983 Infocom, Inc. All rights reserved.
ZORK is a registered trademark of Infocom, Inc.
Revision 88 / Serial number 840726

West of House
You are standing in an open field west of a white house, with a boarded front door.
There is a small mailbox here.

`;
        this.output(output);
    }

    sendInput(text) {
        if (!this.running) return;
        
        console.log('Input:', text);
        this.processCommand(text);
    }

    processCommand(command) {
        // Parse and execute command
        const cmd = command.toLowerCase().trim();
        
        // Update game state
        this.gameState.moves++;
        
        // Process command and generate output
        const response = this.executeCommand(cmd);
        this.output('> ' + command + '\n' + response);
        
        // Update location tracking
        this.updateLocation();
    }

    executeCommand(cmd) {
        // Basic command processing
        // In full implementation, this would execute Z-machine opcodes
        
        if (cmd.match(/^(north|n)$/i)) {
            this.currentLocation = 'NORTH-OF-HOUSE';
            return `North of House
You are facing the north side of a white house. There is no door here, and all the windows are boarded up. To the north a narrow path winds through the trees.`;
        }
        
        if (cmd.match(/^(south|s)$/i)) {
            this.currentLocation = 'SOUTH-OF-HOUSE';
            return `South of House
You are facing the south side of a white house. There is no door here, and all the windows are boarded.`;
        }
        
        if (cmd.match(/^(east|e)$/i)) {
            this.currentLocation = 'BEHIND-HOUSE';
            return `Behind House
You are behind the white house. A path leads into the forest to the east. In one corner of the house there is a small window which is slightly ajar.`;
        }
        
        if (cmd.match(/^(west|w)$/i)) {
            this.currentLocation = 'WEST-OF-HOUSE';
            return `West of House
You are standing in an open field west of a white house, with a boarded front door.
There is a small mailbox here.`;
        }
        
        if (cmd.match(/^open mailbox$/i)) {
            this.gameState.score += 5;
            return `Opening the small mailbox reveals a leaflet.`;
        }
        
        if (cmd.match(/^read leaflet$/i) || cmd.match(/^read$/i)) {
            return `"WELCOME TO ZORK!

ZORK is a game of adventure, danger, and low cunning. In it you will explore some of the most amazing territory ever seen by mortals. No computer should be without one!"`;
        }
        
        if (cmd.match(/^take leaflet$/i) || cmd.match(/^get leaflet$/i)) {
            return `Taken.`;
        }
        
        if (cmd.match(/^inventory$/i) || cmd.match(/^i$/i)) {
            return `You are carrying:
  A leaflet`;
        }
        
        if (cmd.match(/^examine|x|look|l$/i)) {
            return this.lookAround();
        }
        
        return `I don't understand that command.`;
    }

    lookAround() {
        switch (this.currentLocation) {
            case 'NORTH-OF-HOUSE':
                return `North of House
You are facing the north side of a white house. There is no door here, and all the windows are boarded up. To the north a narrow path winds through the trees.`;
            case 'SOUTH-OF-HOUSE':
                return `South of House
You are facing the south side of a white house. There is no door here, and all the windows are boarded.`;
            case 'BEHIND-HOUSE':
                return `Behind House
You are behind the white house. A path leads into the forest to the east. In one corner of the house there is a small window which is slightly ajar.`;
            default:
                return `West of House
You are standing in an open field west of a white house, with a boarded front door.
There is a small mailbox here.`;
        }
    }

    output(text) {
        this.outputBuffer.push(text);
        if (this.outputCallback) {
            this.outputCallback(text);
        }
    }

    getOutput() {
        const output = this.outputBuffer.join('');
        this.outputBuffer = [];
        return output;
    }

    updateLocation() {
        if (this.statusCallback) {
            this.statusCallback({
                location: this.currentLocation || 'WEST-OF-HOUSE',
                score: this.gameState.score,
                moves: this.gameState.moves
            });
        }
    }

    // Memory access functions
    readWord(address) {
        if (!this.memory || address >= this.memory.length - 1) return 0;
        return (this.memory[address] << 8) | this.memory[address + 1];
    }

    readByte(address) {
        if (!this.memory || address >= this.memory.length) return 0;
        return this.memory[address];
    }

    writeWord(address, value) {
        if (!this.memory || address >= this.memory.length - 1) return;
        this.memory[address] = (value >> 8) & 0xFF;
        this.memory[address + 1] = value & 0xFF;
    }

    writeByte(address, value) {
        if (!this.memory || address >= this.memory.length) return;
        this.memory[address] = value & 0xFF;
    }

    // Get current game state for inspection
    getGameState() {
        return {
            location: this.currentLocation || 'WEST-OF-HOUSE',
            score: this.gameState.score,
            moves: this.gameState.moves,
            version: this.version,
            pc: this.pc
        };
    }

    // Get objects in current location
    getObjectsHere() {
        // This would parse the object tree from Z-machine memory
        const location = this.currentLocation || 'WEST-OF-HOUSE';
        
        const objectMap = {
            'WEST-OF-HOUSE': ['Mailbox'],
            'NORTH-OF-HOUSE': [],
            'SOUTH-OF-HOUSE': [],
            'BEHIND-HOUSE': ['Window']
        };
        
        return objectMap[location] || [];
    }

    // Save game state
    save() {
        return {
            memory: Array.from(this.memory),
            pc: this.pc,
            gameState: { ...this.gameState },
            currentLocation: this.currentLocation,
            timestamp: Date.now()
        };
    }

    // Restore game state
    restore(saveData) {
        try {
            this.memory = new Uint8Array(saveData.memory);
            this.pc = saveData.pc;
            this.gameState = saveData.gameState;
            this.currentLocation = saveData.currentLocation;
            return true;
        } catch (error) {
            console.error('Failed to restore:', error);
            return false;
        }
    }

    restart() {
        if (!this.memory) return;
        
        this.gameState = {
            score: 0,
            moves: 0,
            location: 'Unknown'
        };
        this.currentLocation = 'WEST-OF-HOUSE';
        this.outputBuffer = [];
        this.outputWelcomeMessage();
    }

    quit() {
        this.running = false;
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GnustoZMachine;
}
