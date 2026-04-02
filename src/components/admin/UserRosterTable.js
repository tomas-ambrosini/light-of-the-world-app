"use client";
import React, { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  flexRender,
} from '@tanstack/react-table';
import UserProfileDrawer from './UserProfileDrawer';

export default function UserRosterTable({ data }) {
  const [globalFilter, setGlobalFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredData = useMemo(() => {
    return data.filter(user => {
      const matchRole = roleFilter === 'ALL' || user.role === roleFilter;
      const matchStatus = statusFilter === 'ALL' || user.account_status === statusFilter;
      return matchRole && matchStatus;
    });
  }, [data, roleFilter, statusFilter]);

  const columns = useMemo(() => [
    {
      accessorFn: row => `${row.last_name}, ${row.first_name}`,
      id: 'name',
      header: 'NAME',
      cell: info => <span style={{ fontWeight: 'bold' }}>{info.getValue()}</span>
    },
    {
      accessorKey: 'email',
      header: 'EMAIL ADDRESS',
      cell: info => <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{info.getValue() || "—"}</span>
    },
    {
      accessorKey: 'role',
      header: 'GLOBAL ROLE',
      cell: info => <span style={styles.rolePill}>{info.getValue().replace('_', ' ')}</span>
    },
    {
      accessorKey: 'account_status',
      header: 'SYSTEM STATUS',
      cell: info => {
        const val = info.getValue();
        const isActive = val === "ACTIVE";
        return (
          <span style={{
            ...styles.statusPill,
            backgroundColor: isActive ? '#e2e8f0' : '#fee2e2',
            color: isActive ? '#475569' : '#991b1b'
          }}>
            {val}
          </span>
        );
      }
    }
  ], []);

  const table = useReactTable({
    data: filteredData,
    columns,
    state: {
      globalFilter,
    },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
      
      {/* Table Controls */}
      <div style={styles.controls}>
        <input 
          type="text" 
          value={globalFilter ?? ''}
          onChange={e => setGlobalFilter(e.target.value)}
          placeholder="Fuzzy search names or emails..."
          style={styles.searchInput}
        />
        
        <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} style={styles.filterSelect}>
          <option value="ALL">All Roles</option>
          <option value="YOUTH">Youth</option>
          <option value="PARENT">Parents</option>
          <option value="LEADER">Leaders</option>
          <option value="ADMIN">Admins</option>
        </select>

        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={styles.filterSelect}>
          <option value="ALL">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="PENDING_ONBOARDING">Pending Onboarding</option>
          <option value="INACTIVE">Suspended / Inactive</option>
        </select>
      </div>

      {/* Table Render */}
      <div className="table-scroll-wrapper">
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--color-border)' }}>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id} style={{ padding: '16px 24px', fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 'bold' }}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr 
                key={row.id} 
                onClick={() => setSelectedUser(row.original)}
                style={styles.tableRow}
              >
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} style={{ padding: '16px 24px', borderBottom: '1px solid var(--color-border)' }}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
            {table.getRowModel().rows.length === 0 && (
              <tr>
                <td colSpan={columns.length} style={{ padding: '32px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                  No records match this filter algorithm.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <UserProfileDrawer user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  );
}

const styles = {
  controls: {
    display: 'flex',
    gap: '16px',
    padding: '24px',
    borderBottom: '1px solid var(--color-border)',
    backgroundColor: '#fff'
  },
  searchInput: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--color-border)',
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    outline: 'none'
  },
  filterSelect: {
    padding: '12px 16px',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--color-border)',
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    backgroundColor: '#fff',
    cursor: 'pointer'
  },
  rolePill: {
    backgroundColor: 'var(--color-primary-light)',
    color: 'var(--color-primary-dark)',
    padding: '4px 12px',
    borderRadius: '50px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    fontFamily: 'var(--font-bebas)',
    letterSpacing: '0.05em'
  },
  statusPill: {
    fontSize: '0.75rem', 
    fontWeight: 'bold', 
    padding: '4px 12px', 
    borderRadius: '50px'
  },
  tableRow: {
    cursor: 'pointer',
    transition: 'var(--transition-smooth)',
  }
};
