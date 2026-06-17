import React, { useMemo, useState, useRef, useEffect } from 'react'
import type { ColumnDef, ColumnFiltersState } from '@tanstack/react-table'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { useVirtualizer } from '@tanstack/react-virtual'
import type { Word } from '../types/types'
import { Flashcard } from './Flashcard'

interface WordTableProps {
  data: Word[]
}

const FilterMultiSelect: React.FC<{
  label: string
  options: string[]
  value: string[]
  onChange: (value: string[] | undefined) => void
  placeholder: string
}> = ({ label, options, value, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleOption = (option: string) => {
    const currentValue = Array.isArray(value) ? value : []
    const newValue = currentValue.includes(option)
      ? currentValue.filter(v => v !== option)
      : [...currentValue, option]
    onChange(newValue.length > 0 ? newValue : undefined)
  }

  const isSelected = (option: string) => Array.isArray(value) && value.includes(option)

  return (
    <div className="flex flex-col gap-1.5 relative" ref={containerRef}>
      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">{label}</span>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md text-sm text-left focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100 transition-colors w-full min-h-[38px] cursor-pointer"
      >
        <span className="truncate">
          {!Array.isArray(value) || value.length === 0 
            ? placeholder 
            : value.length <= 2 
              ? value.join(', ') 
              : `${value.length} selected`}
        </span>
        <svg 
          className={`ml-2 h-4 w-4 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md shadow-xl z-50 max-h-60 overflow-auto p-2 flex flex-col gap-1">
          {options.map(option => (
            <label key={option} className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded cursor-pointer transition-colors group">
              <input
                type="checkbox"
                checked={isSelected(option)}
                onChange={() => toggleOption(option)}
                className="w-4 h-4 rounded border-gray-300 dark:border-gray-700 text-blue-600 focus:ring-blue-500 bg-white dark:bg-gray-800 cursor-pointer"
              />
              <span className="text-sm text-gray-700 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{option}</span>
            </label>
          ))}
          {Array.isArray(value) && value.length > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onChange(undefined)
                setIsOpen(false)
              }}
              className="mt-1 text-center px-2 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export const WordTable: React.FC<WordTableProps> = ({ data }) => {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [selectedWord, setSelectedWord] = useState<Word | null>(null)
  
  // Infinite scroll simulation: start with 50 and load more as we scroll
  const [rowsToShow, setRowsToShow] = useState(50)

  const columns = useMemo<ColumnDef<Word>[]>(
    () => [
      {
        accessorKey: 'frequencyIndex',
        header: '#',
        size: 80,
      },
      {
        accessorKey: 'word',
        header: 'Word',
        size: 250,
        cell: info => (
          <button 
            onClick={() => setSelectedWord(info.row.original)}
            className="font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer text-left w-full truncate"
          >
            {info.getValue() as string}
          </button>
        )
      },
      {
        accessorKey: 'type',
        header: 'Type',
        size: 160,
        filterFn: (row, columnId, filterValue: string[]) => {
          if (!filterValue || filterValue.length === 0) return true
          return filterValue.includes(row.getValue(columnId) as string)
        },
        cell: info => (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300">
            {info.getValue() as string}
          </span>
        )
      },
      {
        accessorKey: 'level',
        header: 'Level',
        size: 100,
        filterFn: (row, columnId, filterValue: string[]) => {
          if (!filterValue || filterValue.length === 0) return true
          return filterValue.includes(row.getValue(columnId) as string)
        },
        cell: info => {
          const level = info.getValue() as string
          let colors = 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
          if (level === 'A1') colors = 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
          else if (level === 'A2') colors = 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
          else if (level === 'B1') colors = 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
          
          return (
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors}`}>
              {level}
            </span>
          )
        }
      },
      {
        accessorKey: 'meanings',
        header: 'Meanings',
        cell: info => (info.getValue() as string[]).join(', '),
      },
    ],
    []
  )

  const table = useReactTable({
    data,
    columns,
    state: {
      columnFilters,
      globalFilter,
    },
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  })

  const { rows } = table.getRowModel()
  
  // Slice the filtered rows for infinite scroll simulation
  const visibleRows = useMemo(() => rows.slice(0, rowsToShow), [rows, rowsToShow])

  const parentRef = useRef<HTMLDivElement>(null)

  const rowVirtualizer = useVirtualizer({
    count: visibleRows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
    overscan: 10,
  })

  const virtualItems = rowVirtualizer.getVirtualItems()

  // Detect when we reach the bottom of current visible rows and load more
  useEffect(() => {
    if (virtualItems.length === 0) return
    const lastItem = virtualItems[virtualItems.length - 1]
    
    if (lastItem.index >= visibleRows.length - 5 && visibleRows.length < rows.length) {
      setRowsToShow(prev => Math.min(prev + 50, rows.length))
    }
  }, [virtualItems, visibleRows.length, rows.length])

  // Reset infinite scroll when filters change
  useEffect(() => {
    setRowsToShow(50)
  }, [columnFilters, globalFilter])

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-950 transition-colors">
      {/* Mobile Filters Toggle */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800 sm:hidden shrink-0">
        <h2 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Search & Filters</h2>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="px-3 py-1.5 text-xs font-medium rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700"
        >
          {showFilters ? 'Hide Filters ▴' : 'Show Filters ▾'}
        </button>
      </div>

      <div className={`${showFilters ? 'grid' : 'hidden'} sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 border-b border-gray-100 dark:border-gray-800 shrink-0`}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="search-all" className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Search All</label>
          <input
            id="search-all"
            className="px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100 transition-colors"
            value={globalFilter ?? ''}
            onChange={e => setGlobalFilter(e.target.value)}
            placeholder="Search words, meanings..."
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="filter-word" className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Word</label>
          <input
            id="filter-word"
            className="px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100 transition-colors"
            value={(table.getColumn('word')?.getFilterValue() as string) ?? ''}
            onChange={e => table.getColumn('word')?.setFilterValue(e.target.value)}
            placeholder="Filter by word..."
          />
        </div>
        <FilterMultiSelect
          label="Type"
          options={['noun', 'verb', 'adjective', 'adverb', 'pronoun', 'preposition', 'conjunction', 'interjection', 'article', 'other']}
          value={(table.getColumn('type')?.getFilterValue() as string[]) ?? []}
          onChange={val => table.getColumn('type')?.setFilterValue(val)}
          placeholder="All Types"
        />
        <FilterMultiSelect
          label="Level"
          options={['A1', 'A2', 'B1']}
          value={(table.getColumn('level')?.getFilterValue() as string[]) ?? []}
          onChange={val => table.getColumn('level')?.setFilterValue(val)}
          placeholder="All Levels"
        />
      </div>

      <div ref={parentRef} className="flex-1 min-h-0 overflow-auto relative border-t border-gray-100 dark:border-gray-800">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 z-10 bg-gray-50 dark:bg-gray-900 shadow-[0_1px_0_0_rgba(0,0,0,0.1)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.1)]">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id} className="flex w-full">
                {headerGroup.headers.map(header => (
                  <th 
                    key={header.id} 
                    className={`px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider shrink-0 ${header.id === 'meanings' ? 'flex-1' : ''}`}
                    style={{ width: header.id !== 'meanings' ? header.getSize() : undefined }}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody style={{ height: `${rowVirtualizer.getTotalSize()}px`, position: 'relative' }} className="block">
            {virtualItems.map(virtualRow => {
              const row = visibleRows[virtualRow.index]
              if (!row) return null
              return (
                <tr
                  key={row.id}
                  className="flex w-full hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: `${virtualRow.size}px`,
                    transform: `translateY(${virtualRow.start}px)`,
                  }}
                >
                  {row.getVisibleCells().map(cell => (
                    <td 
                      key={cell.id} 
                      className={`px-4 py-3 border-b border-gray-100 dark:border-gray-800 text-sm text-gray-900 dark:text-gray-200 whitespace-nowrap overflow-hidden text-ellipsis shrink-0 ${cell.column.id === 'meanings' ? 'flex-1' : ''}`}
                      style={{ width: cell.column.id !== 'meanings' ? cell.column.getSize() : undefined }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
        {visibleRows.length < rows.length && (
          <div className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
            Scroll for more...
          </div>
        )}
      </div>
      <div className="p-4 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-500 dark:text-gray-400 shrink-0">
        Showing {visibleRows.length} of {rows.length} filtered results (Total: {data.length} words)
      </div>

      {selectedWord && (
        <Flashcard word={selectedWord} onClose={() => setSelectedWord(null)} />
      )}
    </div>
  )
}
