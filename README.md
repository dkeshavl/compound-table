# User Directory

A small dashboard for browsing and filtering users. Dark theme, search, status filter, and a cursor glow that follows your mouse.

## Preview
![alt text](src/assets/demo.png)

## Features

- Search by name, live as you type
- Filter by status: all, active, inactive
- Colored status badges
- Empty state when nothing matches

## Tech Stack

React 18, Tailwind CSS, Vite.

## Structure

```
src/
  main.jsx
  App.jsx
  components/
    DataTable.jsx
    CursorGlow.jsx
  data/
    users.js
```

## Compound Components

`DataTable` doesn't take a pile of props. It exposes `DataTable.Toolbar`, `DataTable.Search`, `DataTable.Filter`, and `DataTable.Body`, and they all share state through one context instead of passing it around by hand. Move the pieces wherever you want in JSX — the filtering logic doesn't care.

```jsx
<DataTable users={users}>
  <DataTable.Toolbar>
    <DataTable.Search />
    <DataTable.Filter />
  </DataTable.Toolbar>
  <DataTable.Body />
</DataTable>
```

The old version had eight props (`data`, `search`, `setSearch`, `filter`, `setFilter`, `columns`, `page`, `pageSize`) and every one had to be wired by hand. Context fixed that. Won't be the right call for a component doing one simple job, but for a table with a search box, a filter, and a body that all need the same state — it's exactly what compound components are for.

## Install & Run

```
npm install
npm run dev
```

Build with `npm run build`.

## Worth Knowing

Search has no debounce — fine for five rows, add one before hooking up real data. `StatusBadge` only knows "active" and "inactive"; anything else silently renders as inactive.

## Future Improvements

Pagination, real API data, sorting, tests.

## Author

D Keshav L

## License

MIT.