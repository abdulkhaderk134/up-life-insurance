import { useState, ChangeEvent } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface Notice {
  id: number;
  text: string;
  time: string;
}

export default function Notice() {
  const [collapsed, setCollapsed] = useState(false);
const [menuOpen, setMenuOpen] = useState(true);

  const [newNotice, setNewNotice] = useState("");
  const [notices, setNotices] = useState<Notice[]>([
    { id: 1, text: "Policy renewal reminder sent", time: "2h ago" },
    { id: 2, text: "Scheduled downtime — Saturday 2AM–3AM", time: "1d ago" },
  ]);

  const handleAdd = () => {
    if (!newNotice.trim()) return;

    setNotices([
      { id: Date.now(), text: newNotice, time: "Just now" },
      ...notices,
    ]);

    setNewNotice("");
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


      {/* Main Panel */}
      <div className={`transition-all duration-300 ${collapsed ? "lg:pl-20" : "lg:pl-64"}`}>

        {/* Page Content */}
        <main className="p-6 space-y-8">
          <h1 className="text-3xl font-bold">Notices</h1>

          {/* Create Notice Card */}
          <Card className="glass-card max-w-3xl border border-primary/10 shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Create Notice</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <textarea
                className="border rounded w-full p-3 bg-background/50 h-28 resize-none
                focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Write your notice message..."
                value={newNotice}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  setNewNotice(e.target.value)
                }
              ></textarea>

              <Button onClick={handleAdd} className="w-full h-11 text-md">
                Post Notice
              </Button>
            </CardContent>
          </Card>

          {/* Notice List */}
          <Card className="glass-card max-w-3xl border border-primary/10 shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">All Notices</CardTitle>
            </CardHeader>

            <CardContent>
              <ul className="space-y-3 mt-3">
                {notices.map((n) => (
                  <li
                    key={n.id}
                    className="border rounded-xl bg-background/40 backdrop-blur-sm
                    p-4 shadow-sm flex justify-between"
                  >
                    <span className="text-sm">{n.text}</span>
                    <small className="text-primary font-medium">{n.time}</small>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
