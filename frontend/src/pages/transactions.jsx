import React, { useState, useEffect, useRef } from "react";
import { ArrowUpDown, Search, ChevronLeft, ChevronRight } from "lucide-react";
import AddTransaction from "../components/AddTransaction.jsx";
import axios from "axios";


export const Transactions = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });
  const [searchInput, setSearchInput] = useState("");
  const searchTimeout = useRef(null);
  const [hideModal, setHideModal] = useState(true);
  const [filteredItems, setFilteredItems] = useState({
    search: "",
    startDate: "",
    endDate: "",
    status: "",
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  useEffect(() => {
    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, [searchTimeout]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        
        const params = {
          search: filteredItems?.search || undefined,
          startDate: filteredItems?.startDate || undefined,
          endDate: filteredItems?.endDate || undefined,
          status: filteredItems?.status || undefined,
          limit: pagination?.limit || 10, 
          page: pagination?.page || 1,
        };
        
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/transactions`, 
          {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
          params,
        });
        
        const data = response.data;
        setTransactions(data.transactions ?? []);
        setPagination(
          data.pagination || {
            page: 1,
            limit: 10,
            total: 0,
            totalPages: 1,
            hasNextPage: false,
            hasPrevPage: false,
          }
        );
        setLoading(false);
      } catch (error) {
        console.log("Error fetching transactions:", error);
        setLoading(false);
        setError(error.message);
      }
    };

    fetchTransactions();
  }, [
    filteredItems.search,
    filteredItems.startDate,
    filteredItems.endDate,
    filteredItems.status,
    pagination.limit,
    pagination.page
  ]);


  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedTransactions = React.useMemo(() => {
    if (!sortConfig.key) return transactions;

    return [...transactions].sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      // Handle different data types
      switch (sortConfig.key) {
        case 'amount':
          aValue = parseFloat(aValue) || 0;
          bValue = parseFloat(bValue) || 0;
          break;
        case 'date':
          aValue = new Date(aValue);
          bValue = new Date(bValue);
          break;
        case 'type':
        case 'text':
          aValue = (aValue || '').toString().toLowerCase();
          bValue = (bValue || '').toString().toLowerCase();
          break;
        case 'category':
          aValue = (aValue || '').toString().toLowerCase();
          bValue = (bValue || '').toString().toLowerCase();
          break;
        default:
          aValue = (aValue || '').toString().toLowerCase();
          bValue = (bValue || '').toString().toLowerCase();
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [transactions, sortConfig]);

  const handleSearch = (e) => {
    e.preventDefault();
    const searchValue = e.target.value;
    setSearchInput(searchValue);

    if(searchTimeout.current) {
      clearTimeout(searchTimeout.current);
    }

    searchTimeout.current = setTimeout(() => {
      console.log("Executing search for:", searchValue);
      setFilteredItems((prev) => ({ ...prev, search: searchValue }));
    }, 500);

  }

  if(loading) {
    return(
      <div className="flex flex-col justify-center items-center min-h-[80vh] gap-3">
        <div className="loader h-12 w-12 rounded-full border-[3px] border-t-purple-500 border-r-purple-500/30 border-b-purple-500/10 border-l-purple-500/60 animate-spin backdrop-blur-sm bg-slate-900/30 shadow-lg">
        </div>
        <span className="text-purple-300/80 text-sm font-medium">Loading transactions...</span>
      </div>
    )
  }

  if(error){
    return(
      <div className="flex flex-col justify-center items-center min-h-[80vh] gap-3">
        <div className="max-w-md mx-auto p-4 border border-red-900/30 rounded-lg bg-gradient-to-br from-red-900/30 to-red-950/20 backdrop-blur-sm flex items-start space-x-3 shadow-lg">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 flex items-center justify-center bg-red-900/20 border border-red-800/50 rounded-full">
              <span className="text-red-400">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
          <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
                </svg>
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-200">Error Loading Transactions</h3>
            <p className="text-red-300/80 text-sm">
              {error?.message || "Failed to load transaction data. Please try again later."}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 mx-auto w-full max-w-9/10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-semibold text-white/80">Transactions</h1>
        <button 
          onClick={() => setHideModal(false)}
          className="px-4 py-2 bg-slate-300 text-black/80 rounded-md hover:bg-slate-300/80 transition"
        >
            Add Wallet
        </button>
      </div>

      {!hideModal && (
        <AddTransaction
          onClose={() => setHideModal(true)}
        />
      )}

      {/* Search & Filters */}
      <div className="grid grid-cols-1 backdrop-blur-xl bg-slate-900/50 border border-white/10 rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.25)] md:grid-cols-4 px-3 py-2 gap-4">
        {/* Search Input */}
        <div className="flex flex-col gap-2">
          <label htmlFor="search" className="text-md text-white/80 font-semibold">
            Search
          </label>
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by Description or Category"
              className="w-full pl-8 pr-3 text-sm text-white/80 py-2 border border-gray-300/60 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-800/70 focus:border-transparent bg-transparent"
              value={searchInput}
              onChange={handleSearch}
            />
          </div>
        </div>

        {/* Status Select */}
        <div className="flex flex-col gap-2">
          <label htmlFor="status" className="text-md text-white/80 font-semibold">
            Status
          </label>
          <div className="flex-1">
            <select
              name="status"
              id="status"
              className="w-full px-3 text-sm text-white/80 py-2 border border-gray-300/60 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-800/70 focus:border-transparent bg-transparent"
              value={filteredItems.status}
              onChange={(e) =>
                setFilteredItems({ ...filteredItems, status: e.target.value })
              }
            >
              <option value="">All Status</option>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
        </div>
            
        {/* Start Date */}
        <div className="flex flex-col gap-2">
          <label htmlFor="startDate" className="text-md text-white/80 font-semibold">
            Start Date
          </label>
          <input
            value={filteredItems.startDate}
            onChange={(e) =>
              setFilteredItems({ ...filteredItems, startDate: e.target.value })
            }
            type="date"
            className="w-full p-2 text-sm text-white/80 rounded-md border border-gray-300/60 focus:outline-none focus:ring-1 focus:ring-indigo-800/70 focus:border-transparent bg-transparent"
          />
        </div>
          
        {/* End Date */}
        <div className="flex flex-col gap-2">
          <label htmlFor="endDate" className="text-md text-white/80 font-semibold">
            End Date
          </label>
          <input
            value={filteredItems.endDate}
            onChange={(e) =>
              setFilteredItems({ ...filteredItems, endDate: e.target.value })
            }
            type="date"
            className="w-full p-2 text-sm text-white/80 rounded-md border border-gray-300/60 focus:outline-none focus:ring-1 focus:ring-indigo-800/70 focus:border-transparent bg-transparent"
          />
        </div>
      </div>
  
      {/* Transactions Table */}
      <div className="backdrop-blur-xl  bg-slate-900/60 border border-white/10 rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.25)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-800/50 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">
                    <button
                      onClick={() => handleSort("amount")}
                      className="flex items-center gap-2 text-xs font-semibold text-white/70 uppercase tracking-wider hover:text-white transition-colors duration-200"
                    >
                      Amount
                      <ArrowUpDown className="w-3.5 h-3.5 text-white/50" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    <button
                      onClick={() => handleSort("type")}
                      className="flex items-center gap-2 text-xs font-semibold text-white/70 uppercase tracking-wider hover:text-white transition-colors duration-200"
                    >
                      Type
                      <ArrowUpDown className="w-3.5 h-3.5 text-white/50" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    <button
                      onClick={() => handleSort("text")}
                      className="flex items-center gap-2 text-xs font-semibold text-white/70 uppercase tracking-wider hover:text-white transition-colors duration-200"
                    >
                      Description
                      <ArrowUpDown className="w-3.5 h-3.5 text-white/50" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    <button
                      onClick={() => handleSort("category")}
                      className="flex items-center gap-2 text-xs font-semibold text-white/70 uppercase tracking-wider hover:text-white transition-colors duration-200"
                    >
                      Category
                      <ArrowUpDown className="w-3.5 h-3.5 text-white/50" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    <button
                      onClick={() => handleSort("date")}
                      className="flex items-center gap-2 text-xs font-semibold text-white/70 uppercase tracking-wider hover:text-white transition-colors duration-200"
                    >
                      Created At
                      <ArrowUpDown className="w-3.5 h-3.5 text-white/50" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="h-32">
                      <div className="flex flex-col justify-center items-center min-h-[80vh] gap-3">
                        <div className="loader h-12 w-12 rounded-full border-[3px] border-t-purple-500 border-r-purple-500/30 border-b-purple-500/10 border-l-purple-500/60 animate-spin backdrop-blur-sm bg-slate-900/30 shadow-lg">
                        </div>
                        <span className="text-purple-300/80 text-sm font-medium">Loading transactions...</span>
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center">
                      <div className="text-red-500 text-sm">{error}</div>
                    </td>
                  </tr>
                ) : sortedTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center">
                      <div className="text-white/60 text-sm">
                        No transactions found
                      </div>
                    </td>
                  </tr>
                ) : (
                  sortedTransactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="hover:bg-white/5 transition-colors cursor-pointer z-10"
                    >
                      <td className="px-6 py-4 cursor-pointer">
                        <div className="flex items-center">
                          <span className={`text-sm ${transaction.type === "expense" ? "text-red-400" : "text-green-400"}`}>
                            {transaction.type === "expense" ? "-" : "+"}{transaction.amount} {transaction.currency}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 cursor-pointer">
                        <div className="flex items-center">
                          <span className="text-sm text-white/80">
                            {transaction.type}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 cursor-pointer">
                        <div className="flex items-center">
                          <span className="text-sm text-white/80">
                            {transaction.text}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 cursor-pointer">
                        <div className="flex items-center">
                          <span className="text-sm text-white/80">
                            {transaction.category}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 cursor-pointer">
                        <div className="flex items-center">
                          <span className="text-sm text-white/80">
                            {formatDate(transaction.date)}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between bg-slate-900/30">
        <div className="flex items-center text-sm text-white/60">
          Showing{" "}
          {sortedTransactions.length > 0 ? `${sortedTransactions.length} selected of ` : ""}
          {pagination.total ?? sortedTransactions.length} {((pagination.total ?? sortedTransactions.length) === 1 ? "transaction" : "transactions")}
        </div>

        <div className="flex items-center space-x-2">
          <button
            aria-label="Previous page"
            disabled={pagination.page <= 1}
            onClick={() => setPagination((prev) => ({ ...prev, page: Math.max(1, prev.page - 1) }))}
            className="p-2 rounded-md border border-white/10 text-white/60 hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center space-x-1">
            {(() => {
              const total = Math.max(1, pagination.totalPages || 1);
              const maxButtons = 5;
              let start = Math.max(1, pagination.page - Math.floor(maxButtons / 2));
              let end = start + maxButtons - 1;
              if (end > total) {
                end = total;
                start = Math.max(1, end - maxButtons + 1);
              }
              const pages = [];
              for (let p = start; p <= end; p++) pages.push(p);
              return pages.map((page) => (
                <button
                  key={page}
                  onClick={() => setPagination((prev) => ({ ...prev, page }))}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    pagination.page === page
                      ? "bg-indigo-600 text-white"
                      : "text-white/80 hover:bg-white/5"
                  }`}
                >
                  {page}
                </button>
              ));
            })()}
          </div>

          <button
            aria-label="Next page"
            disabled={pagination.page >= (pagination.totalPages || 1)}
            onClick={() => setPagination((prev) => ({ ...prev, page: Math.min((prev.totalPages || pagination.totalPages || 1), prev.page + 1) }))}
            className="p-2 rounded-md border border-white/10 text-white/60 hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};

export default Transactions;