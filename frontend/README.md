# 💰 Expense Tracker

A beautiful, modern expense tracking application with advanced analytics, budget management, and interactive visualizations.

## ✨ Features

### Core Functionality
- 💸 **Add & Manage Expenses** - Track all your spending with categories
- 🎯 **Budget Management** - Set budgets per category and track usage
- 📊 **Interactive Charts** - Visualize spending trends and category breakdowns
- 📈 **Analytics Dashboard** - Deep insights into your spending patterns
- 🔍 **Search & Filter** - Find expenses quickly by category, date, or description
- 📥 **Export Data** - Download expenses as CSV for external analysis

### Advanced Features
- 🌓 **Dark Mode** - Toggle between light and dark themes
- 📅 **Monthly Views** - Filter expenses by month and year
- 📊 **6-Month Trends** - See your spending patterns over time
- 🎨 **Category Breakdown** - Visual pie charts and bar graphs
- ⚠️ **Budget Alerts** - Visual warnings when approaching budget limits
- 💾 **Local Storage** - All data saved automatically in your browser

### UI/UX Highlights
- 🎨 **Glassmorphism Design** - Modern frosted glass effects
- ✨ **Smooth Animations** - Fluid transitions and micro-interactions
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- 🎯 **Interactive Charts** - Hover effects and detailed tooltips
- 🌈 **Beautiful Gradients** - Modern color schemes throughout
- ⚡ **Fast Performance** - Optimized for smooth user experience

## 🚀 Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see the app.

### Build for Production

```bash
npm run build
```

## 📦 Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Lightning-fast build tool
- **CSS3** - Advanced styling with animations
- **LocalStorage API** - Client-side data persistence

## 🎯 How to Use

### Adding Expenses
1. Click the **"Add Expense"** button
2. Enter the amount and description
3. Select a category
4. Choose the date
5. Click **"Add Expense"**

### Setting Budgets
1. Go to the **"Budgets"** tab
2. Click **"Edit Budgets"**
3. Enter budget amounts for each category
4. Click **"Save Budgets"**

### Viewing Analytics
1. Navigate to the **"Analytics"** tab
2. View spending by category (pie chart)
3. Compare monthly spending (bar chart)
4. Analyze trends and patterns

### Exporting Data
1. Apply any filters you want
2. Click the **"Export"** button
3. Your expenses will download as a CSV file

## 🎨 Features Breakdown

### Overview Tab
- Quick stats dashboard
- Category spending breakdown
- 6-month spending trend
- Top 5 expenses
- Budget status overview

### Expenses Tab
- Complete list of all expenses
- Search and filter functionality
- Delete expenses
- Category and date filters

### Budgets Tab
- Set budgets per category
- Visual budget progress bars
- Over-budget warnings
- Budget usage percentages

### Analytics Tab
- Pie chart: Spending by category
- Bar chart: Monthly comparison
- Detailed spending insights

## 🌐 Deployment on Netlify

### Option 1: Deploy via Netlify Dashboard (Recommended)

1. **Build your app locally:**
   ```bash
   npm run build
   ```

2. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Expense Tracker"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

3. **Deploy on Netlify:**
   - Go to [netlify.com](https://netlify.com) and sign in (or create account)
   - Click **"Add new site"** → **"Import an existing project"**
   - Connect to GitHub and select your repository
   - Configure build settings:
     - **Base directory:** `frontend` (if deploying from root) or leave empty if deploying from frontend folder
     - **Build command:** `npm run build`
     - **Publish directory:** `dist`
   - Click **"Deploy site"**
   - Your app will be live in seconds! 🎉

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Navigate to frontend folder and deploy:**
   ```bash
   cd frontend
   netlify deploy --prod
   ```

4. **Follow the prompts** to complete deployment

### Option 3: Drag & Drop Deployment

1. **Build your app:**
   ```bash
   npm run build
   ```

2. **Go to [app.netlify.com/drop](https://app.netlify.com/drop)**

3. **Drag and drop the `dist` folder** from your frontend directory

4. **Your app is live!** Copy the deployment URL

---

**Note:** The `netlify.toml` and `_redirects` files are already configured for SPA routing.

## 📱 Responsive Design

The app is fully responsive and works great on:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1440px+)

## 🎯 Categories Included

- 🍔 Food & Dining
- 🚗 Transport
- 🛍️ Shopping
- 💡 Bills & Utilities
- 🎬 Entertainment
- 💊 Health & Fitness
- 📚 Education
- 📦 Other

## 💡 Tips

- Set realistic budgets to track your spending effectively
- Use categories consistently for better analytics
- Review your analytics monthly to identify spending patterns
- Export data regularly for backup

---

**Built with ❤️ for smart financial management**
