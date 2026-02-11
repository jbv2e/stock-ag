import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { MainLayout } from "@/components/layout/main-layout"
import { Dashboard } from "@/pages/dashboard"
import { StockList } from "@/pages/stock-list"
import { StockDetail } from "@/pages/stock-detail"
import { AdminDashboard } from "@/pages/admin/dashboard"
import { UserManagement } from "@/pages/admin/user-management"
import { SystemSettings } from "@/pages/admin/system-settings"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="stocks" element={<StockList />} />
          <Route path="stocks/:symbol" element={<StockDetail />} />
          <Route path="admin">
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="settings" element={<SystemSettings />} />
          </Route>
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
