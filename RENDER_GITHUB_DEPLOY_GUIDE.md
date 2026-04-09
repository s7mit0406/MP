# 🚀 Render + GitHub Deployment Guide

Complete step-by-step guide to deploy LiveCode on Render with GitHub auto-deployment. **Easier than Heroku!**

---

## ✨ Why Render?

- ✅ **Easier setup** than Heroku
- ✅ **GitHub integration** built-in
- ✅ **Auto-deploy** on every push
- ✅ **Free tier** included
- ✅ **Free SSL/HTTPS** automatic
- ✅ **Custom domains** supported
- ✅ **No payment verification** needed for free tier

---

## 📋 Prerequisites

Verify you have:

```bash
node --version      # Should be 14.0+
npm --version       # Should be 6.0+
git --version       # Should be installed
```

All ready? ✅ Let's go!

---

## **STEP 1️⃣ - Create GitHub Repository**

GitHub will store your code and connect to Render for auto-deployment.

### 1.1 Go to GitHub

Open browser: [github.com](https://github.com)

### 1.2 Create New Repository

1. Click **"+"** icon (top right)
2. Click **"New repository"**

### 1.3 Fill Repository Details

| Field | Value |
|-------|-------|
| **Repository name** | `livecode` |
| **Description** | `Real-time pair programming platform` |
| **Public/Private** | **Public** (Render free tier needs public) |
| **.gitignore** | Leave blank (already have one) |
| **License** | MIT |

### 1.4 Create Repository

Click **"Create repository"**

✅ **Repository created!**

You'll see:
```
Quick setup — if you've done this kind of thing before

...or push an existing repository from the command line

git remote add origin https://github.com/YOUR_USERNAME/livecode.git
git branch -M main
git push -u origin main
```

**Copy these commands** - we'll use them next!

---

## **STEP 2️⃣ - Push Your Code to GitHub**

Upload your LiveCode project to GitHub.

### 2.1 Open PowerShell/Terminal

Navigate to your project:

```bash
cd c:\Users\sg434\OneDrive\Desktop\pro
```

### 2.2 Check Git Status

```bash
git status
```

**Should show:**
```
On branch main
nothing to commit, working tree clean
```

If not, run:
```bash
git add .
git commit -m "Initial commit"
```

### 2.3 Add GitHub Remote

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/livecode.git
```

**Example:**
```bash
git remote add origin https://github.com/alice-dev/livecode.git
```

### 2.4 Rename Branch (if needed)

```bash
git branch -M main
```

### 2.5 Push to GitHub

```bash
git push -u origin main
```

**Expected output:**
```
Enumerating objects: 18, done.
Counting objects: 100% (18/18), done.
Delta compression using up to 4 threads
Compressing objects: 100% (14/14), done.
Writing objects: 100% (18/18), 15.23 KiB | 1.52 MiB/s, done.
Total 18 (delta 0), reused 0 (delta 0)
To https://github.com/YOUR_USERNAME/livecode.git
 * [new branch]      main -> main
Branch 'main' is tracking 'origin/main'.
```

✅ **Code on GitHub!**

Visit: `https://github.com/YOUR_USERNAME/livecode`

---

## **STEP 3️⃣ - Create Render Account**

Sign up for free Render account.

### 3.1 Go to Render

Open browser: [render.com](https://render.com)

### 3.2 Click "Get Started"

**Top right button**

### 3.3 Sign Up with GitHub

1. Click **"Continue with GitHub"**
2. Click **"Authorize Render"**
3. GitHub asks permission → Click **"Authorize"**

### 3.4 Complete Signup

- **Confirm email** (if prompted)
- Create account

✅ **Render account created!**

You're now on the Render Dashboard.

---

## **STEP 4️⃣ - Create Web Service on Render**

Connect your GitHub repo to Render.

### 4.1 Click "New +"

**Top right of dashboard**

### 4.2 Select "Web Service"

```
[ + New ]
├── Web Service      ← Click this
├── Private Service
├── PostgreSQL
├── Redis
└── ...
```

### 4.3 Connect GitHub Repository

**Step 1: Select Repository**
- Click **"Connect a repository"**
- **Search:** `livecode`
- Click **"Connect"** next to your repo

**Step 2: Confirm Connection**
- Render asks: "Authorize Render?"
- Click **"Authorize render-oss"**

✅ **GitHub connected!**

---

## **STEP 5️⃣ - Configure Web Service**

Set up how Render runs your app.

### 5.1 Fill Service Details

| Field | Value |
|-------|-------|
| **Name** | `livecode` |
| **Environment** | Select **"Node"** |
| **Region** | Leave **default** |
| **Branch** | `main` |
| **Build Command** | `npm install` |
| **Start Command** | `node server.js` |

### 5.2 Example Configuration

```
Name: livecode
Environment: Node
Region: Oregon (US West)
Branch: main
Build Command: npm install
Start Command: node server.js
```

### 5.3 Plan (Free Tier)

- Select **"Free"** (at bottom)

### 5.4 Click "Create Web Service"

**Wait 2-3 minutes for build...**

You'll see:

```
Building...
Building image: npm install
Service is live
```

✅ **App is LIVE!**

---

## **STEP 6️⃣ - Get Your Live URL**

Your app is now running on the internet!

### 6.1 Find Your URL

On the Render dashboard, you'll see:

```
livecode
https://livecode-abc123.onrender.com
```

**Your live app URL:** 
```
https://livecode-abc123.onrender.com
```

### 6.2 Test Your App

1. Click the URL or open in browser
2. You should see the LiveCode login page
3. Test creating a room
4. Verify real-time sync works

✅ **App is working!**

---

## **STEP 7️⃣ - Test Real-Time Collaboration**

### 7.1 Create Room

1. Enter your name: `Alice`
2. Click **"🎲 Generate"**
3. Click **"Create & Join Room"**

### 7.2 Open Second Tab

1. Open new browser tab
2. Visit same URL: `https://livecode-abc123.onrender.com`
3. Enter name: `Bob`
4. Enter same room code
5. Click **"Join Room"**

### 7.3 Verify Sync

- Type code in first tab
- See it sync in second tab instantly ✨
- Send chat message
- Verify both users see it
- Check cursor tracking

✅ **Real-time collaboration works!**

---

## **STEP 8️⃣ - Share with Teammates**

Send them your live URL:

```
🌐 https://livecode-abc123.onrender.com
```

They can:
1. Open the link
2. Enter their name
3. Join your room
4. Start coding together! 🎉

---

## **STEP 9️⃣ - Enable Auto-Deploy (Optional but Recommended)**

Every time you push to GitHub, Render automatically deploys!

### 9.1 Check Current Settings

On your Render Web Service page:
- Scroll to **"Auto-Deploy"**
- Should already be **"On"** ✅

### 9.2 Verify Auto-Deploy Works

In your terminal:

```bash
# Make a small change
# Example: add a comment to server.js

# Save file and commit
git add .
git commit -m "Test auto-deploy"

# Push to GitHub
git push origin main
```

**Watch Render dashboard:**
1. You'll see **"Deploying..."**
2. Build completes
3. App restarts
4. Refresh browser - change is live! ✅

---

## **STEP 1️⃣0️⃣ - Update Your Codebase**

From now on, to update your live app:

```bash
# 1. Make changes to your files
# Edit server.js, style.css, etc.

# 2. Commit changes
git add .
git commit -m "Description of changes"

# 3. Push to GitHub
git push origin main

# 4. Render auto-deploys!
# Your live app updates automatically 🚀
```

**That's it!** No manual deployment needed.

---

## **STEP 1️⃣1️⃣ - Monitor Deployment**

### View Build Logs

1. Go to your Render dashboard
2. Click your service name: `livecode`
3. Click **"Logs"** tab
4. See deployment details

### Common Successful Output

```
Starting build...
Running: npm install
npm notice
npm WARN
...
$ npm install
added 85 packages
Build succeeded!
Starting service...
🚀 LiveCode Server Running
Port: 3000
```

### Restart Service (if needed)

1. Go to service page
2. Click **"Manual Deploy"** → **"Re-deploy latest commit"**

---

## **STEP 1️⃣2️⃣ - Custom Domain (Optional)**

Add your own domain instead of `onrender.com`.

### 12.1 Get Domain

Buy domain from:
- GoDaddy
- Namecheap
- Google Domains

Example: `livecode.com`

### 12.2 Connect to Render

1. Go to your Render service page
2. Click **"Settings"**
3. Scroll to **"Custom Domain"**
4. Enter your domain: `livecode.com`
5. Follow DNS setup instructions

---

## **STEP 1️⃣3️⃣ - Troubleshooting**

### Problem: App Won't Deploy

**Check:**
1. Does `Procfile` exist? (Should NOT exist for Render!)
2. Is `package.json` valid?
3. Check logs for errors

**Fix:**
```bash
# Remove Procfile if it exists
del Procfile

# Or for Mac/Linux
rm Procfile

# Commit and push
git add .
git commit -m "Remove Procfile"
git push origin main
```

### Problem: WebSocket Not Connecting

**Check:** Visit your health endpoint
```
https://livecode-abc123.onrender.com/health
```

Should return:
```json
{"status": "online", "timestamp": "..."}
```

### Problem: Port Error

**Render sets PORT automatically.** Already handled in `server.js`! ✅

### Problem: Slow First Load (Free Tier)

**Why:** Free tier spins down after 15 min of inactivity.

**Solution (optional, $7/month):**
1. Go to service settings
2. Click **"Upgrade Plan"**
3. Select paid tier

---

## 📋 Complete Checklist

Print this and check off each step:

- [ ] GitHub account created
- [ ] GitHub repository created (`livecode`)
- [ ] Code pushed to GitHub (`git push origin main`)
- [ ] Render account created
- [ ] Web Service created on Render
- [ ] Build Command: `npm install`
- [ ] Start Command: `node server.js`
- [ ] Plan: Free tier selected
- [ ] Service deployed (green "Live" status)
- [ ] Tested live URL in browser
- [ ] Created room successfully
- [ ] Tested real-time sync with 2 tabs
- [ ] Tested chat messaging
- [ ] Tested cursor tracking
- [ ] Auto-deploy enabled
- [ ] Shared URL with teammates
- [ ] Teammates can join and collaborate ✅

✅ **ALL DONE!**

---

## 🎯 Your Live App

```
🌐 https://livecode-abc123.onrender.com
```

**Share this URL with your team!**

They can start collaborating immediately.

---

## 📊 What You Have

✅ **Code on GitHub**
- Backed up in cloud
- Version controlled
- Easy to share

✅ **Running on Render**
- Live 24/7 (free tier, with spin-down)
- WebSocket works perfectly
- HTTPS/SSL automatic
- Auto-deploys on every push

✅ **Free Forever**
- GitHub: Free
- Render: Free tier (forever)
- No credit card needed
- No auto-charges

---

## 🔄 Typical Workflow

```bash
# 1. Edit your code
# (Make changes to server.js, style.css, etc.)

# 2. Test locally
npm start
# http://localhost:3000

# 3. Commit changes
git add .
git commit -m "Added feature X"

# 4. Push to GitHub
git push origin main

# 5. Render auto-deploys
# Watch dashboard for "Deploying..." → "Live"

# 6. Your live app is updated!
# https://livecode-abc123.onrender.com
```

---

## 📚 Useful Commands

```bash
# Check git status
git status

# View commits
git log

# See remote URLs
git remote -v

# Make changes and deploy
git add .
git commit -m "message"
git push origin main
```

---

## 💡 Pro Tips

✅ **Descriptive commit messages** help you track changes:
```bash
git commit -m "Fixed cursor tracking bug"
git commit -m "Added new chat feature"
git commit -m "Updated styling"
```

✅ **Refresh browser** after deployment if changes don't show:
```
Ctrl + F5 (refresh cache)
```

✅ **Check Render logs** if something breaks:
```
Dashboard → Your service → Logs
```

✅ **Upgrade to paid** if you need:
- Always-on (no spin-down)
- More performance
- Better uptime SLA

---

## ✨ Success!

Your LiveCode pair programming platform is now:

✅ **On GitHub** - Code backed up and versioned
✅ **On Render** - Running live on the internet
✅ **Auto-deploying** - Updates instantly when you push
✅ **Free** - Zero cost with free tier
✅ **Real-time** - Collaboration works perfectly
✅ **Shareable** - Give URL to teammates to join

**Congratulations!** 🎉

---

## 🆘 Need Help?

1. **Check Render logs** for deployment errors
2. **Verify `package.json`** has correct scripts
3. **Ensure no `Procfile`** (Render doesn't use it)
4. **Test locally first** (`npm start` locally works?)
5. **Check GitHub** - code actually pushed?

---

**Made with ❤️ for developers**

Happy coding together! 🚀
