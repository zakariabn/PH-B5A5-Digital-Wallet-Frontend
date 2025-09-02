import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useManageAgentMutation } from "@/redux/features/user/admin.api";
import type { IErrorResponse } from "@/types";
import type { IUserAgent, IUserBase } from "@/types/user.types";
import {
  Calendar,
  Check,
  Mail,
  Phone,
  UserCheck,
  UserX,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface IProps {
  data: (IUserBase & IUserAgent & { _id: string })[];
}

export default function ManageAgentUserTable({ data }: IProps) {
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>(
    {}
  );
  const [manageAgent] = useManageAgentMutation();

  const handleAgentApproval = async (id: string, isApproved: boolean) => {
    const payload = {
      agentId: id,
      isApproved,
    };

    // Set loading state for this specific user
    setLoadingStates((prev) => ({ ...prev, [id]: true }));

    try {
      const result = await manageAgent(payload).unwrap();

      if (result.statusCode === 200 || result.statusCode === 201) {
        toast.success(
          isApproved
            ? "Agent approved successfully"
            : "Agent approval revoked successfully"
        );
      }
    } catch (error) {
      const err = error as IErrorResponse;
      toast.error(
        err.data?.message ||
          `Something went wrong. Agent ${
            isApproved ? "approval" : "revocation"
          } operation failed.`
      );
      console.error("Error managing agent:", error);
    } finally {
      // Clear loading state
      setLoadingStates((prev) => {
        const newState = { ...prev };
        delete newState[id];
        return newState;
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: {
        variant: "default" as const,
        className: "bg-green-100 text-green-800 hover:bg-green-100",
      },
      inactive: {
        variant: "secondary" as const,
        className: "bg-gray-100 text-gray-800",
      },
      pending: {
        variant: "outline" as const,
        className: "bg-yellow-100 text-yellow-800 border-yellow-200",
      },
      suspended: {
        variant: "destructive" as const,
        className: "bg-red-100 text-red-800 hover:bg-red-100",
      },
    };

    const config =
      statusConfig[status?.toLowerCase() as keyof typeof statusConfig] ||
      statusConfig.inactive;

    return (
      <Badge variant={config.variant} className={config.className}>
        {status || "Unknown"}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (!data || data.length === 0) {
    return (
      <Card className='max-w-7xl mx-auto'>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <UserCheck className='h-5 w-5' />
            Manage Agent Users
          </CardTitle>
          <CardDescription>
            Review and manage agent approval status
          </CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col items-center justify-center py-12 space-y-4'>
          <UserX className='h-12 w-12 text-muted-foreground' />
          <div className='text-lg font-medium text-muted-foreground'>
            No agents found
          </div>
          <p className='text-sm text-muted-foreground text-center'>
            There are currently no agent users in the system.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className='max-w-7xl mx-auto space-y-6'>
      <Card>
        <CardHeader>
          <CardTitle className='flex items-center justify-center gap-2'>
            <UserCheck className='h-5 w-5' />
            Manage Agent Users
          </CardTitle>
        </CardHeader>
        <CardContent className='p-0'>
          <div className='rounded-md border-0'>
            <Table>
              <TableHeader>
                <TableRow className='hover:bg-transparent border-b bg-muted/50'>
                  <TableHead className='font-semibold text-center'>
                    Agent Details
                  </TableHead>
                  <TableHead className='font-semibold text-center'>
                    Credentials
                  </TableHead>
                  <TableHead className='font-semibold text-center'>
                    Status
                  </TableHead>
                  <TableHead className='font-semibold text-center'>
                    Approval Status
                  </TableHead>
                  <TableHead className='font-semibold text-center'>
                    Joined Date
                  </TableHead>
                  <TableHead className='font-semibold text-center'>
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((agent) => (
                  <TableRow
                    key={agent._id}
                    className='hover:bg-muted/25 transition-colors'
                  >
                    {/* Agent Details */}
                    <TableCell className='py-4'>
                      <div className='flex flex-col space-y-1'>
                        <div className='font-medium text-sm'>
                          {agent.name || "N/A"}
                        </div>
                        <div className='text-xs text-muted-foreground'>
                          ID: {agent._id?.slice(-8) || "N/A"}
                        </div>
                      </div>
                    </TableCell>

                    {/* Contact */}
                    <TableCell className='py-4'>
                      <div className='flex flex-col space-y-2 items-center'>
                        {agent.phone && (
                          <div className='flex items-center gap-1 text-xs'>
                            <Phone className='h-3 w-3 text-muted-foreground' />
                            <span>{agent.phone}</span>
                          </div>
                        )}
                        {agent.email && (
                          <div className='flex items-center gap-1 text-xs'>
                            <Mail className='h-3 w-3 text-muted-foreground' />
                            <span className='truncate max-w-[120px]'>
                              {agent.email}
                            </span>
                          </div>
                        )}
                        {!agent.phone && !agent.email && (
                          <span className='text-xs text-muted-foreground'>
                            No credentials found
                          </span>
                        )}
                      </div>
                    </TableCell>

                    {/* Status */}
                    <TableCell className='text-center py-4'>
                      {getStatusBadge(agent.status || "unknown")}
                    </TableCell>

                    {/* Approval Status */}
                    <TableCell className='text-center py-4'>
                      <div className='flex items-center justify-center'>
                        {agent.isApproved ? (
                          <Badge className='bg-green-100 text-green-800 hover:bg-green-100'>
                            <Check className='h-3 w-3 mr-1' />
                            Approved
                          </Badge>
                        ) : (
                          <Badge
                            variant='secondary'
                            className='bg-orange-100 text-orange-800'
                          >
                            <X className='h-3 w-3 mr-1' />
                            Pending
                          </Badge>
                        )}
                      </div>
                    </TableCell>

                    {/* Joined Date */}
                    <TableCell className='text-center py-4'>
                      <div className='flex items-center justify-center gap-1 text-xs text-muted-foreground'>
                        <Calendar className='h-3 w-3' />
                        {agent?.createdAt
                          ? formatDate(agent.createdAt as unknown as string)
                          : "Not found"}
                      </div>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className='text-center py-4'>
                      <div className='flex items-center justify-center gap-2'>
                        {!agent.isApproved ? (
                          <Button
                            size='sm'
                            className='bg-green-600 hover:bg-green-700 text-white shadow-sm'
                            onClick={() => handleAgentApproval(agent._id, true)}
                            disabled={loadingStates[agent._id]}
                          >
                            {loadingStates[agent._id] ? (
                              <div className='flex items-center gap-2'>
                                <div className='h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent' />
                                <span>Approving...</span>
                              </div>
                            ) : (
                              <div className='flex items-center gap-1'>
                                <Check className='h-3 w-3' />
                                <span>Approve</span>
                              </div>
                            )}
                          </Button>
                        ) : (
                          <Button
                            size='sm'
                            variant='destructive'
                            className='shadow-sm'
                            onClick={() =>
                              handleAgentApproval(agent._id, false)
                            }
                            disabled={loadingStates[agent._id]}
                          >
                            {loadingStates[agent._id] ? (
                              <div className='flex items-center gap-2'>
                                <div className='h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent' />
                                <span>Revoking...</span>
                              </div>
                            ) : (
                              <div className='flex items-center gap-1'>
                                <X className='h-3 w-3' />
                                <span>Revoke</span>
                              </div>
                            )}
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
