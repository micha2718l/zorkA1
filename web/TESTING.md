# 🧪 Testing Guide - Zork Explorer Advanced Features

## Quick Start Test

### 1. Launch Application
```bash
cd /Users/mjhaas/code/zorkA1/web
python3 -m http.server 8000
```
Open browser to: `http://localhost:8000`

---

## Feature Test Checklist

### ✅ Basic Functionality
- [ ] Page loads without errors
- [ ] Game terminal displays welcome message
- [ ] Code viewer shows syntax highlighting
- [ ] All tabs are clickable (Overview, Objects, Execution, Variables)
- [ ] Tutorial appears on first visit

### ✅ Enhanced Z-Machine
**Test Commands:**
```
> look
> north
> open mailbox
> read leaflet
> take leaflet
> inventory
> south
```

**Expected Results:**
- ✓ Location updates in status bar
- ✓ Move count increments
- ✓ Output displays in terminal
- ✓ Code viewer syncs to new location (if auto-sync enabled)

### ✅ Parser Debugger
**Steps:**
1. Switch to **Execution** tab
2. Click **Show** button next to "Parser Flow Debugger"
3. Type command: `take the brass lantern`
4. Watch animation

**Test Controls:**
- [ ] **Play/Pause** button works
- [ ] **Step** button advances stages
- [ ] **Speed slider** changes animation speed
- [ ] Can click stages to jump
- [ ] Pipeline stages light up in sequence

**Verify Pipeline Stages:**
1. Tokenization → Shows ["take", "the", "brass", "lantern"]
2. Lexical Analysis → Shows word types (VERB, ADJECTIVE, NOUN)
3. Syntax Analysis → Shows parse tree structure
4. Object Resolution → Shows matched objects
5. Disambiguation → Shows selected object
6. Action Execution → Shows action result

### ✅ Object Tree Visualizer
**Steps:**
1. Switch to **Objects** tab
2. Click **Show** button next to "Object Tree"

**Test Tree View:**
- [ ] Objects display in hierarchy
- [ ] Click **▸** to expand nodes
- [ ] Click **▾** to collapse nodes
- [ ] Hover highlights nodes
- [ ] Click node to select and show details

**Test View Modes:**
- [ ] Click **Tree** button → Shows hierarchical view
- [ ] Click **Graph** button → Shows network diagram
- [ ] Click **List** button → Shows sortable table

**Verify Sample Objects:**
- West of House (root)
  - Mailbox (container)
    - Leaflet (item)
  - Doormat (item)
- Player Inventory (separate root)

**Test Object Detail Panel:**
- [ ] Shows object ID
- [ ] Shows object name
- [ ] Lists properties
- [ ] Shows flags (CONTAINER, TAKEABLE, etc.)
- [ ] Displays relationships (parent, children)

### ✅ Code Viewer Integration
**Test Auto-Sync:**
1. Enable **Auto-sync** button (should be green/active)
2. Type: `north`
3. Check code viewer jumps to new location

**Test Manual Navigation:**
1. Disable auto-sync
2. Use file selector dropdown
3. Select different .zil files
4. Verify file content loads

**Test CodeMirror:**
- [ ] Syntax highlighting works
- [ ] Can scroll through code
- [ ] Search works (Ctrl+F / Cmd+F)
- [ ] Line numbers display
- [ ] Brackets match

### ✅ Code Editor Panel
**Steps:**
1. Click **▼ Editor** at bottom
2. Panel expands

**Test Features:**
- [ ] Can type in editor
- [ ] Syntax highlighting works
- [ ] **Run Code** button visible
- [ ] **Reset Code** button visible
- [ ] **Collapse** button works

### ✅ State Inspector
**Overview Tab:**
- [ ] Shows current location
- [ ] Shows score (0/350)
- [ ] Shows move count
- [ ] Shows light status
- [ ] **Refresh State** button works

**Variables Tab:**
- [ ] Displays game variables
- [ ] Updates when state changes

**Execution Tab:**
- [ ] Shows execution trace
- [ ] New entries append to bottom
- [ ] Timestamps appear
- [ ] Parser debugger section present

**Objects Tab:**
- [ ] Shows object statistics
- [ ] Object tree section present

---

## Integration Tests

### Test 1: Command → Parser → Tree
1. Type command: `open mailbox`
2. Verify:
   - Parser debugger animates
   - Object tree shows mailbox
   - Terminal shows result
   - State updates

### Test 2: Movement → Code → State
1. Type: `north`
2. Verify:
   - Code viewer syncs to new location
   - Status bar shows new location
   - Move count increments
   - Execution trace logs movement

### Test 3: Multi-step Sequence
1. `look`
2. `open mailbox`
3. `take leaflet`
4. `read leaflet`
5. `inventory`
6. Verify each step processes correctly

---

## Browser Compatibility

### Chrome/Edge
- [ ] All features work
- [ ] Animations smooth
- [ ] No console errors

### Firefox
- [ ] All features work
- [ ] CSS Grid displays correctly
- [ ] No console errors

### Safari
- [ ] All features work
- [ ] CodeMirror renders
- [ ] No console errors

---

## Performance Tests

### Load Time
- [ ] Page loads < 3 seconds
- [ ] All .zil files load < 5 seconds
- [ ] CodeMirror initializes quickly

### Responsiveness
- [ ] Commands process < 100ms
- [ ] Parser animation smooth (60fps)
- [ ] Tree expansion smooth
- [ ] No lag when switching tabs

### Memory
- [ ] No memory leaks after 100 commands
- [ ] Browser tab stays < 200MB
- [ ] Parser animations don't accumulate

---

## Error Handling Tests

### Invalid Commands
```
> qwerty
> asdfgh
> 123456
```
**Expected:** Graceful error messages

### Edge Cases
```
> 
> take take take
> north south east west
```
**Expected:** Reasonable responses

### Missing Data
- [ ] Page works if .zil files fail to load
- [ ] Parser works without full data
- [ ] Tree displays empty state gracefully

---

## Accessibility Tests

### Keyboard Navigation
- [ ] Tab cycles through interactive elements
- [ ] Enter activates buttons
- [ ] Arrow keys work in lists
- [ ] Escape closes modals

### Screen Reader
- [ ] Headings structured logically
- [ ] Buttons have aria-labels
- [ ] State changes announced

### Visual
- [ ] High contrast readable
- [ ] Text scalable
- [ ] No color-only information

---

## Regression Tests

### After Code Changes
1. [ ] All previous tests pass
2. [ ] No new console errors
3. [ ] No broken links
4. [ ] All buttons functional
5. [ ] Data persists correctly

---

## Known Issues to Watch For

### Potential Bugs:
1. **Object tree not initializing** → Check ObjectTreeVisualizer instantiation
2. **Parser debugger not animating** → Verify ParserDebugger class loaded
3. **Code viewer blank** → Check file paths are correct
4. **Z-machine not responding** → Verify zmachine-enhanced.js loaded
5. **Tabs not switching** → Check event listeners attached

### Browser Console:
Look for errors like:
```
ReferenceError: ObjectTreeVisualizer is not defined
TypeError: Cannot read property 'render' of null
Failed to load resource: the server responded with a status of 404
```

---

## Success Criteria

### ✅ All Tests Pass When:
- No console errors
- All features interactive
- Parser animation smooth
- Object tree renders correctly
- Z-machine processes commands
- Code viewer syncs properly
- State updates accurately
- UI responsive and fast

### 🎉 Ready for Demo When:
- All integration tests pass
- No critical bugs
- Performance acceptable
- Documentation complete
- User can complete full walkthrough

---

## Troubleshooting

### Problem: Parser debugger doesn't show
**Solution:** Check browser console, verify parser-debugger.js loaded

### Problem: Object tree shows "empty"
**Solution:** Verify sample data in updateObjectTree() method

### Problem: Commands don't process
**Solution:** Check zmachine-enhanced.js loaded and initialized

### Problem: Code viewer doesn't sync
**Solution:** Enable auto-sync button, check location mapping

### Problem: Styles look wrong
**Solution:** Hard refresh (Ctrl+Shift+R), check style.css loaded

---

## Test Results Template

```
Date: _____________
Tester: ___________
Browser: __________

Basic Functionality:     [PASS/FAIL]
Z-Machine:              [PASS/FAIL]
Parser Debugger:        [PASS/FAIL]
Object Tree:            [PASS/FAIL]
Code Viewer:            [PASS/FAIL]
Integration:            [PASS/FAIL]

Notes:
_______________________
_______________________
_______________________
```

---

## Next Steps After Testing

1. **Fix any bugs found**
2. **Document issues** in GitHub issues
3. **Add missing features** from IDEAS.md
4. **Optimize performance** if needed
5. **Deploy to production** (if ready)

---

Happy Testing! 🧪✨
