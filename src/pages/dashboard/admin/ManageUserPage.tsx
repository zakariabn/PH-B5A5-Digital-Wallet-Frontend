import UsersListTable from "@/components/modules/dashboard/admin/UsersListTable";

export default function ManageUserPage() {
  return (
    <div className='px-4 pt-7'>
      <h2 className='text-center text-3xl font-bold'>Manage Users</h2>

      <UsersListTable />
    </div>
  );
}
