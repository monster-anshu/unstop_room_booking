# 🏨 Hotel Room Reservation System

A smart hotel room booking system built with **Next.js** that optimizes room assignments by minimizing guest travel time between rooms. The system intelligently prioritizes same-floor bookings and efficiently handles cross-floor scenarios when necessary.

🔗 **Live Demo**: [https://unstop-room-booking.vercel.app/](https://unstop-room-booking.vercel.app/)

---

## 📋 Overview

This application manages **97 hotel rooms** distributed across **10 floors**:

- **Floors 1-9**: 10 rooms each (101-110, 201-210, ..., 901-910)
- **Floor 10**: 7 rooms (1001-1007)

The system employs a sophisticated optimization algorithm to find the best room combinations that minimize travel time for guests, making it ideal for group bookings or events.

---

## ✨ Features

### 🎯 Smart Room Allocation

- **Optimal Room Finding**: Automatically finds the best room combinations based on proximity
- **Same-Floor Priority**: Prioritizes booking rooms on the same floor (zero vertical travel time)
- **Cross-Floor Optimization**: When single-floor booking isn't possible, minimizes total travel distance
- **Batch Booking**: Book up to 5 rooms in a single request

### 🧮 Travel Time Calculation

The system calculates travel time using a realistic model:

- **Vertical Travel**: 2 minutes per floor
- **Horizontal Travel**: 1 minute per room distance

Total travel time is computed from the first room to the last room in the booking, providing transparency on guest convenience.

### 🎛️ Interactive Controls

- **Room Quantity Selector**: Specify 1-5 rooms to book
- **Find Optimal Rooms**: Preview the best available room combination
- **Confirm Booking**: Finalize the reservation after review
- **Random Book**: Utility feature for testing - randomly books 1-5 rooms
- **Reset All**: Clear all bookings and reset to initial state

### 📊 Visual Interface

- **Color-Coded Rooms**:
  - 🟢 **Green**: Available rooms
  - 🔴 **Red**: Booked rooms
- **Floor-by-Floor Layout**: Easy visualization of all 10 floors
- **Booking Result Display**: Detailed breakdown of selected rooms and travel time metrics

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or pnpm/yarn/bun
- Package manager: npm, pnpm, yarn, or bun

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/monster-anshu/unstop_room_booking.git
   cd unstop_room_booking
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

3. **Run the development server**

   ```bash
   pnpm dev
   # or
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🏗️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main application page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Controller.tsx        # Booking controls UI
│   ├── Floor.tsx            # Floor layout component
│   ├── Room.tsx             # Individual room component
│   └── Lift.tsx             # Floor indicator
├── lib/
│   └── roomManager.ts       # Core booking logic & algorithms
└── types/
    └── room.ts              # TypeScript type definitions
```

---

## 🧠 Algorithm

### Optimization Strategy

The room allocation algorithm follows a two-tier approach:

1. **Same-Floor Priority**
   - Checks if any single floor has enough available rooms
   - Generates all room combinations on that floor
   - Selects the combination with minimum horizontal travel time
   - Returns immediately if found (optimal case: 0 vertical travel)

2. **Cross-Floor Fallback**
   - If no single floor can accommodate the request
   - Generates all possible combinations across all available rooms
   - Calculates total travel time for each combination (vertical + horizontal)
   - Returns the combination with the absolute minimum travel time

### Time Complexity

- **Best Case**: O(n) - when sufficient rooms exist on the first floor checked
- **Worst Case**: O(C(n,k)) where n = available rooms, k = rooms requested
  - For practical constraints (max 5 rooms), this remains performant

---

## 🎮 Usage Example

### Scenario 1: Same-Floor Booking

1. Enter **3** in the room quantity field
2. Click **"Find Optimal Rooms"**
3. System finds 3 adjacent rooms on Floor 1 (e.g., 101, 102, 103)
4. Travel time: **2 minutes** (2 horizontal, 0 vertical)
5. Click **"Confirm Booking"** to finalize

### Scenario 2: Cross-Floor Booking

1. Book most rooms on a floor using Random Book
2. Enter **4** in the room quantity field
3. Click **"Find Optimal Rooms"**
4. System finds rooms across 2-3 floors with minimum total travel time
5. Review the breakdown (e.g., 4 vertical minutes, 3 horizontal minutes)
6. Click **"Confirm Booking"**

---

## 🧪 Testing Features

- **Random Book**: Simulate partial hotel occupancy for testing edge cases
- **Manual Toggle**: Click individual rooms to manually mark them as booked/available
- **Reset All**: Quickly return to initial state for new test scenarios

---

## 📦 Available Scripts

```bash
# Development
pnpm dev          # Start dev server at localhost:3000

# Production
pnpm build        # Build for production
pnpm start        # Start production server

# Code Quality
pnpm lint         # Run ESLint
pnpm format       # Format code with Prettier
```

---

## 🚢 Deployment

The application is deployed on **Vercel** for optimal Next.js performance.

### Deploy Your Own

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/unstop_room_booking)

Or manually:

```bash
pnpm build
# Deploy the .next folder to your hosting provider
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Himanshu Gunwant**

- GitHub: [@monster-anshu](https://github.com/monster-anshu)
- Project Link: [https://github.com/monster-anshu/unstop_room_booking](https://github.com/monster-anshu/unstop_room_booking)

---

## 🙏 Acknowledgments

- Built as a solution for the Unstop coding challenge
- Inspired by real-world hotel management systems
- UI/UX design principles from modern web applications

---

**Made with ❤️ using Next.js and TypeScript**
