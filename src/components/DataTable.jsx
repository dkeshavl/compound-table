import { createContext, useContext, useMemo, useState } from "react";

const DataTableContext = createContext();

const useDataTable = () => {
  const table = useContext(DataTableContext);

  if (!table) {
    throw new Error("DataTable components must be used inside DataTable");
  }

  return table;
};

function DataTable({ users, children }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const visibleUsers = useMemo(() => {
    const value = query.trim().toLowerCase();

    return users.filter((user) => {
      const nameMatches =
        !value || user.name.toLowerCase().includes(value);

      const statusMatches =
        status === "all" || user.status === status;

      return nameMatches && statusMatches;
    });
  }, [users, query, status]);

  const table = {
    query,
    setQuery,
    status,
    setStatus,
    visibleUsers,
  };

  return (
    <DataTableContext.Provider value={table}>
      <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-950">
        {children}
      </div>
    </DataTableContext.Provider>
  );
}

function DataTableSearch() {
  const { query, setQuery } = useDataTable();

  return (
    <input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Search by name"
      className="w-64 rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-white outline-none placeholder:text-neutral-500 focus:border-neutral-500"
    />
  );
}

function DataTableFilter() {
  const { status, setStatus } = useDataTable();

  return (
    <select
      value={status}
      onChange={(event) => setStatus(event.target.value)}
      className="rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-white outline-none"
    >
      <option value="all">All</option>
      <option value="active">Active</option>
      <option value="inactive">Inactive</option>
    </select>
  );
}

function DataTableToolbar() {
  return (
    <div className="flex items-center gap-2 border-b border-neutral-800 p-4">
      <DataTableSearch />
      <DataTableFilter />
    </div>
  );
}

function DataTableBody() {
  const { visibleUsers } = useDataTable();

  if (!visibleUsers.length) {
    return (
      <div className="px-6 py-10 text-center text-sm text-neutral-500">
        No users found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto scrollbar-hide">
     <table className="w-full min-w-[600px] text-left text-sm">
      <thead className="border-b border-neutral-800 bg-neutral-900 text-xs uppercase text-neutral-500">
        <tr>
          <th className="px-6 py-3 font-medium">Name</th>
          <th className="px-6 py-3 font-medium">Email</th>
          <th className="px-6 py-3 font-medium">Status</th>
        </tr>
      </thead>

      <tbody className="divide-y divide-neutral-800">
        {visibleUsers.map((user) => (
          <tr
            key={user.id}
            className="transition-colors hover:bg-neutral-900"
          >
            <td className="px-6 py-4 font-medium text-white">
              {user.name}
            </td>

            <td className="px-6 py-4 text-neutral-400">
              {user.email}
            </td>

            <td className="px-6 py-4">
              <StatusBadge status={user.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}

function StatusBadge({ status }) {
  const isActive = status === "active";

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
        isActive
          ? "bg-emerald-500/10 text-emerald-400"
          : "bg-red-500/10 text-red-400"
      }`}
    >
      {status}
    </span>
  );
}

DataTable.Toolbar = DataTableToolbar;
DataTable.Search = DataTableSearch;
DataTable.Filter = DataTableFilter;
DataTable.Body = DataTableBody;

export default DataTable;