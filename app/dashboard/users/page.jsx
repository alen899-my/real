import UsersTable from "../../components//users/users-table";

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-100">Users</h2>
      <UsersTable />
    </div>
  );
}
