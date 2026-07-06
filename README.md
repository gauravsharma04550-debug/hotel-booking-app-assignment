# Wanderstay — Hotel Search

A React + Tailwind CSS hotel search app built on top of the
[Demo Hotels API](https://demohotelsapi.pythonanywhere.com/hotels/).

## Features

- Live search by hotel name or city
- Filter by city, sort by price or rating
- Responsive "boarding pass" styled hotel cards
- Detail modal with a scrollable photo gallery
- Loading, empty, and error states with retry

## Project structure

```
src/
├── api/hotels.js          # fetch() call to the Demo Hotels API
├── hooks/useHotels.js      # data-fetching hook (loading/error/success)
├── utils/format.js         # price + rating formatting helpers
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx             # headline + search input
│   ├── FilterBar.jsx        # city filter + sort dropdown
│   ├── HotelGrid.jsx
│   ├── HotelCard.jsx        # signature ticket-stub card
│   ├── HotelModal.jsx       # detail view with photo strip
│   ├── Loader.jsx           # skeleton loading state
│   ├── EmptyState.jsx
│   └── ErrorState.jsx
├── App.jsx                 # state: query, filters, sort, selected hotel
└── main.jsx
```

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## API

- `GET https://demohotelsapi.pythonanywhere.com/hotels/` returns all hotels
  in one response as `{ status, count, data: Hotel[] }`.
- Each hotel has: `id`, `name`, `price`, `thumbnail`, `rating`, `location`,
  `description`, `photos[]`.
