# Aristide Visuals - Project Gallery Website

A professional web application for sharing visual projects with clients, featuring image galleries, modal viewing, and bulk download functionality.

## 🚀 Features

- **Professional Gallery**: Clean, responsive image gallery with masonry layout
- **Modal Viewer**: Click any image to view in full-screen with navigation
- **Bulk Download**: Download all project images as a ZIP file
- **Mobile Responsive**: Optimized for all devices
- **Contact Integration**: Direct contact links for WhatsApp, phone, and email
- **Fast Loading**: Optimized images with lazy loading
- **Modern Design**: Clean, professional interface

## 📁 Project Structure

```
aristide-visuals/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # Functionality and interactions
├── assets/             # Put your project images here
└── README.md           # This file
```

## 🖼️ Adding Your Images

### Method 1: Direct File Addition (Recommended)

1. **Add images to the `assets` folder**:
   ```
   assets/
   ├── project-image-1.jpg
   ├── project-image-2.png
   ├── project-image-3.jpeg
   └── project-image-4.webp
   ```

2. **Update the `imageData` array in `script.js`**:
   ```javascript
   const imageData = [
       'project-image-1.jpg',
       'project-image-2.png',
       'project-image-3.jpeg',
       'project-image-4.webp'
   ];
   ```

### Method 2: Use the JavaScript API

Open browser console and use:
```javascript
// Add a single image
aristideVisuals.addImage('new-image.jpg', 'Description');

// Remove an image by index
aristideVisuals.removeImage(0);

// Update project information
aristideVisuals.setProjectInfo('Wedding Photography', 'Beautiful moments captured');
```

### Supported Image Formats
- JPG/JPEG
- PNG
- GIF
- WebP
- SVG

## 🎨 Customization

### Change Project Information

Edit the `CONFIG` object in `script.js`:

```javascript
const CONFIG = {
    ASSETS_FOLDER: 'assets',
    PROJECT_NAME: 'Your Project Name',
    PROJECT_DESCRIPTION: 'Your project description'
};
```

### Modify Contact Information

Contact information is embedded in `index.html`. Update the links in the hero section:

```html
<a href="tel:+221788742619" class="contact-link">+221 788742619</a>
<a href="mailto:aristideonline481@gmail.com" class="contact-link">aristideonline481@gmail.com</a>
<a href="https://wa.me/221788742619" class="contact-link">WhatsApp</a>
```

### Customize Colors & Styling

Edit `styles.css` to change:
- **Primary Color**: `#0A2540` (dark blue)
- **Background**: `#F9FAFB` (light gray)
- **Text Colors**: Various neutral tones
- **Spacing**: 4px grid system

## 🚀 Deployment to Vercel

### Option 1: Vercel CLI (Recommended)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Follow the prompts** and your site will be live!

### Option 2: Vercel Web Interface

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub, GitLab, or Bitbucket
3. Click "New Project"
4. Upload your files or connect your repository
5. Click "Deploy"

### Automatic Deployments

Connect your GitHub repository to Vercel for automatic deployments:
1. Push code to GitHub
2. Connect repository in Vercel dashboard
3. Every push will trigger a new deployment

## 📱 Usage Guide

### For Clients

1. **Viewing Images**: Click any image to open in full-screen mode
2. **Navigation**: Use arrow keys, on-screen buttons, or swipe on mobile
3. **Download**: Click "Download All (.zip)" to get all images
4. **Contact**: Use the contact links for support

### For You (Website Owner)

1. **Update Images**: Add new images to `assets/` folder
2. **Update List**: Modify `imageData` array in `script.js`
3. **Deploy**: Run `vercel` command after changes
4. **Monitor**: Check client feedback via contact methods

## 🔧 Advanced Configuration

### Image Optimization

For best performance:
- **Compress images** before uploading (use tools like TinyPNG)
- **Use appropriate formats**: JPG for photos, PNG for graphics
- **Recommended sizes**: 
  - Width: 1920px max
  - File size: Under 500KB per image

### Download Functionality

The download feature:
- Creates a ZIP file with all project images
- Preserves original file names and formats
- Shows progress indicator during creation
- Works offline once page is loaded

### Mobile Experience

Optimizations included:
- Touch-friendly navigation
- Swipe gestures for image browsing
- Responsive grid layout
- Optimized loading for mobile networks

## 🆘 Troubleshooting

### Images Not Showing

1. **Check file paths**: Ensure images are in `assets/` folder
2. **Update imageData array**: Add filenames to the array
3. **File formats**: Ensure supported formats (JPG, PNG, etc.)
4. **File names**: Use simple names without spaces or special characters

### Download Not Working

1. **JavaScript enabled**: Ensure browser has JavaScript enabled
2. **CORS issues**: Some browsers may block local file downloads
3. **Large files**: Very large images may timeout during ZIP creation

### Deployment Issues

1. **File structure**: Ensure all files are in the correct locations
2. **Vercel build**: No build step required - it's a static site
3. **Domain**: Vercel provides a free subdomain, or use custom domain

## 📞 Support

For technical support or questions:

- **Phone/WhatsApp**: +221 788742619
- **Email**: aristideonline481@gmail.com
- **WhatsApp**: [Direct link](https://wa.me/221788742619)

## 📄 License

This project is created for Aristide Visuals. All rights reserved.

---

**Last Updated**: December 2025
**Version**: 1.0.0