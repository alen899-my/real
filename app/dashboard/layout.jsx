import Sidebar from "../components/sidebar";
import WelcomeBar from "../components/welcome-bar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-neutral-950 text-gray-100">
      <Sidebar />

      <main className="flex-1">
        <WelcomeBar />
        {children}
      </main>
    </div>
  );
}
