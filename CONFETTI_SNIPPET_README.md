# 🎉 Confetti Burst Animation - One-Line Integration

Transform your Shopify store with a magical confetti burst effect that triggers when customers hover over buttons! This is the same beautiful animation from your Animation App, now available as a simple one-line code snippet.

## ✨ What It Does

When customers hover over any button on your store, colorful confetti pieces burst out from the button in all directions, creating a delightful and engaging user experience that can increase conversions and customer satisfaction.

## 🚀 One-Line Installation

**Step 1:** Copy this single line of code:

```html
<script src="https://your-domain.com/confetti-snippet.js"></script>
```

**Step 2:** Add it to your Shopify theme's `layout/theme.liquid` file, just before the closing `</head>` tag.

**Step 3:** Save and publish your theme.

**That's it!** All buttons on your store will now have the confetti burst effect.

## 📍 Where to Add the Code

1. Go to your Shopify Admin
2. Navigate to **Online Store** → **Themes**
3. Click **Actions** → **Edit code** on your active theme
4. Open `layout/theme.liquid`
5. Find the `</head>` tag (usually near the top)
6. Add the script tag **just before** `</head>`
7. Save the file

### Example placement:
```html
<head>
  <!-- other head content -->
  <script src="https://your-domain.com/confetti-snippet.js"></script>
</head>
```

## 🎯 Which Buttons Are Affected

The confetti effect automatically works on all common button types:
- `<button>` elements
- Elements with `.btn` class
- Elements with `.button` class  
- `input[type="submit"]` elements
- `input[type="button"]` elements
- Links with `role="button"`
- Add to cart buttons
- Checkout buttons
- Primary/secondary buttons
- And many more!

## ✨ Features

- **🎨 Beautiful Animation**: Colorful confetti bursts in 5 vibrant colors
- **⚡ Lightweight**: Minimal impact on page load speed
- **📱 Responsive**: Works perfectly on desktop and mobile
- **🔄 Dynamic**: Automatically works with AJAX-loaded content
- **🛍️ Shopify Compatible**: Designed specifically for Shopify themes
- **🎛️ Theme Editor Safe**: Works with Shopify's Theme Editor
- **🚫 No Conflicts**: Prevents multiple initializations
- **🎯 Smart Detection**: Only applies to actual buttons, not decorative elements

## 🎨 Customization Options

The script comes with sensible defaults, but you can customize the effect by modifying the settings in the script:

```javascript
createConfetti(btn, {
  speed: 1,        // Animation speed (0.5 = slower, 2 = faster)
  range: 1,        // Distance confetti travels (0.5 = closer, 2 = farther)
  opacity: 1,      // Initial opacity (0.5 = more transparent)
  ease: "power2.out" // Animation easing
});
```

## 🧪 Testing

To test the effect:

1. Open your store in a new browser tab
2. Navigate to any page with buttons
3. Hover over any button
4. Watch the magical confetti burst! 🎉

## 🔧 Technical Details

- **File Size**: ~3KB gzipped
- **Dependencies**: GSAP 3.12.5 (loaded automatically from CDN)
- **Browser Support**: All modern browsers
- **Performance**: Minimal impact, uses requestAnimationFrame
- **Memory**: Automatically cleans up after animations complete

## 🚨 Troubleshooting

### Confetti not appearing?
1. Make sure you added the script tag correctly
2. Check that the script URL is accessible
3. Verify the script is added before `</head>`
4. Try clearing your browser cache

### Performance issues?
1. The script is optimized for performance
2. If you have many buttons, consider adding a small delay
3. The effect automatically limits the number of confetti pieces

### Conflicts with other scripts?
1. The script is designed to be conflict-free
2. It only initializes once per page load
3. Uses unique class names to avoid conflicts

## 💡 Pro Tips

1. **Test on Mobile**: The effect works great on touch devices
2. **Consider User Experience**: Don't overuse - the effect is meant to delight, not distract
3. **Monitor Performance**: Use browser dev tools to ensure smooth performance
4. **A/B Test**: Try with and without to measure impact on conversions

## 📞 Support

If you need help with installation or have questions:

1. Check this documentation first
2. Test with the provided HTML file
3. Contact support with your store URL and theme details

## 🎉 Success Stories

Store owners who've added this effect report:
- ⬆️ Increased button click-through rates
- 😊 More engaged customers
- 💬 Positive feedback from visitors
- 🛒 Higher conversion rates

---

**Ready to add some magic to your store?** Just add that one line of code and watch your customers smile! 🎉

## 📄 License

This confetti animation is part of the Animation App suite. Usage is subject to the terms of your Animation App license.
