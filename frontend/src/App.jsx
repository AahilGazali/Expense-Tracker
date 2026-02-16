import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [expenses, setExpenses] = useState([])
  const [categories, setCategories] = useState([
    { id: 'food', name: 'Food & Dining', icon: '🍔', color: '#ef4444', budget: 0 },
    { id: 'transport', name: 'Transport', icon: '🚗', color: '#3b82f6', budget: 0 },
    { id: 'shopping', name: 'Shopping', icon: '🛍️', color: '#8b5cf6', budget: 0 },
    { id: 'bills', name: 'Bills & Utilities', icon: '💡', color: '#f59e0b', budget: 0 },
    { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#ec4899', budget: 0 },
    { id: 'health', name: 'Health & Fitness', icon: '💊', color: '#10b981', budget: 0 },
    { id: 'education', name: 'Education', icon: '📚', color: '#06b6d4', budget: 0 },
    { id: 'other', name: 'Other', icon: '📦', color: '#64748b', budget: 0 },
  ])
  const [showAddModal, setShowAddModal] = useState(false)
  const [showBudgetModal, setShowBudgetModal] = useState(false)
  const [viewMode, setViewMode] = useState('overview') // overview, expenses, budgets, analytics
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  const [searchQuery, setSearchQuery] = useState('')
  const [darkMode, setDarkMode] = useState(false)
  
  // Form states
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    category: 'food',
    date: new Date().toISOString().split('T')[0],
  })

  // Load data from localStorage
  useEffect(() => {
    const savedExpenses = localStorage.getItem('expenses')
    const savedCategories = localStorage.getItem('categories')
    const savedDarkMode = localStorage.getItem('darkMode')
    
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses))
    if (savedCategories) setCategories(JSON.parse(savedCategories))
    if (savedDarkMode) setDarkMode(JSON.parse(savedDarkMode))
  }, [])

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
    localStorage.setItem('categories', JSON.stringify(categories))
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [expenses, categories, darkMode])

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark-mode')
    } else {
      document.documentElement.classList.remove('dark-mode')
    }
  }, [darkMode])

  const addExpense = () => {
    if (!formData.amount || !formData.description) return

    const expense = {
      id: Date.now(),
      amount: parseFloat(formData.amount),
      description: formData.description.trim(),
      category: formData.category,
      date: formData.date,
      createdAt: new Date().toISOString(),
    }

    setExpenses([expense, ...expenses])
    setFormData({
      amount: '',
      description: '',
      category: 'food',
      date: new Date().toISOString().split('T')[0],
    })
    setShowAddModal(false)
  }

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id))
  }

  const updateBudget = (categoryId, budget) => {
    setCategories(
      categories.map((cat) =>
        cat.id === categoryId ? { ...cat, budget: parseFloat(budget) || 0 } : cat
      )
    )
  }

  const getFilteredExpenses = () => {
    let filtered = expenses

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((e) => e.category === selectedCategory)
    }

    // Filter by month/year
    filtered = filtered.filter((e) => {
      const expenseDate = new Date(e.date)
      return (
        expenseDate.getMonth() === selectedMonth &&
        expenseDate.getFullYear() === selectedYear
      )
    })

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter((e) =>
        e.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    return filtered
  }

  const getTotalExpenses = () => {
    return getFilteredExpenses().reduce((sum, e) => sum + e.amount, 0)
  }

  const getCategoryTotal = (categoryId) => {
    return getFilteredExpenses()
      .filter((e) => e.category === categoryId)
      .reduce((sum, e) => sum + e.amount, 0)
  }

  const getCategorySpending = () => {
    return categories.map((cat) => ({
      ...cat,
      total: getCategoryTotal(cat.id),
      percentage: getTotalExpenses() > 0 
        ? (getCategoryTotal(cat.id) / getTotalExpenses()) * 100 
        : 0,
      budgetUsed: cat.budget > 0 ? (getCategoryTotal(cat.id) / cat.budget) * 100 : 0,
    }))
  }

  const getMonthlyData = () => {
    const months = []
    const currentDate = new Date()
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1)
      const monthExpenses = expenses.filter((e) => {
        const expenseDate = new Date(e.date)
        return (
          expenseDate.getMonth() === date.getMonth() &&
          expenseDate.getFullYear() === date.getFullYear()
        )
      })
      
      months.push({
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        total: monthExpenses.reduce((sum, e) => sum + e.amount, 0),
      })
    }
    
    return months
  }

  const getTopExpenses = () => {
    return [...getFilteredExpenses()]
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5)
  }

  const exportData = () => {
    const data = getFilteredExpenses().map((e) => {
      const category = categories.find((c) => c.id === e.category)
      return {
        Date: e.date,
        Description: e.description,
        Category: category?.name || e.category,
        Amount: e.amount,
      }
    })

    const csv = [
      Object.keys(data[0] || {}).join(','),
      ...data.map((row) => Object.values(row).join(',')),
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `expenses-${selectedMonth + 1}-${selectedYear}.csv`
    a.click()
  }

  const filteredExpenses = getFilteredExpenses()
  const categorySpending = getCategorySpending()
  const monthlyData = getMonthlyData()
  const topExpenses = getTopExpenses()
  const totalExpenses = getTotalExpenses()
  const totalBudget = categories.reduce((sum, cat) => sum + cat.budget, 0)
  const remainingBudget = totalBudget - totalExpenses

  const maxMonthlyTotal = Math.max(...monthlyData.map((m) => m.total), 1)

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <div className="background-animation"></div>
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-top">
            <div className="header-title-section">
              <h1 className="header-title">
                <span className="title-icon">💰</span>
                Expense Tracker
              </h1>
              <p className="subtitle">Track your spending, master your budget</p>
            </div>
            <button
              className="dark-mode-toggle"
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>

          {/* Quick Stats */}
          <div className="quick-stats">
            <div className="stat-card primary">
              <div className="stat-icon">💸</div>
              <div className="stat-content">
                <div className="stat-label">Total Spent</div>
                <div className="stat-value">${totalExpenses.toFixed(2)}</div>
              </div>
            </div>
            <div className="stat-card success">
              <div className="stat-icon">🎯</div>
              <div className="stat-content">
                <div className="stat-label">Budget Remaining</div>
                <div className="stat-value">${remainingBudget.toFixed(2)}</div>
              </div>
            </div>
            <div className="stat-card info">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <div className="stat-label">Transactions</div>
                <div className="stat-value">{filteredExpenses.length}</div>
              </div>
            </div>
            <div className="stat-card warning">
              <div className="stat-icon">📈</div>
              <div className="stat-content">
                <div className="stat-label">Avg. Daily</div>
                <div className="stat-value">
                  ${(totalExpenses / new Date(selectedYear, selectedMonth + 1, 0).getDate()).toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="nav-tabs">
          <button
            className={`nav-tab ${viewMode === 'overview' ? 'active' : ''}`}
            onClick={() => setViewMode('overview')}
          >
            <span>📊</span> Overview
          </button>
          <button
            className={`nav-tab ${viewMode === 'expenses' ? 'active' : ''}`}
            onClick={() => setViewMode('expenses')}
          >
            <span>📝</span> Expenses
          </button>
          <button
            className={`nav-tab ${viewMode === 'budgets' ? 'active' : ''}`}
            onClick={() => setViewMode('budgets')}
          >
            <span>🎯</span> Budgets
          </button>
          <button
            className={`nav-tab ${viewMode === 'analytics' ? 'active' : ''}`}
            onClick={() => setViewMode('analytics')}
          >
            <span>📈</span> Analytics
          </button>
        </nav>

        {/* Controls */}
        <div className="controls-bar">
          <div className="controls-left">
            <select
              className="filter-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
            <select
              className="filter-select"
              value={`${selectedYear}-${selectedMonth}`}
              onChange={(e) => {
                const [year, month] = e.target.value.split('-')
                setSelectedYear(parseInt(year))
                setSelectedMonth(parseInt(month))
              }}
            >
              {Array.from({ length: 12 }, (_, i) => {
                const date = new Date(selectedYear, i, 1)
                return (
                  <option key={i} value={`${selectedYear}-${i}`}>
                    {date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </option>
                )
              })}
            </select>
          </div>
          <div className="controls-right">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search expenses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            <button className="export-btn" onClick={exportData}>
              <span>📥</span> Export
            </button>
            <button
              className="add-expense-btn"
              onClick={() => setShowAddModal(true)}
            >
              <span>+</span> Add Expense
            </button>
          </div>
        </div>

        {/* Main Content */}
        <main className="main-content">
          {viewMode === 'overview' && (
            <div className="overview-grid">
              {/* Category Breakdown */}
              <div className="card category-breakdown">
                <h2 className="card-title">Category Breakdown</h2>
                <div className="category-list">
                  {categorySpending
                    .filter((cat) => cat.total > 0)
                    .sort((a, b) => b.total - a.total)
                    .map((cat) => (
                      <div key={cat.id} className="category-item">
                        <div className="category-header">
                          <div className="category-info">
                            <span className="category-icon">{cat.icon}</span>
                            <span className="category-name">{cat.name}</span>
                          </div>
                          <div className="category-amount">
                            ${cat.total.toFixed(2)}
                            <span className="category-percentage">
                              ({cat.percentage.toFixed(1)}%)
                            </span>
                          </div>
                        </div>
                        <div className="category-bar">
                          <div
                            className="category-bar-fill"
                            style={{
                              width: `${cat.percentage}%`,
                              background: cat.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Monthly Chart */}
              <div className="card monthly-chart">
                <h2 className="card-title">6-Month Trend</h2>
                <div className="chart-container">
                  <div className="chart-bars">
                    {monthlyData.map((month, idx) => (
                      <div key={idx} className="chart-bar-wrapper">
                        <div className="chart-bar-container">
                          <div
                            className="chart-bar"
                            style={{
                              height: `${(month.total / maxMonthlyTotal) * 100}%`,
                              background: `linear-gradient(180deg, #667eea 0%, #764ba2 100%)`,
                            }}
                            title={`$${month.total.toFixed(2)}`}
                          />
                        </div>
                        <div className="chart-label">{month.month}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Top Expenses */}
              <div className="card top-expenses">
                <h2 className="card-title">Top Expenses</h2>
                <div className="expense-list">
                  {topExpenses.length > 0 ? (
                    topExpenses.map((expense) => {
                      const category = categories.find((c) => c.id === expense.category)
                      return (
                        <div key={expense.id} className="expense-item">
                          <div className="expense-icon">{category?.icon || '📦'}</div>
                          <div className="expense-details">
                            <div className="expense-description">{expense.description}</div>
                            <div className="expense-meta">
                              {category?.name} • {new Date(expense.date).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="expense-amount">${expense.amount.toFixed(2)}</div>
                        </div>
                      )
                    })
                  ) : (
                    <div className="empty-state-small">No expenses yet</div>
                  )}
                </div>
              </div>

              {/* Budget Status */}
              <div className="card budget-status">
                <h2 className="card-title">Budget Status</h2>
                <div className="budget-list">
                  {categories
                    .filter((cat) => cat.budget > 0)
                    .map((cat) => {
                      const spent = getCategoryTotal(cat.id)
                      const percentage = (spent / cat.budget) * 100
                      const isOverBudget = spent > cat.budget
                      
                      return (
                        <div key={cat.id} className="budget-item">
                          <div className="budget-header">
                            <div className="budget-info">
                              <span className="budget-icon">{cat.icon}</span>
                              <span className="budget-name">{cat.name}</span>
                            </div>
                            <div className={`budget-status-badge ${isOverBudget ? 'over' : 'ok'}`}>
                              {isOverBudget ? '⚠️ Over' : '✓ OK'}
                            </div>
                          </div>
                          <div className="budget-amounts">
                            <span>${spent.toFixed(2)}</span>
                            <span className="budget-separator">/</span>
                            <span>${cat.budget.toFixed(2)}</span>
                          </div>
                          <div className="budget-bar">
                            <div
                              className={`budget-bar-fill ${isOverBudget ? 'over' : ''}`}
                              style={{
                                width: `${Math.min(percentage, 100)}%`,
                                background: isOverBudget
                                  ? 'linear-gradient(90deg, #ef4444 0%, #dc2626 100%)'
                                  : `linear-gradient(90deg, ${cat.color} 0%, ${cat.color}dd 100%)`,
                              }}
                            />
                            {percentage > 100 && (
                              <div
                                className="budget-bar-over"
                                style={{
                                  width: `${((percentage - 100) / percentage) * 100}%`,
                                }}
                              />
                            )}
                          </div>
                          <div className="budget-percentage">{percentage.toFixed(1)}%</div>
                        </div>
                      )
                    })}
                  {categories.filter((cat) => cat.budget > 0).length === 0 && (
                    <div className="empty-state-small">
                      <p>No budgets set</p>
                      <button
                        className="set-budget-btn"
                        onClick={() => setShowBudgetModal(true)}
                      >
                        Set Budgets
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {viewMode === 'expenses' && (
            <div className="expenses-view">
              <div className="card">
                <h2 className="card-title">All Expenses</h2>
                {filteredExpenses.length > 0 ? (
                  <div className="expenses-table">
                    {filteredExpenses.map((expense) => {
                      const category = categories.find((c) => c.id === expense.category)
                      return (
                        <div key={expense.id} className="expense-row">
                          <div className="expense-row-icon">{category?.icon || '📦'}</div>
                          <div className="expense-row-details">
                            <div className="expense-row-description">{expense.description}</div>
                            <div className="expense-row-meta">
                              {category?.name} • {new Date(expense.date).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="expense-row-amount">${expense.amount.toFixed(2)}</div>
                          <button
                            className="expense-row-delete"
                            onClick={() => deleteExpense(expense.id)}
                          >
                            🗑️
                          </button>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">📝</div>
                    <h3>No expenses found</h3>
                    <p>Add your first expense to get started!</p>
                    <button
                      className="empty-action-btn"
                      onClick={() => setShowAddModal(true)}
                    >
                      Add Expense
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {viewMode === 'budgets' && (
            <div className="budgets-view">
              <div className="card">
                <div className="card-header">
                  <h2 className="card-title">Manage Budgets</h2>
                  <button
                    className="manage-budgets-btn"
                    onClick={() => setShowBudgetModal(true)}
                  >
                    Edit Budgets
                  </button>
                </div>
                <div className="budgets-grid">
                  {categories.map((cat) => {
                    const spent = getCategoryTotal(cat.id)
                    const percentage = cat.budget > 0 ? (spent / cat.budget) * 100 : 0
                    const isOverBudget = spent > cat.budget

                    return (
                      <div key={cat.id} className="budget-card">
                        <div className="budget-card-header">
                          <div className="budget-card-icon">{cat.icon}</div>
                          <div className="budget-card-info">
                            <div className="budget-card-name">{cat.name}</div>
                            <div className="budget-card-amount">
                              ${spent.toFixed(2)} / ${cat.budget.toFixed(2)}
                            </div>
                          </div>
                        </div>
                        <div className="budget-card-bar">
                          <div
                            className={`budget-card-fill ${isOverBudget ? 'over' : ''}`}
                            style={{
                              width: `${Math.min(percentage, 100)}%`,
                              background: isOverBudget
                                ? 'linear-gradient(90deg, #ef4444 0%, #dc2626 100%)'
                                : `linear-gradient(90deg, ${cat.color} 0%, ${cat.color}dd 100%)`,
                            }}
                          />
                        </div>
                        <div className={`budget-card-status ${isOverBudget ? 'over' : ''}`}>
                          {cat.budget > 0 ? (
                            <>
                              {percentage.toFixed(1)}% used
                              {isOverBudget && <span className="over-indicator">⚠️ Over budget!</span>}
                            </>
                          ) : (
                            <span className="no-budget">No budget set</span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {viewMode === 'analytics' && (
            <div className="analytics-view">
              <div className="analytics-grid">
                <div className="card analytics-card">
                  <h2 className="card-title">Spending by Category</h2>
                  <div className="pie-chart-container">
                    {categorySpending
                      .filter((cat) => cat.total > 0)
                      .map((cat, idx, arr) => {
                        const total = arr.reduce((sum, c) => sum + c.total, 0)
                        const angle = (cat.total / total) * 360
                        const prevAngle = arr
                          .slice(0, idx)
                          .reduce((sum, c) => sum + (c.total / total) * 360, 0)
                        
                        return (
                          <div
                            key={cat.id}
                            className="pie-segment"
                            style={{
                              background: `conic-gradient(from ${prevAngle}deg, ${cat.color} 0deg, ${cat.color} ${angle}deg, transparent ${angle}deg)`,
                            }}
                          />
                        )
                      })}
                    <div className="pie-center">
                      <div className="pie-total">${totalExpenses.toFixed(2)}</div>
                      <div className="pie-label">Total</div>
                    </div>
                  </div>
                  <div className="pie-legend">
                    {categorySpending
                      .filter((cat) => cat.total > 0)
                      .sort((a, b) => b.total - a.total)
                      .map((cat) => (
                        <div key={cat.id} className="legend-item">
                          <div
                            className="legend-color"
                            style={{ background: cat.color }}
                          />
                          <span className="legend-label">{cat.name}</span>
                          <span className="legend-value">${cat.total.toFixed(2)}</span>
                        </div>
                      ))}
                  </div>
                </div>

                <div className="card analytics-card">
                  <h2 className="card-title">Monthly Comparison</h2>
                  <div className="comparison-chart">
                    {monthlyData.map((month, idx) => (
                      <div key={idx} className="comparison-bar-wrapper">
                        <div className="comparison-bar-container">
                          <div
                            className="comparison-bar"
                            style={{
                              height: `${(month.total / maxMonthlyTotal) * 100}%`,
                            }}
                          />
                          <div className="comparison-value">${month.total.toFixed(2)}</div>
                        </div>
                        <div className="comparison-label">{month.month}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Add Expense Modal */}
        {showAddModal && (
          <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Add New Expense</h2>
                <button
                  className="modal-close"
                  onClick={() => setShowAddModal(false)}
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label>Amount</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <input
                    type="text"
                    placeholder="What did you spend on?"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <div className="category-select-grid">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        className={`category-select-btn ${
                          formData.category === cat.id ? 'active' : ''
                        }`}
                        onClick={() =>
                          setFormData({ ...formData, category: cat.id })
                        }
                        style={{
                          borderColor: cat.color,
                          background:
                            formData.category === cat.id
                              ? `${cat.color}20`
                              : 'transparent',
                        }}
                      >
                        <span>{cat.icon}</span>
                        <span>{cat.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="form-input"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="modal-cancel"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button className="modal-submit" onClick={addExpense}>
                  Add Expense
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Budget Modal */}
        {showBudgetModal && (
          <div className="modal-overlay" onClick={() => setShowBudgetModal(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Set Budgets</h2>
                <button
                  className="modal-close"
                  onClick={() => setShowBudgetModal(false)}
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                {categories.map((cat) => (
                  <div key={cat.id} className="budget-form-item">
                    <div className="budget-form-label">
                      <span className="budget-form-icon">{cat.icon}</span>
                      <span>{cat.name}</span>
                    </div>
                    <div className="budget-form-input-wrapper">
                      <span className="budget-form-currency">$</span>
                      <input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={cat.budget || ''}
                        onChange={(e) => updateBudget(cat.id, e.target.value)}
                        className="budget-form-input"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="modal-footer">
                <button
                  className="modal-submit"
                  onClick={() => setShowBudgetModal(false)}
                >
                  Save Budgets
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
