import React, { useState, useEffect } from "react";
import { Wallet, BanknoteArrowDown, BanknoteArrowUp, DollarSign, CreditCard, ToolCaseIcon } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useNavigate } from "react-router-dom";
import axios from "axios"


export const Dashboard = () => {

  const [selected, setSelected] = useState("expense");
  const [transactions, setTransactions] = useState([]);

  const navigate = useNavigate();
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/transactions`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        });

        const data = response.data;
        setTransactions(data.transactions ?? data)
      } catch (error) {
        console.error("Error fetching transactions:", error);
      }
    };

    fetchTransactions();
  }, []);

  const formatDateShort = (iso) =>
    new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" });

  const incomeChartData = transactions.filter(tx => tx.type === "income").map(tx => 
    ({ 
      date: formatDateShort(tx.date), 
      amount: tx.amount, 
      description: tx.description 
  }));
  const expenseChartData = transactions.filter(tx => tx.type === "expense").map(tx => 
    ({ 
      date: formatDateShort(tx.date), 
      amount: tx.amount, 
      description: tx.description 
  }));
  
  // console.log(incomeDateChart)

  
  const currency = transactions.currency || "MAD";

  const income = transactions.filter(tx => tx.type === "income").reduce((sum, ty) => sum + ty.amount, 0);
  const expenses = transactions.filter(tx => tx.type === "expense").reduce((sum, ty) => sum + ty.amount, 0);
  const balance = income - expenses;

  const topCards = [
    { 
      name: "Balance",
      icon: <Wallet size={18} className="text-blue-500" />, 
      amount: `${balance} ${currency}` 
    },
    { 
      name: "Income", 
      icon: <BanknoteArrowUp size={18} className="text-green-500" />, 
      amount: `${income} ${currency}` 
    },
    { 
      name: "Expense", 
      icon: <BanknoteArrowDown size={18} className="text-red-500" />, 
      amount: `${expenses} ${currency}` 
    },
  ];
  


    
  return (
    <div className="space-y-6 mx-auto w-full max-w-9/10 ">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-white/80">Dashboard</h2>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-3 gap-4">
        {topCards.map((item, index) => (
          <div key={index} className="backdrop-blur-xl bg-slate-900/60 border border-white/10 rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.25)] p-4">
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </div>
            <p className="text-xl font-semibold text-white/90 mt-1">{item.amount}</p>
          </div>
        ))}
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-[minmax(200px,_1fr)_350px]  space-y gap-4">

        {/* Expense Overview */}
        <div className="backdrop-blur-xl lg:col-span-1 col-span-2 bg-slate-900/60 border border-white/10 rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.25)] p-4 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-gray-200 mb-0">Expenses Overview</h3>
              <p className="flex items-center gap-2 text-white/60 text-sm">Last period expenses</p>
            </div>

            {/* segmented control container */}
            <div
              role="tablist"
              aria-label="View selector"
              className="relative inline-flex rounded-full p-1 bg-slate-700/40 ring-1 ring-white/6"
            >
              {/* sliding indicator */}
              <div
                aria-hidden
                className={`absolute top-1 bottom-1 w-[98px] rounded-full bg-white/6 shadow-md transform transition-all duration-300 ease-out ${
                  selected === "expense" ? "left-1" : "translate-x-[98px] left-1"
                }`}
              />

              {/* Expense button */}
              <button
                role="tab"
                aria-selected={selected === "expense"}
                onClick={() => setSelected("expense")}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") setSelected("income");
                  if (e.key === "ArrowLeft") setSelected("expense");
                }}
                className={`relative z-10 inline-flex items-center gap-2 w-[98px] px-3 py-1 text-sm font-medium rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-white/20 
                  ${
                    selected === "expense"
                      ? "text-white"
                      : "text-slate-300"
                  }`}
              >
                <CreditCard className="h-4 w-4" />
                <span className="sr-only">Expense</span>
                <span className="hidden sm:inline">Expense</span>
              </button>
                
              {/* Income button */}
              <button
                role="tab"
                aria-selected={selected === "income"}
                onClick={() => setSelected("income")}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") setSelected("income");
                  if (e.key === "ArrowLeft") setSelected("expense");
                }}
                className={`relative z-10 inline-flex items-center gap-2 w-[98px] px-3 py-1 text-sm font-medium rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-white/20 
                  ${
                    selected === "income"
                      ? "text-white"
                      : "text-slate-300"
                  }`}
              >
                <DollarSign className="h-4 w-4" />
                <span className="sr-only">Income</span>
                <span className="hidden sm:inline">Income</span>
              </button>
            </div>
          </div>
          <div className="h-72 md:h-80 lg:h-96 flex gap-4">
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                  <AreaChart 
                    margin={{
                      top: 5,
                      right: 30,
                      left: 20,
                      bottom: 15,
                    }} 
                    data={selected === "income" ? incomeChartData : expenseChartData}
                  >
                    <XAxis
                      dataKey={'date'}
                      domain={['auto', 'auto']}
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: "#cbd5e180",
                        fontSize: 12,
                        fontWeight: 400,
                        dy: 8,
                        fontFamily: "inherit"
                      }}
                      padding={{ left: 10, right: 10 }}
                      style={{ fontFamily: "inherit" }}
                    />
                    <YAxis
                      domain={['auto', 'auto']}
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: "#cbd5e180",
                        fontSize: 12,
                        fontWeight: 400,
                        dx: -8,
                        fontFamily: "inherit"
                      }}
                      width={48}
                      padding={{ top: 30, bottom: 10 }}
                      style={{ fontFamily: "inherit" }}
                    />
                    <defs>
                      <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="30%" stopColor={selected === "expense" ? "#4338ca" : "#7e22ce"} stopOpacity={0.7}/>
                        <stop offset="100%" stopColor={selected === "expense" ? "#4338ca" : "#7e22ce"} stopOpacity={0.05}/>
                      </linearGradient>
                    </defs>
                    <Area
                      type="monotone"
                      dataKey="amount"
                      stroke={selected === "expense" ? "#818cf8" : "#8b5cf6"}
                      fill="url(#colorAmount)"
                    />
                    <Legend
                      verticalAlign="top"
                      align="right"
                      wrapperStyle={{ top: 0, left: 0, paddingBottom: 8, fontWeight: 600, fontSize: 14}}
                    />
                    <Tooltip 
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const transaction = (selected === "expense" ? expenseChartData : incomeChartData).find(
                            t => t.date === payload[0].payload.date && t.amount === payload[0].payload.amount
                          );
                          return (
                            <div className="bg-slate-800 text-white p-2 rounded shadow">
                              <div><strong>Amount:</strong> {payload[0].value}</div>
                              {transaction && (
                                <div><strong>Description:</strong> {transaction.description}</div>
                              )}
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                  </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
          

        {/* Recent Transactions */}
        <div className="backdrop-blur-xl lg:col-span-1 col-span-2 bg-slate-900/60 border border-white/10 rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.25)] p-4 space-y-3 max-h-130 overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-200">Recent Transactions</h3>
            <button onClick={() => navigate('/transactions')} className="text-blue-400 text-sm font-medium hover:underline">View More</button>
          </div>
          <div className="space-y-2">
            {transactions
              .slice(-8)
              .reverse()
              .map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between border-b border-white/10 pb-2 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="font-semibold text-gray-200">{tx.category || tx.description}</div>
                      <div className="text-xs text-white/60">{tx.description}</div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`font-semibold ${tx.type === "expense" ? "text-red-400" : "text-green-400"}`}>
                      {tx.type === "expense" ? "-" : "+"}{tx.amount} {tx.currency}
                    </span>
                    <span className="text-xs text-white/60">{formatDateShort(tx.date)}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
      

      <div> 
        {/* Last Transactions */}
        <div className="backdrop-blur-xl flex justify-between items-center bg-slate-900/60 border border-white/10 rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.25)] p-4 space-y-3">
          <span className="font-semibold mb-0 text-white/80 tracking-wide">
            <h3>Last Transactions</h3>
          </span>
          <button className="px-4 py-2 bg-slate-300 text-black/80 rounded-md hover:bg-slate-300/80 transition">
            Add Wallet
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;