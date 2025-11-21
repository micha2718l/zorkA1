/**
 * Object Tree Visualizer
 * Interactive visualization of game object hierarchy and relationships
 */

class ObjectTreeVisualizer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.objects = [];
        this.selectedObject = null;
        this.zoom = 1;
        this.panX = 0;
        this.panY = 0;
    }

    initialize(gameObjects) {
        this.objects = gameObjects;
        this.render();
    }

    render() {
        if (!this.container) return;

        const html = `
            <div class="object-tree-viz">
                <div class="viz-header">
                    <h3>🌳 Object Tree</h3>
                    <div class="viz-controls">
                        <button class="viz-btn" id="zoom-in">🔍+</button>
                        <button class="viz-btn" id="zoom-out">🔍-</button>
                        <button class="viz-btn" id="reset-view">↻</button>
                        <select id="view-mode" class="viz-select">
                            <option value="tree">Tree View</option>
                            <option value="graph">Graph View</option>
                            <option value="list">List View</option>
                        </select>
                    </div>
                </div>
                
                <div class="viz-canvas" id="tree-canvas">
                    ${this.renderTreeView()}
                </div>
                
                <div class="viz-info" id="object-info">
                    <div class="info-placeholder">Click an object to see details</div>
                </div>
            </div>
        `;

        this.container.innerHTML = html;
        this.attachEventListeners();
    }

    renderTreeView() {
        // Build hierarchical structure
        const tree = this.buildTree();
        return this.renderNode(tree, 0, 0);
    }

    buildTree() {
        // Create tree structure from game objects
        const rooms = [
            { id: 'WEST-OF-HOUSE', name: 'West of House', children: ['MAILBOX'] },
            { id: 'NORTH-OF-HOUSE', name: 'North of House', children: [] },
            { id: 'SOUTH-OF-HOUSE', name: 'South of House', children: [] },
            { id: 'BEHIND-HOUSE', name: 'Behind House', children: ['WINDOW'] },
            { id: 'KITCHEN', name: 'Kitchen', children: ['TABLE', 'WINDOW-2'] },
            { id: 'LIVING-ROOM', name: 'Living Room', children: ['RUG', 'TROPHY-CASE'] }
        ];

        const objects = [
            { id: 'MAILBOX', name: 'Mailbox', type: 'container', contains: ['LEAFLET'] },
            { id: 'LEAFLET', name: 'Leaflet', type: 'item' },
            { id: 'WINDOW', name: 'Window', type: 'openable' },
            { id: 'LAMP', name: 'Brass Lantern', type: 'item' },
            { id: 'SWORD', name: 'Sword', type: 'weapon' },
            { id: 'TABLE', name: 'Table', type: 'supporter', contains: ['LAMP'] },
            { id: 'RUG', name: 'Rug', type: 'item' },
            { id: 'TROPHY-CASE', name: 'Trophy Case', type: 'container' }
        ];

        return {
            id: 'WORLD',
            name: 'Game World',
            type: 'root',
            children: [
                {
                    id: 'ROOMS',
                    name: 'Locations',
                    type: 'category',
                    children: rooms.map(r => ({
                        ...r,
                        type: 'room',
                        children: r.children.map(cid => 
                            objects.find(o => o.id === cid) || { id: cid, name: cid, type: 'unknown' }
                        )
                    }))
                },
                {
                    id: 'PLAYER',
                    name: 'Player Inventory',
                    type: 'category',
                    children: []
                }
            ]
        };
    }

    renderNode(node, level, index) {
        const indent = level * 40;
        const hasChildren = node.children && node.children.length > 0;
        const nodeClass = `tree-node level-${level} type-${node.type || 'default'}`;
        
        let html = `
            <div class="${nodeClass}" style="margin-left: ${indent}px" data-id="${node.id}">
                <div class="node-content">
                    <span class="node-icon">${this.getIconFor(node.type)}</span>
                    <span class="node-name">${node.name}</span>
                    ${hasChildren ? `<span class="node-toggle">▼</span>` : ''}
                    ${node.contains ? `<span class="node-badge">${node.contains.length}</span>` : ''}
                </div>
            </div>
        `;

        if (hasChildren) {
            html += '<div class="node-children">';
            node.children.forEach((child, i) => {
                html += this.renderNode(child, level + 1, i);
            });
            html += '</div>';
        }

        return html;
    }

    getIconFor(type) {
        const icons = {
            root: '🌍',
            category: '📁',
            room: '🏠',
            container: '📦',
            item: '📄',
            weapon: '⚔️',
            openable: '🚪',
            supporter: '🪑',
            unknown: '❓'
        };
        return icons[type] || '•';
    }

    attachEventListeners() {
        // Zoom controls
        const zoomIn = document.getElementById('zoom-in');
        const zoomOut = document.getElementById('zoom-out');
        const resetView = document.getElementById('reset-view');
        const viewMode = document.getElementById('view-mode');

        if (zoomIn) zoomIn.addEventListener('click', () => this.zoomIn());
        if (zoomOut) zoomOut.addEventListener('click', () => this.zoomOut());
        if (resetView) resetView.addEventListener('click', () => this.resetView());
        if (viewMode) viewMode.addEventListener('change', (e) => this.changeView(e.target.value));

        // Node click handlers
        document.querySelectorAll('.tree-node').forEach(node => {
            node.addEventListener('click', (e) => {
                e.stopPropagation();
                this.selectNode(node.dataset.id);
            });
        });

        // Toggle expand/collapse
        document.querySelectorAll('.node-toggle').forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                const parent = e.target.closest('.tree-node').nextElementSibling;
                if (parent && parent.classList.contains('node-children')) {
                    parent.style.display = parent.style.display === 'none' ? 'block' : 'none';
                    e.target.textContent = parent.style.display === 'none' ? '▶' : '▼';
                }
            });
        });
    }

    selectNode(id) {
        // Highlight selected node
        document.querySelectorAll('.tree-node').forEach(n => n.classList.remove('selected'));
        const node = document.querySelector(`[data-id="${id}"]`);
        if (node) {
            node.classList.add('selected');
            this.showObjectInfo(id);
        }
    }

    showObjectInfo(id) {
        const infoDiv = document.getElementById('object-info');
        if (!infoDiv) return;

        // Find object details
        const objectInfo = this.findObjectById(id);
        
        if (objectInfo) {
            infoDiv.innerHTML = `
                <div class="object-detail">
                    <h4>${objectInfo.name}</h4>
                    <div class="detail-grid">
                        <div class="detail-item">
                            <label>ID:</label>
                            <span class="mono">${objectInfo.id}</span>
                        </div>
                        <div class="detail-item">
                            <label>Type:</label>
                            <span class="type-badge type-${objectInfo.type}">${objectInfo.type}</span>
                        </div>
                        ${objectInfo.location ? `
                            <div class="detail-item">
                                <label>Location:</label>
                                <span>${objectInfo.location}</span>
                            </div>
                        ` : ''}
                        ${objectInfo.contains ? `
                            <div class="detail-item">
                                <label>Contains:</label>
                                <span>${objectInfo.contains.join(', ')}</span>
                            </div>
                        ` : ''}
                    </div>
                    <div class="detail-actions">
                        <button class="detail-btn">📜 View Code</button>
                        <button class="detail-btn">🎯 Find in Game</button>
                    </div>
                </div>
            `;
        }
    }

    findObjectById(id) {
        // Recursively search for object
        const search = (node) => {
            if (node.id === id) return node;
            if (node.children) {
                for (let child of node.children) {
                    const result = search(child);
                    if (result) return result;
                }
            }
            return null;
        };

        const tree = this.buildTree();
        return search(tree);
    }

    zoomIn() {
        this.zoom = Math.min(this.zoom * 1.2, 3);
        this.applyTransform();
    }

    zoomOut() {
        this.zoom = Math.max(this.zoom / 1.2, 0.5);
        this.applyTransform();
    }

    resetView() {
        this.zoom = 1;
        this.panX = 0;
        this.panY = 0;
        this.applyTransform();
    }

    applyTransform() {
        const canvas = document.getElementById('tree-canvas');
        if (canvas) {
            canvas.style.transform = `scale(${this.zoom}) translate(${this.panX}px, ${this.panY}px)`;
        }
    }

    changeView(mode) {
        switch (mode) {
            case 'tree':
                this.renderTreeView();
                break;
            case 'graph':
                this.renderGraphView();
                break;
            case 'list':
                this.renderListView();
                break;
        }
    }

    renderGraphView() {
        // Force-directed graph layout (simplified)
        const canvas = document.getElementById('tree-canvas');
        if (!canvas) return;

        canvas.innerHTML = `
            <div class="graph-view">
                <div class="graph-info">🎨 Graph view - Coming in full version with D3.js!</div>
                <div class="graph-preview">
                    <svg width="600" height="400" viewBox="0 0 600 400">
                        <!-- Sample nodes -->
                        <circle cx="300" cy="50" r="30" fill="#00ff9f" />
                        <text x="300" y="55" text-anchor="middle" fill="#000">World</text>
                        
                        <line x1="300" y1="80" x2="150" y2="150" stroke="#00ff9f" stroke-width="2" />
                        <circle cx="150" cy="150" r="25" fill="#4ecdc4" />
                        <text x="150" y="155" text-anchor="middle" fill="#000" font-size="12">Rooms</text>
                        
                        <line x1="300" y1="80" x2="450" y2="150" stroke="#00ff9f" stroke-width="2" />
                        <circle cx="450" cy="150" r="25" fill="#4ecdc4" />
                        <text x="450" y="155" text-anchor="middle" fill="#000" font-size="12">Player</text>
                        
                        <line x1="150" y1="175" x2="100" y2="250" stroke="#4ecdc4" stroke-width="1.5" />
                        <circle cx="100" cy="250" r="20" fill="#ff6b6b" />
                        <text x="100" y="255" text-anchor="middle" fill="#fff" font-size="10">West</text>
                        
                        <line x1="150" y1="175" x2="200" y2="250" stroke="#4ecdc4" stroke-width="1.5" />
                        <circle cx="200" cy="250" r="20" fill="#ff6b6b" />
                        <text x="200" y="255" text-anchor="middle" fill="#fff" font-size="10">North</text>
                    </svg>
                </div>
            </div>
        `;
    }

    renderListView() {
        const canvas = document.getElementById('tree-canvas');
        if (!canvas) return;

        const tree = this.buildTree();
        const flatList = this.flattenTree(tree);

        canvas.innerHTML = `
            <div class="list-view">
                <table class="object-table">
                    <thead>
                        <tr>
                            <th>Icon</th>
                            <th>Name</th>
                            <th>Type</th>
                            <th>Contains</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${flatList.map(obj => `
                            <tr data-id="${obj.id}">
                                <td>${this.getIconFor(obj.type)}</td>
                                <td><strong>${obj.name}</strong></td>
                                <td><span class="type-badge type-${obj.type}">${obj.type}</span></td>
                                <td>${obj.contains ? obj.contains.length : '-'}</td>
                                <td>
                                    <button class="table-btn" onclick="selectNode('${obj.id}')">View</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    flattenTree(node, result = []) {
        result.push(node);
        if (node.children) {
            node.children.forEach(child => this.flattenTree(child, result));
        }
        return result;
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ObjectTreeVisualizer;
}
