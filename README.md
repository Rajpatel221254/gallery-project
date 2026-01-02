# 📸 React Image Gallery with Pagination (Lorem Picsum API)

A simple React-based image gallery application that fetches images from the Lorem Picsum API and displays them with pagination support. Users can navigate through different pages using Next and Previous buttons, where each page loads a new set of images.

---

## 🚀 Project Overview

This project demonstrates how to:
- Fetch paginated data from an external API
- Manage pagination using React state
- Handle loading delays gracefully
- Build a clean and minimal UI

Each page number returns a different set of images from the API.

---

## 🛠️ Tech Stack

- React
- JavaScript (ES6+)
- Lorem Picsum API
- CSS
- Fetch API / Axios

---

## 🔗 API Used

**Lorem Picsum API**
https://picsum.photos/v2/list?page={pageNumber}&limit={imageLimit}

Example:
https://picsum.photos/v2/list?page=1&limit=10

Each page returns a unique set of images.

---

## 🖼️ Features

- Image gallery flex layout
- Next and Previous pagination
- Page-based API calls
- Simple and clean UI
- Responsive layout

---

## ⏳ Image Loading Behavior

When switching between pages, images may take a few seconds to load.  
This happens because:
- A new API request is made for each page
- Images are fetched dynamically
- Network speed may vary

This is expected behavior.

---

## 📝 User Information (Bottom Section of Website)

To inform users about loading delays, the following message is shown at the bottom of the website:

> **Note:** Images may take a moment to load when switching pages. Please wait while new images are being fetched.

Optional improvements:
- Display a loading spinner
- Show "Loading images..." text
- Disable pagination buttons while loading

---

## ⚙️ Pagination Logic

- Page number is stored in React state
- Clicking **Next** increases the page number
- Clicking **Previous** decreases the page number
- API is re-called whenever the page number changes

---

## 🧪 How to Run the Project Locally

```bash
git clone https://github.com/your-username/react-picsum-gallery.git
cd react-picsum-gallery
npm install
npm start
