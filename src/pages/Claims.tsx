import { useState, ChangeEvent } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface Claim {
  id: number;
  customer: string;
  policy: string;
  amount: number;
  status: "Pending" | "Approved" | "Rejected";
}

interface SearchFilters {
  claimId: string;
  customer: string;
  status: string;
}

export default function Claims() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const [search, setSearch] = useState<SearchFilters>({
    claimId: "",
    customer: "",
    status: "",
  });

  const claims: Claim[] = [
    { id: 501, customer: "Akhil", policy: "Car Shield", amount: 15000, status: "Pending" },
    { id: 502, customer: "Sita", policy: "Health Plus", amount: 32000, status: "Approved" },
  ];

  const filtered = claims.filter((c) =>
    (search.claimId === "" || c.id.toString().includes(search.claimId)) &&
    (search.customer === "" || c.customer.toLowerCase().includes(search.customer.toLowerCase())) &&
    (search.status === "" || c.status === search.status)
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setSearch({ ...search, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar 
  isOpen={menuOpen} 
  onClose={() => setMenuOpen(false)} 
  collapsed={collapsed} 
  setCollapsed={setCollapsed}
/>


      {/* Admin Panel Layout */}
      <div className={`transition-all duration-300 ${collapsed ? "lg:pl-20" : "lg:pl-64"}`}>


        {/* Content */}
        <main className="p-6 space-y-6">
          <h1 className="text-3xl font-bold">Insurance Claims</h1>

          {/* Filters */}
          <Card className="glass-card border border-primary/10 shadow">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Search Filters</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  name="claimId"
                  placeholder="Claim ID"
                  className="border p-2 rounded"
                  onChange={handleChange}
                />

                <input
                  name="customer"
                  placeholder="Customer Name"
                  className="border p-2 rounded"
                  onChange={handleChange}
                />

                <select
                  name="status"
                  className="border p-2 rounded"
                  onChange={handleChange}
                >
                  <option value="">Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Table */}
          <Card className="glass-card border border-primary/10 shadow">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Claim List</CardTitle>
            </CardHeader>

            <CardContent>
              <table className="w-full border mt-3">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border p-2">Claim ID</th>
                    <th className="border p-2">Customer</th>
                    <th className="border p-2">Policy</th>
                    <th className="border p-2">Amount</th>
                    <th className="border p-2">Status</th>
                    <th className="border p-2 text-center">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filtered.map((c) => (
                    <tr key={c.id} className="border-b hover:bg-muted/30">
                      <td className="p-2">{c.id}</td>
                      <td className="p-2">{c.customer}</td>
                      <td className="p-2">{c.policy}</td>
                      <td className="p-2">₹{c.amount}</td>
                      <td className="p-2">{c.status}</td>

                      <td className="p-2 text-center">
                        <Button size="sm" className="px-3">
                          View
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
