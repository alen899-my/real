import UsersTable from "../../components//users/users-table";
import AddNewUser from "../../components/users/AddNewUser";
export default function UsersPage() {
  return (
    <div className="space-y-6">
      <AddNewUser/>
      <UsersTable />
    </div>
  );
}
