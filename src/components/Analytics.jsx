import React, { useEffect, useRef } from 'react';
import { Chart as ChartJS, registerables } from 'chart.js';
import { BarChart3, PieChart } from 'lucide-react';

ChartJS.register(...registerables);

const CATEGORIES = {
  food: { label: 'Food & Dining', color: 'rgb(255, 159, 64)' },
  rent: { label: 'Rent & Housing', color: 'rgb(54, 162, 235)' },
  utilities: { label: 'Utilities', color: 'rgb(255, 205, 86)' },
  entertainment: { label: 'Entertainment', color: 'rgb(153, 102, 255)' },
  transport: { label: 'Transportation', color: 'rgb(75, 192, 192)' },
  shopping: { label: 'Shopping', color: 'rgb(255, 99, 132)' },
  healthcare: { label: 'Healthcare', color: 'rgb(255, 80, 80)' },
  salary: { label: 'Salary', color: 'rgb(75, 192, 192)' },
  freelance: { label: 'Freelance & Side Gigs', color: 'rgb(60, 179, 113)' },
  investments: { label: 'Investments', color: 'rgb(30, 144, 255)' },
  gifts: { label: 'Gifts & Awards', color: 'rgb(218, 112, 214)' },
  misc: { label: 'Miscellaneous', color: 'rgb(169, 169, 169)' },
};

export default function Analytics({ transactions, theme }) {
  const doughnutCanvasRef = useRef(null);
  const barCanvasRef = useRef(null);
  const doughnutChartRef = useRef(null);
  const barChartRef = useRef(null);

  // Theme-aware colors
  const textColor = theme === 'dark' ? '#9ca3af' : '#6b6375';
  const gridColor = theme === 'dark' ? 'rgba(45, 48, 65, 0.3)' : 'rgba(229, 228, 235, 0.5)';
  const tooltipBg = theme === 'dark' ? 'rgba(18, 20, 28, 0.9)' : 'rgba(255, 255, 255, 0.9)';
  const tooltipBorder = theme === 'dark' ? 'rgba(45, 48, 65, 0.8)' : 'rgba(229, 228, 235, 0.8)';
  const tooltipText = theme === 'dark' ? '#f3f4f6' : '#08060d';

  // 1. Prepare Data for Category Doughnut Chart (Expenses Only)
  const expenses = transactions.filter((t) => t.type === 'expense');
  const categoryTotals = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + parseFloat(t.amount);
    return acc;
  }, {});

  const doughnutLabels = Object.keys(categoryTotals).map((cat) => CATEGORIES[cat]?.label || cat);
  const doughnutDataValues = Object.values(categoryTotals);
  const doughnutColors = Object.keys(categoryTotals).map((cat) => CATEGORIES[cat]?.color || '#a9a9a9');

  // 2. Prepare Data for Monthly Trend Bar Chart (Income vs Expense)
  // Group by "Month Year" (e.g., "Jun 2026")
  const monthlyData = transactions.reduce((acc, t) => {
    const dateObj = new Date(t.date);
    // Use Intl to get "MMM YYYY"
    const monthYear = dateObj.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    
    if (!acc[monthYear]) {
      acc[monthYear] = { income: 0, expense: 0, timestamp: dateObj.getTime() };
    }
    
    if (t.type === 'income') {
      acc[monthYear].income += parseFloat(t.amount);
    } else {
      acc[monthYear].expense += parseFloat(t.amount);
    }
    return acc;
  }, {});

  // Sort months chronologically
  const sortedMonths = Object.keys(monthlyData).sort((a, b) => monthlyData[a].timestamp - monthlyData[b].timestamp);

  // If no transactions, provide default placeholder labels
  const barLabels = sortedMonths.length > 0 ? sortedMonths : [new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })];
  const barIncomeData = sortedMonths.map((m) => monthlyData[m].income);
  const barExpenseData = sortedMonths.map((m) => monthlyData[m].expense);

  // Ensure default data if empty so the charts don't look completely empty or error out
  const finalBarIncome = barIncomeData.length > 0 ? barIncomeData : [0];
  const finalBarExpense = barExpenseData.length > 0 ? barExpenseData : [0];

  // Render / Update Doughnut Chart
  useEffect(() => {
    if (!doughnutCanvasRef.current) return;

    if (doughnutChartRef.current) {
      doughnutChartRef.current.destroy();
    }

    // Default configuration for empty state to prevent visual errors
    const hasData = doughnutDataValues.length > 0;
    const chartData = {
      labels: hasData ? doughnutLabels : ['No Expenses'],
      datasets: [
        {
          data: hasData ? doughnutDataValues : [1],
          backgroundColor: hasData ? doughnutColors : [theme === 'dark' ? 'rgba(45, 48, 65, 0.4)' : 'rgba(229, 228, 235, 0.6)'],
          borderWidth: theme === 'dark' ? 2 : 1,
          borderColor: theme === 'dark' ? 'rgba(18, 20, 28, 0.9)' : '#fff',
        },
      ],
    };

    doughnutChartRef.current = new ChartJS(doughnutCanvasRef.current, {
      type: 'doughnut',
      data: chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: {
            position: 'right',
            labels: {
              color: textColor,
              font: { family: 'Inter', size: 11, weight: '500' },
              padding: 12,
              boxWidth: 12,
              boxHeight: 12,
              borderRadius: 3,
              useBorderRadius: true,
            },
          },
          tooltip: {
            enabled: hasData,
            backgroundColor: tooltipBg,
            titleColor: tooltipText,
            bodyColor: textColor,
            borderColor: tooltipBorder,
            borderWidth: 1,
            padding: 12,
            boxPadding: 6,
            usePointStyle: true,
            callbacks: {
              label: (context) => {
                const value = context.raw || 0;
                return ` ${context.label}: $${value.toFixed(2)}`;
              },
            },
          },
        },
      },
    });

    return () => {
      if (doughnutChartRef.current) {
        doughnutChartRef.current.destroy();
        doughnutChartRef.current = null;
      }
    };
  }, [transactions, theme, textColor]);

  // Render / Update Bar Chart
  useEffect(() => {
    if (!barCanvasRef.current) return;

    if (barChartRef.current) {
      barChartRef.current.destroy();
    }

    barChartRef.current = new ChartJS(barCanvasRef.current, {
      type: 'bar',
      data: {
        labels: barLabels,
        datasets: [
          {
            label: 'Income',
            data: finalBarIncome,
            backgroundColor: 'rgba(34, 197, 94, 0.85)', // Income Green
            borderRadius: 6,
            borderWidth: 0,
            barPercentage: 0.6,
            categoryPercentage: 0.5,
          },
          {
            label: 'Expense',
            data: finalBarExpense,
            backgroundColor: 'rgba(239, 68, 68, 0.85)', // Expense Red
            borderRadius: 6,
            borderWidth: 0,
            barPercentage: 0.6,
            categoryPercentage: 0.5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              color: textColor,
              font: { family: 'Inter', size: 10, weight: '500' },
            },
          },
          y: {
            grid: { color: gridColor },
            ticks: {
              color: textColor,
              font: { family: 'Inter', size: 10 },
              callback: (value) => `$${value}`,
            },
            border: { dash: [4, 4] },
          },
        },
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: {
              color: textColor,
              font: { family: 'Inter', size: 11, weight: '500' },
              boxWidth: 10,
              boxHeight: 10,
              borderRadius: 2,
              useBorderRadius: true,
            },
          },
          tooltip: {
            backgroundColor: tooltipBg,
            titleColor: tooltipText,
            bodyColor: textColor,
            borderColor: tooltipBorder,
            borderWidth: 1,
            padding: 12,
            boxPadding: 6,
            usePointStyle: true,
            callbacks: {
              label: (context) => {
                const value = context.raw || 0;
                return ` ${context.dataset.label}: $${value.toFixed(2)}`;
              },
            },
          },
        },
      },
    });

    return () => {
      if (barChartRef.current) {
        barChartRef.current.destroy();
        barChartRef.current = null;
      }
    };
  }, [transactions, theme, textColor]);

  return (
    <div className="analytics-grid">
      {/* Category Breakdown Card */}
      <div className="card">
        <h2 className="form-title" style={{ marginBottom: '14px' }}>
          <PieChart size={20} strokeWidth={2.2} className="logo-icon" />
          Expenses Category
        </h2>
        <div className="chart-wrapper">
          <canvas ref={doughnutCanvasRef} />
        </div>
      </div>

      {/* Monthly Trend Card */}
      <div className="card">
        <h2 className="form-title" style={{ marginBottom: '14px' }}>
          <BarChart3 size={20} strokeWidth={2.2} className="logo-icon" />
          Cash Flow Trend
        </h2>
        <div className="chart-wrapper">
          <canvas ref={barCanvasRef} />
        </div>
      </div>
    </div>
  );
}
