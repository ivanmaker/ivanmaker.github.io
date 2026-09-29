# Isaac Vazquez III — Developer Portfolio

[View the portfolio](https://ivanmaker.github.io)

This repository contains my personal portfolio: a compact introduction to my software projects, professional initiatives, and background in technical operations. I built it as a static site so the work is easy to explore and the site is straightforward to maintain.

## What’s on the site

- **Software work:** Selected Angular, React, and Node.js projects, with links to their source repositories.
- **Winlock case study:** An expandable account of the problem, implementation, and debugging behind my full-stack bootcamp capstone. The [Winlock repository](https://github.com/ivanmaker/WinlockSPA) contains the application code.
- **Selected professional initiatives:** Expandable summaries of tools, prototypes, and operational improvements from my technical operations work. Each entry identifies its stage of completion and my role.
- **Experience and background:** The path from farming and technical team leadership to software development, including my education and current technical focus.
- **Contact:** Links to my résumé, GitHub, LinkedIn, and email.

Other featured projects include a [MEAN social application](https://github.com/ivanmaker/Social-Media-App-MEAN), a [MERN todo app](https://github.com/ivanmaker/Todo-App-MERN), [Connect Four in React and TypeScript](https://github.com/ivanmaker/Connect-Four-Game), and a [book database API](https://github.com/ivanmaker/Book-Database-Project).

## How it’s built

The portfolio uses HTML, CSS, and a small amount of JavaScript. It has no application framework, backend, or build step. CSS handles the responsive layout and visual system. Native HTML `<details>` elements provide the expandable case study and initiative descriptions; JavaScript handles the mobile menu, disclosure label, current year, and project-image fallbacks.

The design uses a forest, sage, cream, and clay palette with serif headings and sans-serif body text. Semantic sections, a skip link, visible focus styles, and reduced-motion styles are included in the source.

## Run locally

Clone the repository and serve its root directory:

```bash
git clone https://github.com/ivanmaker/ivanmaker.github.io.git
cd ivanmaker.github.io
python -m http.server 8000
```

Open `http://localhost:8000/`. There are no packages to install. The site’s HTML, stylesheet, script, and `assets/projects/` directory should stay together so screenshots, the favicon, and the résumé link resolve correctly.

## Publishing

The portfolio is published through GitHub Pages. Changes to the site files are reflected after the repository’s publishing branch updates. Project repositories linked from the portfolio are separate from this static site.

## About me

I’m a developer based in Portland, Oregon, with a B.S. in Information Technology and full-stack JavaScript training. I bring experience from technical operations, team leadership, and building tools for recurring workflow problems. My development work spans TypeScript, Angular, React, Node.js, Express, REST APIs, and MongoDB.

## Contact

- [Portfolio](https://ivanmaker.github.io)
- [GitHub](https://github.com/ivanmaker)
- [LinkedIn](https://linkedin.com/in/isaacvazqueziii)
- [Email](mailto:mrisaacvazquez@gmail.com)
