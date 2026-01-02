"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DataTablePagination } from "@/components/TablePagination";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  onDelete?: (rows: TData[]) => void; 
}

export function DataTable<TData, TValue>({
  columns,
  data,
  onDelete,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState({});

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      rowSelection
    },
  });

  const selectedRowsCount = Object.keys(rowSelection).length;

  return (
    <div className="rounded-md border bg-white dark:bg-black">
      {/* THANH THAO TÁC KHI CHỌN HÀNG */}
      {selectedRowsCount > 0 && (
        <div className="flex items-center justify-between p-4 border-b bg-muted/50 transition-all">
          <p className="text-sm font-medium text-muted-foreground">
            Đã chọn {selectedRowsCount} dòng
          </p>
          <Button 
            variant="destructive" 
            size="sm"
            onClick={() => {
              const selectedData = table.getSelectedRowModel().flatRows.map(row => row.original);
              onDelete?.(selectedData);
            }}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Xóa {selectedRowsCount > 1 ? "các mục đã chọn" : "mục này"}
          </Button>
        </div>
      )}

      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                Không tìm thấy kết quả nào.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
          
      {/* PHÂN TRANG */}
      <div className="border-t">
        <DataTablePagination table={table} />
      </div>
    </div>
  );
}