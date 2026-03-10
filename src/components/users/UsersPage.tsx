import UsersTable from "@/components/users/UsersTable";
import UserForm from "@/components/users/UserForm";

export default function UsersPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <UserForm />
      <UsersTable />
    </div>
  );
}