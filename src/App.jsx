import DataTable from "./components/DataTable";
import CursorGlow from "./components/CursorGlow";
import { users } from "./data/users";

function App() {
  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-10 text-neutral-300">
      <CursorGlow />
      <section className="mx-auto max-w-5xl">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-white">
            Users
          </h1>

          <p className="mt-1 text-sm text-neutral-500">
            Manage and browse registered users.
          </p>
        </div>

        <DataTable users={users}>
          <DataTable.Toolbar>
            <DataTable.Search />
            <DataTable.Filter />
          </DataTable.Toolbar>

          <DataTable.Body />
        </DataTable>
      </section>
    </main>
  );
}

export default App;