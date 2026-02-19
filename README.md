# Authentication UI

A modern, fully responsive authentication system built with vanilla HTML, CSS, and JavaScript.

## 📁 Project Structure

```
auth-ui/
├── index.html          # Main HTML with all forms
├── css/
│   └── style.css      # Complete styling with dark mode
├── js/
│   └── script.js      # Authentication logic
└── assets/            # Assets folder (for future use)
```

## ✨ Features Implemented

### Core Features
- ✅ Login form with email and password
- ✅ Signup form with full name, email, password, and confirm password
- ✅ Forgot password form
- ✅ Smooth form switching without page reload
- ✅ Show/Hide password toggle (👁️/🙈)
- ✅ Remember Me checkbox
- ✅ Social login buttons (Google & GitHub - UI only)

### Validation Features
- ✅ Required field validation
- ✅ Email format validation
- ✅ Password strength validation (weak/medium/strong)
- ✅ Password match validation
- ✅ Real-time inline error messages
- ✅ Shake animation on errors
- ✅ Input focus states

### JavaScript Functionality
- ✅ Form validation with detailed error messages
- ✅ Password strength meter with visual indicator
- ✅ LocalStorage for user data persistence
- ✅ Dynamic form switching
- ✅ Toast notifications for success/error messages
- ✅ Theme persistence

### UI/UX Features
- ✅ Modern, clean design
- ✅ Centered authentication card
- ✅ Smooth fade-in animations
- ✅ Light/Dark mode toggle
- ✅ Fully responsive (mobile & desktop)
- ✅ Emoji icons in input fields
- ✅ Hover and focus effects
- ✅ Loading state for buttons

## 🎨 Design Highlights

### Color Scheme
- **Primary**: Indigo (#6366f1)
- **Success**: Green (#10b981)
- **Danger**: Red (#ef4444)
- **Warning**: Orange (#f59e0b)

### Animations
- Fade-in animation for form switching
- Shake animation for validation errors
- Smooth transitions on all interactive elements
- Loading spinner for form submission

### Dark Mode
- Toggle button in top-right corner
- Smooth theme transition
- Theme preference saved in localStorage
- Optimized colors for both themes

## 🚀 How to Use

1. Open `index.html` in any modern browser
2. No build tools or server required
3. All functionality works client-side

## 📝 Form Details

### Login Form
- Email (required, validated)
- Password (required)
- Remember Me checkbox
- Forgot Password link
- Social login options

### Signup Form
- Full Name (required, min 2 characters)
- Email (required, validated)
- Password (required, min 6 characters)
- Confirm Password (must match)
- Password strength indicator
- Social signup options

### Forgot Password Form
- Email (required, validated)
- Send reset link button
- Back to login link

## 🔒 Validation Rules

### Email
- Must be valid email format (user@domain.com)
- Real-time validation on blur

### Password
- Minimum 6 characters
- Strength meter shows:
  - **Weak**: < 8 characters
  - **Medium**: 8+ chars with mixed case
  - **Strong**: 8+ chars with mixed case, numbers, and symbols

### Name
- Minimum 2 characters
- Required for signup

## 💾 Data Storage

- **Users**: Stored in localStorage as JSON
- **Theme**: Saved preference (light/dark)
- **Remember Me**: Stores email for auto-fill

### LocalStorage Keys
- `authUsers`: Array of registered users
- `authTheme`: Current theme preference
- `rememberedUser`: Email for remember me feature

## 🎯 Password Strength Algorithm

```javascript
Strength calculation:
- Length >= 8 characters: +1
- Mixed case (a-z, A-Z): +1
- Contains numbers: +1
- Contains special characters: +1

Score:
- 0-1: Weak (Red)
- 2-3: Medium (Orange)
- 4: Strong (Green)
```

## 🔔 Toast Notifications

- Success messages (green)
- Error messages (red)
- Auto-dismiss after 3 seconds
- Slide-in animation from right

## 📱 Responsive Design

### Desktop (> 480px)
- Centered card layout
- Full-width inputs
- Side-by-side social buttons

### Mobile (≤ 480px)
- Optimized padding
- Stacked form options
- Full-width toast notifications
- Smaller theme toggle button

## 🎨 Customization

### Change Primary Color
Edit in `css/style.css`:
```css
:root {
    --primary: #6366f1; /* Your color here */
}
```

### Add More Social Logins
Add buttons in HTML:
```html
<button type="button" class="btn btn-social">
    <span>🔵</span> Login with Facebook
</button>
```

### Modify Validation Rules
Edit in `js/script.js`:
```javascript
validatePassword(password) {
    return password.length >= 8; // Change minimum length
}
```

## ✅ Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🎯 Future Enhancements

- OTP verification UI
- Email verification flow
- Two-factor authentication
- Profile picture upload
- Social login integration (actual OAuth)
- Backend API integration
- Session management
- Password reset via email

## 📦 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables
- **JavaScript (ES6+)**: Class-based architecture
- **LocalStorage API**: Data persistence
- **No frameworks or libraries**

## 🔐 Security Notes

⚠️ **Important**: This is a frontend-only demonstration. For production:
- Never store passwords in localStorage
- Use proper backend authentication
- Implement HTTPS
- Use secure password hashing (bcrypt, argon2)
- Add CSRF protection
- Implement rate limiting
- Use secure session management

## 📝 Code Structure

### JavaScript Classes
- `AuthApp`: Main application class
  - Form switching
  - Validation logic
  - LocalStorage management
  - Theme handling
  - Toast notifications

### CSS Organization
- Variables (colors, themes)
- Base styles
- Component styles (inputs, buttons, forms)
- Animations
- Responsive breakpoints

---

**Created with ❤️ using Vanilla JavaScript**
