# Chartwell Partners Clone

A close copy of an executive search firm's website, with extra interactive features added.

## Overview

A clone of the Chartwell Partners website, built for PathLine Training Academy's Web Development Level 1 course. The brief asked for three changes to the original: a multi-level navigation bar, a contact form with input validation and, as a bonus, a dark mode toggle. I built those, then added a set of interactive features on top.

Everything is plain HTML, CSS and JavaScript, with Font Awesome for icons.

This is a non-commercial course exercise. It is not affiliated with or endorsed by Chartwell Partners, and the logo, team photos and company text belong to them.

## Technical deep dive

**Navigation that works at every size.** On desktop the bar has dropdown menus and a search icon that expands into a search field without covering the other items. On mobile it collapses into a hamburger button that opens an animated sidebar. The sidebar's dropdowns close each other, so only one is open at a time, and it has its own expanding search field.

**A validated contact form.** The form at the bottom of the page checks the name, email and message before it can be submitted. The "Contact us" links in the navigation bar, the sidebar and the footer all scroll to it.

**Effects that start on scroll.** Three `IntersectionObserver`s drive the page: one runs a text-scramble effect on the expertise cards the first time they appear, one starts the stat counters when they come into view, and one runs the fade and zoom reveals on each section.

**3D cards and frosted glass.** The expertise cards tilt in 3D on hover, with a frosted-glass surface and a radial glow, and the "Why companies trust us" cards tilt the same way. Team members open in frosted-glass pop-ups, so you can read a bio without leaving the page.

**Dark mode that remembers.** The toggle in the navigation bar switches the theme and saves the choice in `localStorage`, so the page opens in the same theme next time.

## Features

- Multi-level navigation with dropdowns and an expanding search field
- Mobile sidebar with its own dropdowns and search
- Validated contact form (name, email, message)
- Dark mode that remembers your choice
- 3D tilt cards with frosted glass, hover glow and text scramble
- Frosted-glass team bio pop-ups
- Counting stats, scroll animations and a back-to-top button

## Tech

HTML5 · CSS3 · JavaScript (ES6+) · Font Awesome 6

## At a glance

- 3 required features built
- 6+ extra features added

## How to run

Open `index.html` in a browser, or serve the folder with any local server.

## Repo contents

- `index.html`: the page
- `syles.css`: all styles, including dark mode
- `script.js`: navigation, form validation, dark mode, animations and pop-ups
- `imagesUsed/`: the logo and team photos

---

Part of [Zeiad Abogebba's portfolio](https://github.com/zeiadabogebba). The full write-up is on the portfolio site.
