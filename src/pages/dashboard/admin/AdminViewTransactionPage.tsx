import LoadingSpinner from "@/components/Loading";
import { useGetTransactionQuery } from "@/redux/features/user/admin.api";
import { useState } from "react";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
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

interface Transaction {
  _id: string;
  senderWalletId: string;
  receiverWalletId: string;
  amount: number;
  type: string;
  createdAt: string;
}

interface TransactionMeta {
  totalPage: number;
  currentPage: number;
  totalCount: number;
  limit: number;
}

export default function AdminViewTransactionPage() {
  // query state
  const [page, setPage] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [transactionType, setTransactionType] = useState<string | undefined>(
    undefined
  );

  const selectOptions = [
    { label: "All", value: "ALL" },
    { label: "Send", value: "SEND" },
    { label: "Top Up", value: "TOP_UP" },
    { label: "Cash In", value: "CASH_IN" },
  ];

  const { data, isLoading, error } = useGetTransactionQuery({
    page,
    type: transactionType === "ALL" ? undefined : transactionType,
    limit: 15,
    searchTerm: searchTerm,
  });

  const transactions: Transaction[] = data?.data || [];
  const meta: TransactionMeta = data?.meta;

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTransactionTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "send":
        return "text-green-600 bg-green-100";
      case "cash_in":
        return "text-indigo-600 bg-indigo-100";
      case "cash_out":
        return "text-blue-600 bg-blue-100";
      case "top_up":
        return "text-purple-600 bg-blue-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const truncateId = (id: string) => {
    return `${id.slice(0, 8)}...${id.slice(-8)}`;
  };

  // Generate page numbers for pagination
  const generatePageNumbers = () => {
    const totalPages = meta?.totalPage || 1;
    const currentPage = page;
    const pages = [];

    if (totalPages <= 7) {
      // Show all pages if 7 or fewer
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show first page, last page, current page and surrounding pages
      if (currentPage <= 4) {
        // Show first 5 pages + ... + last page
        for (let i = 1; i <= 5; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        // Show first page + ... + last 5 pages
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Show first + ... + current-1, current, current+1 + ... + last
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  if (isLoading) {
    return (
      <div className='flex justify-center items-center min-h-[400px]'>
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className='flex justify-center items-center min-h-[400px]'>
        <div className='text-red-600 text-center'>
          <p className='text-lg font-semibold'>Error loading transactions</p>
          <p className='text-sm'>Please try again later</p>
        </div>
      </div>
    );
  }

  return (
    <div className='flex min-h-[95vh] flex-col px-6 pt-7 gap-6'>
      {/* Header */}

      <h1 className='text-2xl font-bold text-gray-900 text-center'>
        Transaction Management
      </h1>

      <div className='flex items-end justify-between'>
        <SearchInput label='Search Transaction' onChange={setSearchTerm} />
        <SelectOptions
          label='Transaction Type'
          optionItems={selectOptions}
          onChange={setTransactionType}
        />
      </div>

      <div className='grow'>
        {/* Transaction Table */}
        <div className='rounded-md border'>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Sender Wallet</TableHead>
                <TableHead>Receiver Wallet</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.length > 0 ? (
                transactions.map((transaction) => (
                  <TableRow key={transaction._id}>
                    <TableCell className='font-medium'>
                      <span className='font-mono' title={transaction._id}>
                        {truncateId(transaction._id)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className='font-mono'
                        title={transaction.senderWalletId}
                      >
                        {truncateId(transaction.senderWalletId)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className='font-mono'
                        title={transaction.receiverWalletId}
                      >
                        {truncateId(transaction.receiverWalletId)}
                      </span>
                    </TableCell>
                    <TableCell className='font-semibold'>
                      {formatAmount(transaction.amount)}
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
                          getTransactionTypeColor(transaction.type)
                        )}
                      >
                        {transaction.type}
                      </span>
                    </TableCell>
                    <TableCell>{formatDate(transaction.createdAt)}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className='h-24 text-center'>
                    <div className='flex flex-col items-center'>
                      <svg
                        className='h-12 w-12 text-gray-400 mb-4'
                        fill='none'
                        viewBox='0 0 24 24'
                        stroke='currentColor'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                        />
                      </svg>
                      <p className='text-lg font-medium'>
                        No transactions found
                      </p>
                      <p className='text-sm text-muted-foreground'>
                        There are no transactions to display at the moment.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pagination */}
      {meta && meta.totalPage > 1 && (
        <div className='flex justify-center'>
          <Pagination>
            <PaginationContent>
              {/* Previous button */}
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => page > 1 && setPage(page - 1)}
                  className={cn(
                    "hover:cursor-pointer",
                    page === 1 &&
                      "opacity-50 cursor-not-allowed hover:cursor-not-allowed"
                  )}
                />
              </PaginationItem>

              {/* Page numbers */}
              {generatePageNumbers().map((pageNum, index) => (
                <PaginationItem key={index}>
                  {pageNum === "..." ? (
                    <span className='px-3 py-2 text-gray-500'>...</span>
                  ) : (
                    <PaginationLink
                      className={cn(
                        "hover:cursor-pointer",
                        page === pageNum &&
                          "bg-indigo-600 text-white hover:bg-indigo-700"
                      )}
                      onClick={() =>
                        typeof pageNum === "number" && setPage(pageNum)
                      }
                    >
                      {pageNum}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}

              {/* Next button */}
              <PaginationItem>
                <PaginationNext
                  onClick={() => page < meta.totalPage && setPage(page + 1)}
                  className={cn(
                    "hover:cursor-pointer",
                    page === meta.totalPage &&
                      "opacity-50 cursor-not-allowed hover:cursor-not-allowed"
                  )}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
      {/* Summary Footer */}
      {meta && (
        <div className='bg-gray-50 rounded-lg p-4 text-sm text-gray-600'>
          <div className='flex justify-between items-center'>
            <span>
              Page {meta.currentPage || page} of {meta.totalPage} •{" "}
              {meta.totalCount} total transactions
            </span>
            <span>{meta.limit} transactions per page</span>
          </div>
        </div>
      )}
    </div>
  );
}
