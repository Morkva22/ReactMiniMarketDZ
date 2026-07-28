# React Mini Market

A front-end e-commerce single-page application built with React. The project demonstrates dynamic catalog rendering and global state management for a computer electronics store using React Context API.

---

## Tech Stack & Tools

* **Framework:** React.js
* **State Management:** React Context API
* **Styling:** CSS
* **Build Tooling:** Create React App

---

## Project Structure

src/components: Reusable UI components including product cards, catalog lists, and shopping cart elements.
src/context: Global application state management for cart operations (adding/removing items, total calculation).
src/index.js: Application entry point.

---

## Key Features

Product Catalog
Renders dynamic product cards featuring electronics and accessories (laptops, peripherals, displays) with responsive grid architecture.

Cart State Management
Utilizes custom React Context (`CartContext`) to handle adding items to the cart and updating cart status globally without prop drilling.

---

## Installation & Setup

1. Clone the repository:
git clone https://github.com/maychenko/react-mini-market.git

2. Navigate to project directory:
cd react-mini-market

3. Install dependencies:
npm install

4. Run the development server:
npm start
