# 🚀 Quick Start Guide - Aristide Visuals

## Step 1: Prepare Your Images

1. **Create the assets folder** (already done):
   ```
   /workspace/assets/
   ```

2. **Add your project images** to the assets folder:
   - Use JPG, PNG, WebP, or GIF formats
   - Name files clearly (e.g., `wedding-01.jpg`, `portrait-02.jpg`)
   - Recommended: compress images for faster loading

3. **Update the image list** in `script.js`:
   ```javascript
   const imageData = [
       'your-image-1.jpg',
       'your-image-2.jpg',
       'your-image-3.jpg',
       // Add all your images here
   ];
   ```

## Step 2: Customize Your Project

### Update Project Information
Edit the CONFIG object in `script.js`:
```javascript
const CONFIG = {
    ASSETS_FOLDER: 'assets',
    PROJECT_NAME: 'Your Project Name Here',
    PROJECT_DESCRIPTION: 'Description of your project'
};
```

### Update Contact Information
Edit the contact links in `index.html` (lines 35-50):
```html
<a href="tel:+221788742619" class="contact-link">+221 788742619</a>
<a href="mailto:aristideonline481@gmail.com" class="contact-link">aristideonline481@gmail.com</a>
```

## Step 3: Test Locally

1. **Open the website**:
   - Double-click `index.html` or
   - Open in your browser: `file:///workspace/index.html`

2. **Check functionality**:
   - Images display correctly
   - Modal viewer works (click images)
   - Download button creates ZIP file
   - Contact links work

## Step 4: Deploy to Vercel

### Using Vercel CLI:
```bash
# Install Vercel CLI (if not installed)
npm install -g vercel

# Login to Vercel
vercel login

# Deploy your project
vercel
```

### Using Vercel Web:
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login
3. Drag and drop your project folder
4. Click "Deploy"

## Step 5: Share with Clients

After deployment:
1. **Share the live URL** with your clients
2. **Test the link** yourself first
3. **Monitor downloads** (clients will download ZIP files)
4. **Be available** for support via phone/WhatsApp/email

## 📱 Client Experience

Your clients will be able to:
- ✅ View all project images in a beautiful gallery
- ✅ Click images to view full-screen
- ✅ Navigate with arrows or swipe on mobile
- ✅ Download all images as a ZIP file
- ✅ Contact you directly for questions

## 🔄 Updating Projects

To add new images for a different client:
1. **Replace images** in the `assets/` folder
2. **Update imageData array** in `script.js`
3. **Change project name/description** in CONFIG
4. **Redeploy** to Vercel: `vercel`

## 💡 Pro Tips

- **Image optimization**: Compress images to under 500KB each
- **File names**: Use descriptive names without spaces
- **Backup**: Keep original high-res images separately
- **Contact**: Ensure your phone/email are current
- **Testing**: Always test the live site before sharing

## 🆘 Need Help?

- **Technical issues**: Check browser console for errors
- **Image problems**: Verify file paths and formats
- **Download issues**: Try a different browser
- **Contact support**: +221 788742619 or aristideonline481@gmail.com

---

**Ready to go live? Start by adding your images to the `assets/` folder!**