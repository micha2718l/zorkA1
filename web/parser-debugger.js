/**
 * Visual Parser Debugger
 * Shows animated flow of command parsing through the system
 */

class ParserDebugger {
    constructor(container) {
        this.container = container;
        this.stages = [];
        this.currentStage = 0;
        this.isPlaying = false;
        this.speed = 1000; // ms per stage
    }

    visualize(command) {
        this.stages = this.analyzeCommand(command);
        this.render();
    }

    analyzeCommand(command) {
        const stages = [];
        
        // Stage 1: Tokenization
        const tokens = command.toLowerCase().trim().split(/\s+/);
        stages.push({
            name: 'Tokenization',
            description: 'Breaking input into words',
            input: command,
            output: tokens,
            code: 'gparser.zil:45-67',
            explanation: `The parser splits "${command}" into individual tokens: ${tokens.map(t => `"${t}"`).join(', ')}`,
            visual: this.createTokensVisual(tokens)
        });

        // Stage 2: Lexical Analysis
        const lexical = tokens.map(token => ({
            word: token,
            type: this.getWordType(token),
            dict: this.inDictionary(token)
        }));
        stages.push({
            name: 'Lexical Analysis',
            description: 'Looking up words in dictionary',
            input: tokens,
            output: lexical,
            code: 'gparser.zil:120-156',
            explanation: `Each token is checked against the game dictionary to identify verbs, nouns, adjectives, etc.`,
            visual: this.createLexicalVisual(lexical)
        });

        // Stage 3: Syntactic Analysis
        const syntax = this.parseSyntax(lexical);
        stages.push({
            name: 'Syntax Analysis',
            description: 'Matching command structure',
            input: lexical,
            output: syntax,
            code: 'gsyntax.zil:23-89',
            explanation: `Parser matches the command structure against valid syntax patterns like VERB-NOUN, VERB-NOUN-PREP-NOUN, etc.`,
            visual: this.createSyntaxVisual(syntax)
        });

        // Stage 4: Object Resolution
        const objects = this.resolveObjects(syntax);
        stages.push({
            name: 'Object Resolution',
            description: 'Finding game objects',
            input: syntax,
            output: objects,
            code: 'gparser.zil:234-301',
            explanation: `The parser searches for objects matching the nouns, checking current location and inventory.`,
            visual: this.createObjectsVisual(objects)
        });

        // Stage 5: Disambiguation
        const disambiguated = this.disambiguate(objects);
        stages.push({
            name: 'Disambiguation',
            description: 'Resolving ambiguity',
            input: objects,
            output: disambiguated,
            code: 'gparser.zil:456-523',
            explanation: `If multiple objects match, the parser asks "which one?" or makes an intelligent choice.`,
            visual: this.createDisambiguationVisual(disambiguated)
        });

        // Stage 6: Action Execution
        const action = this.determineAction(disambiguated);
        stages.push({
            name: 'Action Execution',
            description: 'Running the action',
            input: disambiguated,
            output: action,
            code: '1actions.zil:' + this.getActionLine(action),
            explanation: `The appropriate action routine is called to handle the command and modify game state.`,
            visual: this.createActionVisual(action)
        });

        return stages;
    }

    getWordType(word) {
        const verbs = ['open', 'close', 'take', 'drop', 'examine', 'read', 'go', 'north', 'south', 'east', 'west', 'look', 'inventory'];
        const prepositions = ['with', 'to', 'from', 'in', 'on', 'under'];
        const articles = ['the', 'a', 'an'];
        
        if (verbs.includes(word)) return 'VERB';
        if (prepositions.includes(word)) return 'PREP';
        if (articles.includes(word)) return 'ARTICLE';
        return 'NOUN';
    }

    inDictionary(word) {
        // Simulated dictionary check
        return word.length > 1;
    }

    parseSyntax(lexical) {
        const verb = lexical.find(l => l.type === 'VERB');
        const nouns = lexical.filter(l => l.type === 'NOUN');
        const prep = lexical.find(l => l.type === 'PREP');
        
        return {
            verb: verb?.word || null,
            directObject: nouns[0]?.word || null,
            preposition: prep?.word || null,
            indirectObject: nouns[1]?.word || null,
            pattern: this.identifyPattern(verb, nouns, prep)
        };
    }

    identifyPattern(verb, nouns, prep) {
        if (!verb) return 'INVALID';
        if (nouns.length === 0) return 'VERB';
        if (nouns.length === 1 && !prep) return 'VERB-DOBJ';
        if (nouns.length === 2 || prep) return 'VERB-DOBJ-PREP-IOBJ';
        return 'UNKNOWN';
    }

    resolveObjects(syntax) {
        return {
            verb: syntax.verb,
            directObject: syntax.directObject ? {
                name: syntax.directObject,
                object: this.findObject(syntax.directObject),
                location: 'HERE'
            } : null,
            indirectObject: syntax.indirectObject ? {
                name: syntax.indirectObject,
                object: this.findObject(syntax.indirectObject),
                location: 'INVENTORY'
            } : null
        };
    }

    findObject(name) {
        const objects = {
            'mailbox': 'MAILBOX',
            'leaflet': 'LEAFLET',
            'house': 'WHITE-HOUSE',
            'window': 'WINDOW',
            'lamp': 'BRASS-LANTERN'
        };
        return objects[name] || 'UNKNOWN';
    }

    disambiguate(objects) {
        // Simplified - in reality this checks for multiple matches
        return {
            ...objects,
            resolved: true,
            ambiguous: false
        };
    }

    determineAction(disambiguated) {
        return {
            verb: disambiguated.verb,
            prso: disambiguated.directObject?.object,
            prsi: disambiguated.indirectObject?.object,
            routine: this.getRoutineName(disambiguated.verb, disambiguated.directObject?.object)
        };
    }

    getRoutineName(verb, object) {
        if (object) return `${object}-F`;
        return `${verb?.toUpperCase()}-ROUTINE`;
    }

    getActionLine(action) {
        // Return approximate line number for action
        return '142-189';
    }

    // Visual creation methods
    createTokensVisual(tokens) {
        return `
            <div class="parser-visual tokens-visual">
                ${tokens.map((token, i) => `
                    <div class="token" style="animation-delay: ${i * 0.1}s">
                        <div class="token-text">"${token}"</div>
                        <div class="token-index">Token ${i + 1}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    createLexicalVisual(lexical) {
        return `
            <div class="parser-visual lexical-visual">
                ${lexical.map((item, i) => `
                    <div class="lexical-item ${item.type.toLowerCase()}" style="animation-delay: ${i * 0.15}s">
                        <div class="lex-word">${item.word}</div>
                        <div class="lex-type">${item.type}</div>
                        <div class="lex-dict">${item.dict ? '✓ In Dict' : '✗ Unknown'}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    createSyntaxVisual(syntax) {
        return `
            <div class="parser-visual syntax-visual">
                <div class="syntax-tree">
                    ${syntax.verb ? `<div class="syntax-node verb-node" data-label="VERB">${syntax.verb}</div>` : ''}
                    ${syntax.directObject ? `<div class="syntax-node dobj-node" data-label="DOBJ">${syntax.directObject}</div>` : ''}
                    ${syntax.preposition ? `<div class="syntax-node prep-node" data-label="PREP">${syntax.preposition}</div>` : ''}
                    ${syntax.indirectObject ? `<div class="syntax-node iobj-node" data-label="IOBJ">${syntax.indirectObject}</div>` : ''}
                </div>
                <div class="syntax-pattern">Pattern: <strong>${syntax.pattern}</strong></div>
            </div>
        `;
    }

    createObjectsVisual(objects) {
        return `
            <div class="parser-visual objects-visual">
                ${objects.directObject ? `
                    <div class="object-match">
                        <div class="object-name">${objects.directObject.name}</div>
                        <div class="object-arrow">→</div>
                        <div class="object-ref">${objects.directObject.object}</div>
                        <div class="object-loc">${objects.directObject.location}</div>
                    </div>
                ` : ''}
                ${objects.indirectObject ? `
                    <div class="object-match">
                        <div class="object-name">${objects.indirectObject.name}</div>
                        <div class="object-arrow">→</div>
                        <div class="object-ref">${objects.indirectObject.object}</div>
                        <div class="object-loc">${objects.indirectObject.location}</div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    createDisambiguationVisual(disambiguated) {
        return `
            <div class="parser-visual disambig-visual">
                <div class="disambig-status ${disambiguated.ambiguous ? 'ambiguous' : 'clear'}">
                    ${disambiguated.ambiguous ? '⚠️ Multiple matches found' : '✓ Unambiguous'}
                </div>
                ${disambiguated.resolved ? '<div class="disambig-resolved">✓ Resolved</div>' : ''}
            </div>
        `;
    }

    createActionVisual(action) {
        return `
            <div class="parser-visual action-visual">
                <div class="action-call">
                    <div class="action-routine">${action.routine}</div>
                    <div class="action-params">
                        <div class="param">PRSO: ${action.prso || 'none'}</div>
                        <div class="param">PRSI: ${action.prsi || 'none'}</div>
                    </div>
                </div>
            </div>
        `;
    }

    render() {
        if (!this.container) return;

        const html = `
            <div class="parser-debugger">
                <div class="debugger-header">
                    <h3>🔍 Parser Flow Visualization</h3>
                    <div class="debugger-controls">
                        <button class="dbg-btn" id="dbg-play">${this.isPlaying ? '⏸️ Pause' : '▶️ Play'}</button>
                        <button class="dbg-btn" id="dbg-step">⏭️ Step</button>
                        <button class="dbg-btn" id="dbg-reset">↻ Reset</button>
                        <input type="range" id="dbg-speed" min="500" max="3000" value="${this.speed}" step="100">
                        <span class="speed-label">${(this.speed / 1000).toFixed(1)}s</span>
                    </div>
                </div>
                
                <div class="debugger-pipeline">
                    ${this.stages.map((stage, i) => `
                        <div class="pipeline-stage ${i === this.currentStage ? 'active' : ''} ${i < this.currentStage ? 'completed' : ''}"
                             data-stage="${i}">
                            <div class="stage-number">${i + 1}</div>
                            <div class="stage-name">${stage.name}</div>
                            <div class="stage-desc">${stage.description}</div>
                        </div>
                        ${i < this.stages.length - 1 ? '<div class="pipeline-arrow">→</div>' : ''}
                    `).join('')}
                </div>

                <div class="debugger-detail">
                    ${this.renderCurrentStage()}
                </div>
            </div>
        `;

        this.container.innerHTML = html;
        this.attachEventListeners();
    }

    renderCurrentStage() {
        const stage = this.stages[this.currentStage];
        if (!stage) return '';

        return `
            <div class="stage-detail">
                <div class="detail-header">
                    <h4>${stage.name}</h4>
                    <div class="code-reference">
                        <span class="code-file">📄 ${stage.code}</span>
                    </div>
                </div>
                
                <div class="detail-explanation">
                    ${stage.explanation}
                </div>

                <div class="detail-visual">
                    ${stage.visual}
                </div>

                <div class="detail-data">
                    <div class="data-column">
                        <h5>Input</h5>
                        <pre>${JSON.stringify(stage.input, null, 2)}</pre>
                    </div>
                    <div class="data-column">
                        <h5>Output</h5>
                        <pre>${JSON.stringify(stage.output, null, 2)}</pre>
                    </div>
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        const playBtn = document.getElementById('dbg-play');
        const stepBtn = document.getElementById('dbg-step');
        const resetBtn = document.getElementById('dbg-reset');
        const speedSlider = document.getElementById('dbg-speed');

        if (playBtn) playBtn.addEventListener('click', () => this.togglePlay());
        if (stepBtn) stepBtn.addEventListener('click', () => this.step());
        if (resetBtn) resetBtn.addEventListener('click', () => this.reset());
        if (speedSlider) speedSlider.addEventListener('input', (e) => {
            this.speed = parseInt(e.target.value);
            document.querySelector('.speed-label').textContent = (this.speed / 1000).toFixed(1) + 's';
        });

        // Click stages to jump
        document.querySelectorAll('.pipeline-stage').forEach((el, i) => {
            el.addEventListener('click', () => {
                this.currentStage = i;
                this.render();
            });
        });
    }

    togglePlay() {
        this.isPlaying = !this.isPlaying;
        if (this.isPlaying) {
            this.play();
        }
        this.render();
    }

    play() {
        if (!this.isPlaying) return;
        
        this.step();
        
        if (this.currentStage < this.stages.length - 1) {
            setTimeout(() => this.play(), this.speed);
        } else {
            this.isPlaying = false;
        }
    }

    step() {
        if (this.currentStage < this.stages.length - 1) {
            this.currentStage++;
            this.render();
        }
    }

    reset() {
        this.currentStage = 0;
        this.isPlaying = false;
        this.render();
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ParserDebugger;
}
