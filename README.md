# Antor Biswas - Portfolio v3 (Kali boot + Browser home + Dock + Terminal + Admin Panel)

Ekta page e shob kichu: Kali style desktop, window gulo drag/minimize/maximize/close kora jay.
- Biography, Certificates, Projects, Accounts, Skills, Experience -> **Text editor** window
- Images -> **Image viewer**, Videos -> **Video player**
- Terminal e `exit` likhle (ba lal ✕ button) terminal bondho hoy, left icon theke abar kholo
- Terminal e `sudo su` -> password dile **root** hobe, tokhon Admin Panel khule jay. Shob content edit kora jay.

## 1. Media rakho
Purono project theke `public/image` ar `public/video` folder ei project er `public/` e copy koro.
(Notun image/video admin panel theke URL diye ba upload kore add korte parbe.)

## 2. Local e chalao
```bash
npm install
npm run dev
```
Firebase chara admin try korte `.env.local` file banao (`.env.example` dekho) ar likho:
`VITE_LOCAL_ADMIN_PASSWORD=kichu_ekta_password` -> tarpor `sudo su` e oi password dao.
Ei mode e edit shudhu tomar browser e save hoy (localStorage), keu dekhbe na.

## 3. Asol admin setup (Firebase) - sobar jonno live edit
Password code e rakha hoyni (code e rakhle browser DevTools e jekeu dekhe nite parto).
Password thake Firebase Authentication e.

1. console.firebase.google.com -> project (notun ba age er ta) -> **Add app -> Web** -> config copy koro
2. **Authentication -> Sign-in method -> Email/Password -> Enable**
3. **Authentication -> Users -> Add user**: email `root@portfolio.dev`, password = tomar root password (shokto ekta dao)
4. **Firestore Database -> Create database** (production mode)
5. Firestore -> **Rules** tab e `firestore.rules` file er content paste kore **Publish** koro (ei step MISS korle jekeu write korte parbe!)
6. `.env.example` copy kore `.env.local` banao, Firebase config boshao
7. Vercel -> Project -> Settings -> Environment Variables e same `VITE_FIREBASE_*` + `VITE_ADMIN_EMAIL` dao, tarpor Redeploy

Email `root@portfolio.dev` bodlate chaile `.env`, Firebase user, ar `firestore.rules` tinta jaygay same email dao.

## 4. Cloudinary (optional, upload er jonno)
Cloudinary account -> Settings -> Upload -> **Add upload preset** -> Signing mode: **Unsigned**.
`VITE_CLOUDINARY_CLOUD` (cloud name) ar `VITE_CLOUDINARY_PRESET` set koro. Setup na korle admin e URL paste kore image/video add kora jay (YouTube link-o cholbe).

## Admin panel kivabe use korbo
1. Terminal: `sudo su` -> password dao
2. Left e tab select koro, edit koro (changes shathe shathe window e dekha jay)
3. **Publish** chap dao -> shobar jonno live
4. Shesh e `exit` (ba Logout root). Publish na korle edit gulo discard hoye jabe.

## Code kothay
- `src/data/content.js` default content (Firebase e kichu na thakle eta dekhay)
- `src/terminal/commands.js` terminal commands
- `src/apps/` TextEditor, ImageViewer, VideoPlayer, Admin
- `src/components/Desktop.jsx` window manager + desktop icons

## v3.1 changes
- Site khulle prothome Kali boot screen, tarpor desktop: left dock (Browser, Terminal, Projects, Certificates, Images, Videos + GitHub/LinkedIn/Facebook) ar majhe Browser window (tomar chobi, cards, tools icon, account icon).
- Tomar chobi: `public/image/profile.jpg` (ba Admin Panel -> Profile -> photo te Cloudinary URL).
- Icon gulo `src/lib/svgIcons.jsx` e SVG hishebe ache (kono extra package lage na). Map: `src/lib/icons.jsx`.
- Cloudinary: Admin -> Images/Videos tab e upload ba URL paste. Image URL hole auto thumbnail/optimize hoy.

## v3.7 changes
- **Mobile portfolio:** phone theke khulle `src/mobile/MobileApp.jsx` dekhay (alada design). Test korte URL e `?mobile=1` dao. Desktop view e jete page er niche "Switch to desktop view". Desktop e start menu -> "Mobile view".
- **CV:** desktop e right side e `CV` folder -> PDF website er vitore khole. Default file: `public/cv/Antor_Biswas_CV.pdf` (replace korle notun CV). Admin Panel -> CV tab theke upload ba link bodlano jay. Terminal e `open cv`.
