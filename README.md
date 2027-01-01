# Frontend Mentor - Results summary component solution

This is my solution to the [Results summary component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/results-summary-component-CE_K6s0maV).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

The goal of this project was to build a responsive results summary component based on the provided design.

The component includes:

- A responsive layout for mobile and desktop screens.
- Dynamically rendered summary categories using local JSON data.
- Category-specific text and background colors.
- Error handling when loading summary data fails.
- Semantic HTML and accessibility improvements.

### Screenshots

**Desktop version**

![Desktop screenshot](./screenshots/desktop.png)

**Mobile version**

![Mobile screenshot](./screenshots/mobile.png)

### Links

- Solution URL: [Frontend Mentor solution](YOUR_SOLUTION_URL)
- Live Site URL: [Live website](YOUR_LIVE_SITE_URL)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- CSS Flexbox
- CSS Media Queries
- Mobile-first workflow
- JavaScript (ES6+)
- React
- React Hooks (`useState` and `useEffect`)
- Babel
- Fetch API
- JSON

### What I learned

#### Responsive layouts with Flexbox

I learned how to switch between vertical and horizontal layouts using Flexbox and media queries.

One particular challenge was making both sections have the same height in the desktop layout. I solved this using `align-items: stretch` instead of assigning a percentage-based height to the individual sections.

#### Creating circular elements with CSS

I learned that `border-radius: 50%` alone does not guarantee a perfect circle. The element must also have equal width and height.

Using `aspect-ratio: 1 / 1` allowed me to create a circular score container without explicitly defining its height.

#### Dynamic rendering with React

Instead of manually creating a component for each summary category, I used the JavaScript `map()` method to generate reusable React components from a local JSON file.

This makes the application easier to maintain and extend.

#### Dynamic CSS classes

I learned how to combine React props, JavaScript template literals, and the `toLowerCase()` method to dynamically assign category-specific CSS classes.

This allowed me to reuse a single component for all four summary categories without additional conditional statements.

#### Fetch API and error handling

I used the Fetch API to load local JSON data and React Hooks to manage the application state.

During the code review, I learned that `fetch()` does not automatically reject HTTP error responses. I improved the implementation by checking `response.ok` and displaying a user-friendly error message when loading fails.

#### Accessibility and semantic HTML

The code review helped me understand the difference between visual presentation and semantic HTML.

I improved accessibility by:

- Correcting the heading hierarchy.
- Replacing headings used only for visual styling with appropriate paragraph elements.
- Adding empty `alt` attributes to decorative icons.
- Replacing unnecessary `section` elements with `div` elements.
- Providing a visible error message when summary data cannot be loaded.

### Continued development

In future projects, I would like to focus on:

- Improving my understanding of React Hooks and component architecture.
- Writing more accessible and semantic HTML.
- Improving error handling and loading states.
- Creating reusable and maintainable CSS.
- Developing responsive layouts for different screen sizes.
- Exploring modern React development tools such as Vite.

### Useful resources

- [MDN Web Docs](https://developer.mozilla.org/) - CSS, JavaScript, and HTML documentation.
- [React Documentation](https://react.dev/) - React components, props, state, and Hooks.
- [Frontend Mentor](https://www.frontendmentor.io/) - Practical frontend development challenges.

### AI collaboration

I used ChatGPT as a learning and debugging assistant throughout this project.

It helped me with:

- Understanding CSS Flexbox behavior.
- Creating responsive layouts.
- Loading and rendering JSON data in React.
- Generating dynamic CSS classes.
- Understanding and implementing code review feedback.
- Improving accessibility and semantic HTML.
- Writing descriptive Git commit messages.

Rather than simply copying solutions, I used AI-generated explanations to understand why certain implementations worked and how they could be improved.

## Author

- GitHub - [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- Frontend Mentor - [@YOUR_USERNAME](https://www.frontendmentor.io/profile/YOUR_USERNAME)