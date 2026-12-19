# CineVerse — Setup Guide

A futuristic discovery site (movies, anime, cartoons, donghua, K-dramas, series) with accounts, watchlist,
a members/admin page and a built-in video player. Plain HTML/CSS/JS — no build step, free hosting.

Time needed: about 30 minutes. All steps work from a phone or tablet.

## What you need (all free)
- A GitHub account (hosting, via GitHub Pages)
- A Supabase account (database and logins) — https://supabase.com
- Optional: a TMDB account for posters — https://www.themoviedb.org

## Step 1 — Create the database
1. In Supabase, create a new project and wait for it to finish starting.
2. Open **SQL Editor > New query**. Paste and **Run** these files, ONE AT A TIME, in this order:
   1. `supabase-setup.sql`
   2. `admin-setup.sql` (leave step 3 for later, see Step 4)
   3. `admin-tools.sql`
   4. `video-setup.sql`
3. Each should say "Success". They are safe to run again.

## Step 2 — Connect the site
1. In Supabase open **Project Settings > API**.
2. Copy the **Project URL** and the **anon public** key.
3. Open `config.js` and replace the two PASTE values. Never use the `service_role` key.
4. In Supabase **Authentication > URL Configuration**, set **Site URL** to your final website address.

## Step 3 — Put it online
1. Create a GitHub repository and upload ALL files in this folder (the folder is flat on purpose).
2. Repository **Settings > Pages**: deploy from the `main` branch, root folder.
3. After a minute your site is live at `https://YOUR-NAME.github.io/REPO-NAME/`.
4. Optional: in every `.html` file, replace `https://YOUR-SITE-URL/og-cover.png` with your real address
   (use find-and-replace in any code editor). This only controls the preview image shown when your link is shared.

## Step 4 — Make yourself admin
1. Open your site, go to Register and create your account.
2. In `admin-setup.sql`, change `YOUR_EMAIL_HERE` to your email and run ONLY that last `update` statement.
3. Sign in. An **Admin** link appears in the menu. Only admin accounts can open it, and this is enforced by the database.

## Step 5 — Add titles
Admin page > Titles tab, then add a title. Upload a poster or paste an image link, and add a video link per movie or episode.
Delete the three sample titles in `catalogue.js` once you have real ones.

## Posters from TMDB (optional)
Use your OWN TMDB API key (never share it). TMDB's commercial terms apply if you run ads or charge for Premium,
and you must keep the TMDB attribution line the site shows. Do not copy TMDB's data into products you sell.

## Premium members
Until you add payments, upgrade someone from **Admin > Members** (switch plan to Premium).
Premium members see no ads. Ads are shown by your own ad network code inside the `data-ad-slot` boxes.

## Your content, your responsibility
You are responsible for every video you add. Only add content you own or have a licence to show.
The video player embeds links; it does not host or license anything.

## Make it yours
- Prices: the Premium plan shows "Price TBD" in `subscription.html`. Replace it with your own prices.
- Name and logo: `logo.svg`, `logo-icon.svg`, `favicon.svg`, and the page text in the `.html` files.
- Colours and look: the variables at the top of `style.css`.
- Background images: the `background-*.jpg` files.
