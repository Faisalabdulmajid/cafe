# 🚀 Deployment Guide - GitHub Pages

## Quick Deployment Steps

### 1. Prepare Repository

```bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Cozy Corner Cafe website"
```

### 2. Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click "New Repository"
3. Name: `cafe-website` (or your preferred name)
4. Make it Public
5. Don't initialize with README (we already have one)
6. Click "Create Repository"

### 3. Connect Local to GitHub

```bash
# Add remote origin (replace USERNAME and REPO-NAME)
git remote add origin https://github.com/USERNAME/REPO-NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 4. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll down to "Pages" section (left sidebar)
4. Under "Source":
   - Select "Deploy from a branch"
   - Branch: `main`
   - Folder: `/ (root)`
5. Click "Save"

### 5. Access Your Website

After 2-3 minutes, your site will be available at:

```
https://USERNAME.github.io/REPO-NAME
```

## Alternative: Using npm scripts

If you have Node.js installed:

```bash
# Install dependencies
npm install

# Deploy to GitHub Pages
npm run deploy
```

## Custom Domain (Optional)

### 1. Add CNAME file

Create a file named `CNAME` (no extension) in root directory:

```
yourcustomdomain.com
```

### 2. Configure DNS

In your domain provider's DNS settings:

```
Type: CNAME
Name: www
Value: USERNAME.github.io

Type: A
Name: @
Value: 185.199.108.153
Value: 185.199.109.153
Value: 185.199.110.153
Value: 185.199.111.153
```

### 3. Enable in GitHub Pages Settings

1. Go to repository Settings > Pages
2. Under "Custom domain", enter your domain
3. Check "Enforce HTTPS"

## Troubleshooting

### Site not loading?

- Wait 5-10 minutes after enabling Pages
- Check repository is Public
- Ensure `index.html` is in root directory

### 404 Error?

- Verify file names are correct
- Check all links use relative paths
- Ensure no spaces in file names

### Styling not working?

- Check CSS file path in HTML
- Verify all assets use relative paths
- Clear browser cache

### Images not showing?

- Add actual images to `assets/images/` folder
- Update HTML img src attributes
- Use relative paths: `assets/images/photo.jpg`

## Performance Tips

### Before Deployment:

1. **Optimize Images**

   - Compress images (use tools like TinyPNG)
   - Use WebP format when possible
   - Add proper alt text

2. **Minify Code** (Optional)

   - Minify CSS and JS for production
   - Remove comments and unnecessary whitespace

3. **Test Responsiveness**
   - Check on different screen sizes
   - Test on various browsers

### After Deployment:

1. **Test Everything**

   - Check all links work
   - Verify responsive design
   - Test interactive features

2. **SEO Check**
   - Add Google Analytics (optional)
   - Submit to Google Search Console
   - Check meta tags are working

## Updating Your Site

```bash
# Make changes to files
# Then commit and push

git add .
git commit -m "Update: description of changes"
git push origin main
```

Changes will be live in 1-2 minutes!

## Analytics & Monitoring

### Google Analytics (Optional)

Add to `<head>` section of `index.html`:

```html
<!-- Google Analytics -->
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", "GA_MEASUREMENT_ID");
</script>
```

### Check Site Performance

- Use Google PageSpeed Insights
- Run Lighthouse audit in Chrome DevTools
- Test mobile friendliness

## Security Considerations

- Never commit sensitive data (API keys, passwords)
- Use environment variables for sensitive configs
- Keep dependencies updated
- Enable 2FA on GitHub account

## Backup Strategy

- Keep local backup of files
- Use git tags for version releases
- Consider secondary hosting (Netlify, Vercel)

---

**Need Help?**

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [HTML/CSS Validator](https://validator.w3.org/)
- [Responsive Design Checker](https://responsivedesignchecker.com/)

**Your site will be live at:**
`https://YOUR-USERNAME.github.io/YOUR-REPO-NAME`

Good luck! ☕️🚀
