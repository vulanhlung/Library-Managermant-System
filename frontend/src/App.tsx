import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { PermissionGuard } from "./components/PermissionGuard";
import Home from "./pages/Home";
import Login from "./pages/Login";
import AdminLayout from "./layouts/AdminLayout";
import ReaderLayout from "./layouts/ReaderLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import BooksPage from "./pages/admin/Books";
import ReaderDashboard from "./pages/reader/Dashboard";
import BorrowedBooks from "./pages/reader/BorrowedBooks";
import Reservations from "./pages/reader/Reservations";
import History from "./pages/reader/History";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            
            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin', 'librarian']}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="books" element={<BooksPage />} />
              <Route 
                path="borrow" 
                element={
                  <PermissionGuard permission="manage_borrow">
                    <div className="text-center py-12 text-muted-foreground">Borrow/Return page coming soon</div>
                  </PermissionGuard>
                } 
              />
              <Route 
                path="users" 
                element={
                  <PermissionGuard permission="manage_users">
                    <div className="text-center py-12 text-muted-foreground">Users management coming soon</div>
                  </PermissionGuard>
                } 
              />
              <Route 
                path="reservations" 
                element={
                  <PermissionGuard permission="manage_reservations">
                    <div className="text-center py-12 text-muted-foreground">Reservations page coming soon</div>
                  </PermissionGuard>
                } 
              />
              <Route 
                path="reviews" 
                element={
                  <PermissionGuard permission="manage_reviews">
                    <div className="text-center py-12 text-muted-foreground">Reviews page coming soon</div>
                  </PermissionGuard>
                } 
              />
              <Route 
                path="notifications" 
                element={
                  <PermissionGuard permission="manage_notifications">
                    <div className="text-center py-12 text-muted-foreground">Notifications page coming soon</div>
                  </PermissionGuard>
                } 
              />
              <Route 
                path="settings" 
                element={
                  <PermissionGuard permission="manage_settings">
                    <div className="text-center py-12 text-muted-foreground">Settings page coming soon</div>
                  </PermissionGuard>
                } 
              />
            </Route>

            {/* Reader Routes */}
            <Route
              path="/reader"
              element={
                <ProtectedRoute allowedRoles={['reader']}>
                  <ReaderLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/reader/dashboard" replace />} />
              <Route path="dashboard" element={<ReaderDashboard />} />
              <Route path="borrowed" element={<BorrowedBooks />} />
              <Route path="reservations" element={<Reservations />} />
              <Route path="history" element={<History />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
