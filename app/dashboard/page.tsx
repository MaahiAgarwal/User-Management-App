import type { Metadata } from "next";
import DashboardPage from "./dashboard.page";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Live overview of total, active, and inactive team accounts and role distribution.",
};

export default DashboardPage;
