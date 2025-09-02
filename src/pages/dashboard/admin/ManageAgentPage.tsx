import LoadingSpinner from "@/components/Loading";
import ManageAgentUserTable from "@/components/modules/dashboard/admin/ManageAgentUserTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useGetAgentUsersQuery } from "@/redux/features/user/admin.api";
import type { IUserAgent } from "@/types/user.types";
import { Check, UserCheck, X } from "lucide-react";

export default function ManageAgentPage() {
  const { data, isLoading, error, refetch } = useGetAgentUsersQuery({
    view: "agent",
  });

  if (isLoading) {
    return (
      <Card className='max-w-7xl mx-auto'>
        <CardContent className='flex items-center justify-center py-12'>
          <LoadingSpinner />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className='max-w-7xl mx-auto'>
        <CardContent className='flex flex-col items-center justify-center py-12 space-y-4'>
          <div className='text-destructive text-lg font-medium'>
            Error loading agent data
          </div>
          <Button onClick={() => refetch()} variant='outline'>
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className='text-center px-6 pt-7'>
      {/* short info */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-10 mb-5 max-w-7xl mx-auto'>
        <Card>
          <CardContent className='flex items-center justify-between'>
            <div>
              <p className='text-sm font-medium text-muted-foreground'>
                Total Agents
              </p>
              <p className='text-2xl font-bold'>{data.length}</p>
            </div>
            <UserCheck className='h-8 w-8 text-muted-foreground' />
          </CardContent>
        </Card>

        <Card>
          <CardContent className='flex items-center justify-between'>
            <div>
              <p className='text-sm font-medium text-muted-foreground'>
                Approved
              </p>
              <p className='text-2xl font-bold text-green-600'>
                {data.filter((agent: IUserAgent) => agent.isApproved).length}
              </p>
            </div>
            <Check className='h-8 w-8 text-green-600' />
          </CardContent>
        </Card>

        <Card>
          <CardContent className='flex items-center justify-between'>
            <div>
              <p className='text-sm font-medium text-muted-foreground'>
                Pending
              </p>
              <p className='text-2xl font-bold text-orange-600'>
                {data.filter((agent: IUserAgent) => !agent.isApproved).length}
              </p>
            </div>
            <X className='h-8 w-8 text-orange-600' />
          </CardContent>
        </Card>
      </div>

      <ManageAgentUserTable data={data} />
    </div>
  );
}
