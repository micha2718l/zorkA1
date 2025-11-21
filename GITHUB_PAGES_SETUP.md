# GitHub Pages Setup for Zork Explorer

## Quick Setup

1. **Enable GitHub Pages**:
   - Go to your repository Settings
   - Navigate to Pages section (left sidebar)
   - Under "Source", select "Deploy from a branch"
   - Choose branch: `master` (or `main`)
   - Choose folder: `/ (root)`
   - Click Save

2. **Wait for Deployment** (usually 1-2 minutes)
   - GitHub will build and deploy your site
   - You'll see the URL: `https://micha2718l.github.io/zorkA1/`

3. **Access Your Site**:
   - Root URL will redirect to `web/index.html`
   - Direct link: `https://micha2718l.github.io/zorkA1/web/`

## What's Configured

### Files Added for GitHub Pages:
- ✅ `index.html` (root) - Redirects to web/index.html
- ✅ `.nojekyll` - Ensures all files are served (bypasses Jekyll)

### Why This Works:
1. **Root index.html**: Provides automatic redirect from root to web folder
2. **.nojekyll file**: Tells GitHub Pages to serve files as-is without Jekyll processing
3. **All assets in web/**: Everything needed is in one directory

## Troubleshooting

### If Files Don't Load:
1. Check browser console for CORS errors
2. Ensure `.nojekyll` file exists in root
3. Wait a few minutes after pushing for GitHub Pages to rebuild

### If Redirect Doesn't Work:
- Manual URL: `https://micha2718l.github.io/zorkA1/web/index.html`
- Bookmark this URL for direct access

### Common Issues:
- **404 on .zil files**: Ensure files are committed and pushed
- **CSS not loading**: Check file paths are relative
- **JavaScript errors**: Check browser console for details

## Features That Work on GitHub Pages

✅ All features are compatible:
- Game terminal and commands
- Code viewer with syntax highlighting
- Parser flow debugger
- Object tree visualizer
- All tabs and controls
- Theme switching
- Layout modes
- Tutorial system

## Performance Notes

- **Initial load**: ~2-3 seconds (loading all .zil files)
- **CDN resources**: CodeMirror loads from CDN
- **Caching**: Browser will cache static files after first load

## Custom Domain (Optional)

To use a custom domain:
1. Add a `CNAME` file with your domain name
2. Configure DNS settings at your domain registrar
3. Point to: `micha2718l.github.io`
4. Update GitHub Pages settings with custom domain

## Updates

After pushing new changes:
1. Commit and push to master/main
2. GitHub Pages rebuilds automatically
3. Wait 1-2 minutes for deployment
4. Hard refresh browser: `Cmd+Shift+R` / `Ctrl+Shift+R`

## Security

- All code runs client-side (browser)
- No server-side processing needed
- No API keys or secrets required
- Safe to host publicly

## Sharing

Share these URLs:
- **Main**: `https://micha2718l.github.io/zorkA1/`
- **Direct**: `https://micha2718l.github.io/zorkA1/web/`
- **Docs**: `https://micha2718l.github.io/zorkA1/web/README.md`

## Repository Structure

```
zorkA1/
├── index.html          ← Root redirect (for GitHub Pages)
├── .nojekyll           ← Bypass Jekyll processing
├── web/                ← Main application directory
│   ├── index.html      ← Actual application
│   ├── app.js
│   ├── style.css
│   ├── *.zil files
│   └── COMPILED/
└── [other files]
```

## Success Checklist

After enabling GitHub Pages, verify:
- [ ] Root URL loads and redirects
- [ ] Web application displays correctly
- [ ] All .zil files load (check Network tab)
- [ ] Game commands work
- [ ] Parser debugger functions
- [ ] Object tree displays
- [ ] No console errors

## Need Help?

Check these resources:
- GitHub Pages docs: https://pages.github.com/
- Troubleshooting: See `web/TESTING.md`
- Feature docs: See `web/ENHANCEMENTS.md`

---

**Ready to go live!** 🚀

Just push these changes and enable GitHub Pages in your repository settings.
