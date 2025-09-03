import { useState } from "react";
import { Table, Button, Form, ProgressBar, Card, Modal } from "react-bootstrap";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Budget() {
  const [budget, setBudget] = useState(null);
  const [expenses, setExpenses] = useState([]);

  const [categoryType, setCategoryType] = useState("");
  const [customCategory, setCustomCategory] = useState("");

  // For editing budget
  const [showEdit, setShowEdit] = useState(false);
  const [newBudget, setNewBudget] = useState("");

  const predefinedCategories = ["Decoration", "Makeup", "DJ", "Food", "Photography"];

  const handleSetBudget = (e) => {
    e.preventDefault();
    const form = e.target;
    const enteredBudget = Number(form.budget.value);
    if (enteredBudget <= 0) return alert("Enter a valid budget!");
    setBudget(enteredBudget);
    form.reset();
  };

  // 🔹 Update existing budget
  const handleUpdateBudget = (e) => {
    e.preventDefault();
    if (!newBudget || newBudget <= 0) return alert("Enter a valid budget!");
    setBudget(Number(newBudget));
    setShowEdit(false);
    setNewBudget("");
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    const form = e.target;
    const category =
      categoryType === "custom" ? customCategory : categoryType;

    if (!category) return alert("Please select or enter a category!");

    const newExpense = {
      id: Date.now(),
      category,
      amount: Number(form.amount.value),
    };

    setExpenses([...expenses, newExpense]);
    setCategoryType("");
    setCustomCategory("");
    form.reset();
  };

  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = budget ? budget - totalSpent : 0;
  const usagePercent = budget ? Math.min(Math.round((totalSpent / budget) * 100), 100) : 0;

  const categoryData = expenses.reduce((acc, exp) => {
    const found = acc.find((item) => item.category === exp.category);
    if (found) {
      found.amount += exp.amount;
    } else {
      acc.push({ category: exp.category, amount: exp.amount });
    }
    return acc;
  }, []);

  const COLORS = ["#FF6384", "#36A2EB", "#FFCE56", "#8BC34A", "#FF9800", "#9C27B0"];

  return (
    <div className="container-fluid" style={{ background: "#fffaf0", minHeight: "85vh" }}>
      <div className="container py-4">
        <h2
          className="mb-4 text-center"
          style={{ fontFamily: "Great Vibes", color: "#e61d59ff" }}
        >
          Wedding Budget
        </h2>

        {/* Step 1: Set budget */}
        {!budget && (
          <Card className="p-4 shadow-sm mb-4">
            <h4>Set Your Total Budget</h4>
            <Form onSubmit={handleSetBudget}>
              <Form.Group className="mb-3">
                <Form.Label>Total Budget</Form.Label>
                <Form.Control
                  name="budget"
                  type="number"
                  required
                  placeholder="Enter your total budget"
                />
              </Form.Group>
              <Button type="submit" variant="success">
                Save Budget
              </Button>
            </Form>
          </Card>
        )}

        {/* Step 2: Manage budget + expenses */}
        {budget && (
          <>
            {/* 🔹 Budget Usage with Edit button */}
            <Card className="p-4 shadow-sm mb-4">
              <div className="d-flex justify-content-between align-items-center">
                <h5>Budget Usage</h5>
                <Button
                  size="sm"
                  variant="outline-primary"
                  onClick={() => setShowEdit(true)}
                >
                  Edit Budget
                </Button>
              </div>
              <ProgressBar
                now={usagePercent}
                label={`${usagePercent}%`}
                variant={usagePercent > 80 ? "danger" : "warning"}
                style={{ height: "25px", borderRadius: "10px" }}
              />
              <div className="mt-2">
                <strong>Total Budget:</strong> ₹{budget} <br />
                <strong>Total Spent:</strong> ₹{totalSpent} <br />
                <strong>Remaining:</strong> ₹{remaining}
              </div>
            </Card>

            {/* Expenses Form */}
            <Card className="p-4 shadow-sm mb-4">
              <h4>Add Expense</h4>
              <Form onSubmit={handleAddExpense}>
                <Form.Group className="mb-2">
                  <Form.Label>Category</Form.Label>
                  <Form.Select
                    value={categoryType}
                    onChange={(e) => setCategoryType(e.target.value)}
                    required
                  >
                    <option value="">Select Category</option>
                    {predefinedCategories.map((cat, idx) => (
                      <option key={idx} value={cat}>
                        {cat}
                      </option>
                    ))}
                    <option value="custom">Custom</option>
                  </Form.Select>
                </Form.Group>

                {categoryType === "custom" && (
                  <Form.Group className="mb-2">
                    <Form.Label>Custom Category</Form.Label>
                    <Form.Control
                      type="text"
                      value={customCategory}
                      onChange={(e) => setCustomCategory(e.target.value)}
                      placeholder="Enter custom category"
                      required
                    />
                  </Form.Group>
                )}

                <Form.Group className="mb-2">
                  <Form.Label>Amount</Form.Label>
                  <Form.Control
                    name="amount"
                    type="number"
                    required
                    placeholder="Enter amount"
                  />
                </Form.Group>

                <Button type="submit" variant="primary">
                  Add Expense
                </Button>
              </Form>
            </Card>

            {/* Expenses Table */}
            <Card className="p-4 shadow-sm mb-4">
              <h4>Expenses List</h4>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Spent</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((exp) => (
                    <tr key={exp.id}>
                      <td>{exp.category}</td>
                      <td>₹{exp.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card>

            {/* Pie Chart */}
            <Card className="p-4 shadow-sm">
              <h5 className="text-center mb-3">Expense Breakdown</h5>
              <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      dataKey="amount"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {categoryData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </>
        )}

        {/* 🔹 Edit Budget Modal */}
        <Modal show={showEdit} onHide={() => setShowEdit(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Edit Total Budget</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form onSubmit={handleUpdateBudget}>
              <Form.Group>
                <Form.Label>New Budget</Form.Label>
                <Form.Control
                  type="number"
                  value={newBudget}
                  onChange={(e) => setNewBudget(e.target.value)}
                  placeholder="Enter new total budget"
                  required
                />
              </Form.Group>
              <div className="d-flex justify-content-end mt-3">
                <Button variant="secondary" onClick={() => setShowEdit(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="ms-2" variant="primary">
                  Save
                </Button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>
      </div>
    </div>
  );
}
