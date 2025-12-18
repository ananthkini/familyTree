# 🌳 Family Tree App (React Native)

A mobile application that allows users to create, visualize, and manage a family tree by adding people and defining relationships such as parents, children, and spouses.

Built using **React Native (Expo)** with a focus on **clean data modeling, scalability, and UX clarity**.

---

## 🚀 Features

- Add, edit, and delete people
- Define relationships:
  - Parent
  - Child
  - Spouse
- Visual family tree with auto-layout by generation
- Pan and zoom (button-based, stable)
- View person details
- Export family tree:
  - JSON (backup / portability)
  - Image (PNG share)
- Local persistence using AsyncStorage

---

## 🧠 Key Design Decisions

### Data Modeling
- Used a **normalized graph structure**
- Each person references others by ID
- Bidirectional relationship consistency ensured

### Tree Layout
- Generation-based layout:
  - Parents above children
  - Siblings aligned horizontally
- Simple and predictable rendering logic

### Stability Choices
- Avoided gesture-based zoom due to Expo + SVG stability issues
- Implemented explicit zoom controls for reliability
- Defensive rendering to handle async state updates and deletions

---

## 🧱 Tech Stack

- React Native (Expo)
- JavaScript (no TypeScript for faster iteration)
- Zustand (state management)
- react-native-svg (tree rendering)
- AsyncStorage (local persistence)
- Expo FileSystem & Sharing (export)

---

## 📦 Project Structure

src/
- ├─ components/
- ├─ screens/
- ├─ store/
- ├─ utils/


---

## ▶️ Running the App

```bash
npm install
expo start
