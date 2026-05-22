"use client";

import Sidebar from "@/components/Sidebar";
import MainContent from "@/components/MainContent";
import InviteCreatorsModal from "@/components/InviteCreatorsModal";

export default function Page() {
  return (
    <div className="relative w-full h-full bg-white overflow-hidden">
      <div className="flex h-full">
        <Sidebar />
        <MainContent />
      </div>
      <InviteCreatorsModal />
    </div>
  );
}
