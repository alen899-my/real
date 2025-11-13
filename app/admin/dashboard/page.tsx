import Overview from "@/components/OverView"
import ChartSection from "@/components/ChartSection"
import RecentUsers from "@/components/RecentUsers"
export default function DashboardPage() {
  return (
    <div className="bg-blend-normal h-full p-2 ">
      <h1 className="text-2xl">OverView</h1>
      <Overview/>
      <ChartSection/>
      <RecentUsers/>
    </div>
  );
}
