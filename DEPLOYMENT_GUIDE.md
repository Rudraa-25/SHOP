# How to Deploy Easy Reach Shop to Vercel

This application is built with Vite and React. It is optimized for deployment on Vercel.

## Prerequisites

1.  **Vercel Account**: Sign up at [vercel.com](https://vercel.com/).
2.  **GitHub Account**: Required for the easiest deployment flow.
3.  **Git Installed**: You need git installed locally to push your code.

## Step 1: Push Code to GitHub

If you haven't already, turn this folder into a git repository and push it to GitHub.

1.  Open your terminal in the project folder.
2.  Initialize git (if not already done):
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
3.  Create a new repository on GitHub (keep it empty).
4.  Link your local repo to GitHub:
    ```bash
    git remote add origin https://github.com/Rudraa-25/SHOP.git
    git branch -M main
    git push -u origin main
    ```
    *Note: I have already configured the remote and branch for you. You just need to run `git push -u origin main` and sign in when prompted!*

## Step 2: Import into Vercel

1.  Go to your [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **"Add New..."** -> **"Project"**.
3.  Click **"Continue with GitHub"** and select the repository you just created (`easy-reach-shop`).
4.  **Configure Project**:
    *   **Framework Preset**: Vercel should automatically detect **Vite**. If not, select "Vite" from the dropdown.
    *   **Root Directory**: Leave as `./` (default).
    *   **Build Command**: `npm run build` (default).
    *   **Output Directory**: `dist` (default).
    *   **Environment Variables**: None required for the base app.
5.  Click **"Deploy"**.

## Step 3: Verify Deployment

1.  Wait for the build to complete (usually < 1 minute).
2.  Once finished, you will get a live URL (e.g., `https://easy-reach-shop.vercel.app`).
3.  Click the screenshot to visit your live store!

## Troubleshooting

*   **Routing Issues (404 on refresh)**: Try adding a `vercel.json` file to the root with rewrite rules (I have already created this file for you!).
*   **Build Errors**: Check the build logs in Vercel. Common errors are due to TypeScript strict mode. Fix any errors locally and push to GitHub to re-deploy.
