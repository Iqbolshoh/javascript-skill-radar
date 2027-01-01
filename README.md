# 🧑‍💻 JavaScript Skill Radar

A one-page **developer skills dashboard**: a Chart.js radar chart next to animated, gradient progress bars, wrapped in a dark glassmorphism card. 🎯 Drop it into a portfolio to show what you work with at a glance.

Plain **HTML, CSS and JavaScript** plus **Chart.js** from a CDN. No build step, no framework. ⚡

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Chart.js-FF6384.svg?style=for-the-badge&logo=chartdotjs&logoColor=white" alt="Chart.js">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🚀 Getting Started](#-getting-started)
- [🎨 Customizing the Skills](#-customizing-the-skills)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🎯 **Radar chart** (Chart.js) of six skills: React, Node.js, PHP, Laravel, MySQL and UI/UX, on a 0–100 scale.
- 📊 **Animated progress bars**, each with its own gradient, that grow to the skill level on load.
- 📈 **Counting percentages** that tick up from 0% next to every bar.
- 💎 **Glassmorphism card** with blurred glow blobs and a soft neon shadow on a dark navy background.
- 🧭 **Floating glass header** with the logo, navigation and a gradient "Hire Me" button.
- 📇 **Footer** with navigation, contact details, social links and three stat tiles.
- 📱 **Responsive layout:** the chart and the bars stack into one column below 900 px.

## 📸 Screenshots

### 🖥 Desktop

| First view (1440 px) | While the bars animate |
| :---: | :---: |
| ![Desktop first view](./screenshots/desktop.webp) | ![Bars and counters animating](./screenshots/desktop-loading.webp) |

| Full page | Laptop (1280 px) |
| :---: | :---: |
| ![Full desktop page](./screenshots/desktop-full.webp) | ![Laptop view](./screenshots/laptop.webp) |

### 📱 Tablet and mobile

| Tablet (768 px) | Mobile (390 px) | Mobile, full page |
| :---: | :---: | :---: |
| ![Tablet full page](./screenshots/tablet-full.webp) | ![Mobile first view](./screenshots/mobile.webp) | ![Mobile full page](./screenshots/mobile-full.webp) |

## 🚀 Getting Started

```bash
git clone https://github.com/Iqbolshoh/javascript-skill-radar.git
cd javascript-skill-radar
```

Open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

🌐 An internet connection is needed the first time: Chart.js and the Poppins font load from CDNs.

## 🎨 Customizing the Skills

Each skill level currently lives in three places, so keep them in sync when you change one:

1. 🧾 `index.html` — the label and the `data-target` of the counter (`<span class="counter" data-target="95">`).
2. 🎨 `style.css` — the bar width in the matching `@keyframes` (`@keyframes react{to{width:95%;}}`) and the bar gradient.
3. 📈 `script.js` — the radar `labels` and `data` arrays.

## 🗂 Structure

```text
javascript-skill-radar/
├── index.html      # header, skills card (canvas + bars), footer
├── style.css       # layout, glass card, bar gradients and animations
├── script.js       # Chart.js radar + percentage counters
├── screenshots/    # README images (WebP)
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

- 🧱 **HTML5** for the page structure
- 🎨 **CSS3**: grid, `backdrop-filter`, gradients and `@keyframes`
- ⚙️ **Vanilla JavaScript**: `requestAnimationFrame` counters
- 📊 **[Chart.js](https://www.chartjs.org/)** for the radar chart
- 🔤 **[Poppins](https://fonts.google.com/specimen/Poppins)** from Google Fonts

## 🤝 Contributing

Contributions are welcome! 💡 A few ideas:

- 🌗 a light theme toggle;
- 🗃 loading the skills from a JSON file;
- 🐙 pulling language stats from the GitHub API.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Commit, push and open a pull request.

## 📄 License

[MIT](LICENSE) © 2026 Iqbolshoh Ilhomjonov.

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
