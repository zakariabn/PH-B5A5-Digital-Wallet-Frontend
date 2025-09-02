/* eslint-disable @typescript-eslint/no-unused-vars */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import SearchInput from "@/components/uiExternal/search-input";
import SelectOptions from "@/components/uiExternal/select-options";
import { cn } from "@/lib/utils";
import { useGetAllUsersQuery } from "@/redux/features/user/admin.api";
import type { TRole } from "@/types";
import type { Status } from "@/types/user.types";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { useState } from "react";

// Define the user type based on your data structure
type User = {
  _id: string | number;
  name: string;
  email: string;
  phone: string;
  location?: string;
  status: Status;
  balance?: number;
  image?: string;
  username?: string;
  role: TRole;
};

const statusOptions = [
  {
    label: "Active",
    value: "ACTIVE",
  },
  {
    label: "Blocked",
    value: "BLOCKED",
  },
  {
    label: "Suspended",
    value: "SUSPENDED",
  },
];
const usersTypeOptions = [
  {
    label: "All",
    value: "all",
  },
  // {
  //   label: "Admin",
  //   value: "admin",
  // },
  {
    label: "Personal",
    value: "personal",
  },
  {
    label: "Agent",
    value: "agent",
  },
];

export default function UsersListTable() {
  // Controlled states for server-side pagination & sorting
  const [page, setPage] = useState(1);
  const [userType, setUserType] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("ACTIVE");
  const [searchQuery, setSearchQuery] = useState("");
  const [limit] = useState(10);
  const [sortField, setSortField] = useState<keyof User | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const { data, isLoading } = useGetAllUsersQuery({
    page,
    limit: limit,
    get: userType,
    searchTerm: searchQuery,
    status: statusFilter,
  });

  // Handle sorting
  const handleSort = (field: keyof User) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Get sort icon
  const getSortIcon = (field: keyof User) => {
    if (sortField !== field) return <ArrowUpDown className='ml-2 h-4 w-4' />;
    return sortDirection === "asc" ? (
      <ArrowUp className='ml-2 h-4 w-4' />
    ) : (
      <ArrowDown className='ml-2 h-4 w-4' />
    );
  };

  const handlePreviousPage = () => {
    if (canPreviousPage) {
      setPage(page - 1);
    }
  };

  const handleNextPage = () => {
    if (canNextPage) {
      setPage(page + 1);
    }
  };

  // Handle status change action
  const handleStatusChange = (
    userId: string | number,
    currentStatus: Status
  ) => {
    // Implement your status change logic here
    console.log(`Changing status for user ${userId} from ${currentStatus}`);
  };

  if (isLoading) {
    return (
      <div className='flex items-center justify-center p-8'>
        <div className='text-sm text-muted-foreground'>Loading...</div>
      </div>
    );
  }

  const users = data?.data;
  const meta = data?.meta;

  // Handle pagination
  const totalPages = Math.ceil((meta.totalPage ?? 0) / limit);
  const canPreviousPage = page > 1;
  const canNextPage = page < totalPages;

  return (
    <div className='space-y-4'>
      {/* Search and Filter Controls */}
      <div className='flex justify-between gap-4'>
        <div>
          <SearchInput
            className=''
            label='Search (Name & Phone Field)'
            value={searchQuery}
            onChange={setSearchQuery}
          />
        </div>

        <div className='flex gap-4'>
          <SelectOptions
            label='User Status'
            optionItems={statusOptions}
            onChange={setStatusFilter}
          />

          <SelectOptions
            label='User Type'
            optionItems={usersTypeOptions}
            onChange={setUserType}
          />
        </div>
      </div>

      {/* Table */}
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            <TableRow className='hover:bg-transparent'>
              <TableHead>
                <Button
                  variant='ghost'
                  onClick={() => handleSort("name")}
                  className='h-auto p-0 hover:bg-transparent'
                >
                  Name
                  {getSortIcon("name")}
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant='ghost'
                  onClick={() => handleSort("phone")}
                  className='h-auto p-0 hover:bg-transparent'
                >
                  Phone
                  {getSortIcon("phone")}
                </Button>
              </TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className='text-center'>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users && users?.length > 0 ? (
              users.map((user: User) => (
                <TableRow key={user._id}>
                  <TableCell>
                    <div className='flex items-center gap-3'>
                      {user.image && (
                        <img
                          className='rounded-full'
                          src={user.image}
                          width={40}
                          height={40}
                          alt={user.name}
                        />
                      )}
                      <div>
                        <div className='font-medium'>{user.name}</div>
                        {user.username && (
                          <span className='text-muted-foreground mt-0.5 text-xs'>
                            {user.username}
                          </span>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span>{user.phone}</span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        "font-semibold",
                        user.role === "ADMIN" && "text-red-500",
                        user.role === "AGENT" && "text-indigo-500",
                        user.role === "PERSONAL" && "text-gray-700"
                      )}
                    >
                      {user.role}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={cn(
                        "",
                        user.status === "ACTIVE" ? "bg-green-500" : "bg-red-200"
                      )}
                    >
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className='text-center'>
                    {user.status === "ACTIVE" ? (
                      <Button
                        className='bg-red-400 px-4 h-7'
                        onClick={() =>
                          handleStatusChange(user._id, user.status)
                        }
                      >
                        Block/SUSPEND
                      </Button>
                    ) : (
                      <Button
                        variant='default'
                        onClick={() =>
                          handleStatusChange(user._id, user.status)
                        }
                      >
                        ACTIVE
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className='h-24 text-center'>
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Controls */}

      <div className='flex items-center justify-end space-x-6 lg:space-x-8'>
        <div className='flex items-center space-x-2'>
          <Button
            variant='outline'
            size='sm'
            onClick={handlePreviousPage}
            disabled={!canPreviousPage}
          >
            Previous
          </Button>
          <div className='flex items-center justify-center text-sm font-medium'>
            Page {page} of {totalPages}
          </div>
          <Button
            variant='outline'
            size='sm'
            onClick={handleNextPage}
            disabled={!canNextPage}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
