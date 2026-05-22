export default function MainContent() {
  return (
    <div className="flex-1 h-full bg-white overflow-hidden">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="px-5 pt-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 h-5">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M10 4L6 8L10 12"
                stroke="#717171"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-sm font-normal text-[#717171] tracking-[-0.15px]">
              Campaigns
            </span>
          </div>

          {/* Title row */}
          <div className="flex items-center justify-between mt-3 h-10">
            <div className="flex items-center gap-4">
              <h1 className="text-lg font-semibold text-[#222] tracking-[0.07px]">
                Pikora Instant Bone Broth Collection
              </h1>
              <div className="flex items-center gap-1.5 h-5 pl-2 pr-2.5 bg-[#fff0ce] rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-[#a85321]" />
                <span className="text-xs font-medium text-[#a85321]">
                  Recruiting
                </span>
              </div>
            </div>
            <button className="flex items-center gap-2 h-10 px-[25px] bg-white border border-[#ececec] rounded-xl">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M5.33 2H9.33L13.33 6V12.67C13.33 13.4 12.73 14 12 14H5.33C4.6 14 4 13.4 4 12.67V3.33C4 2.6 4.6 2 5.33 2Z"
                  stroke="#1a1a1a"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.33 2V6H13.33"
                  stroke="#1a1a1a"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-sm font-medium text-[#1a1a1a]">
                Campaign Details
              </span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-5 mt-3">
          <div className="flex items-end border-b border-[#e8e8e8]">
            <button className="h-10 border-b-2 border-[#111] px-0 mr-2">
              <span className="text-base font-semibold text-[#111]">
                Dashboard
              </span>
            </button>
            <button className="h-10 border-b-2 border-transparent px-0 ml-2">
              <span className="text-base font-semibold text-[#717171]">
                Content
              </span>
            </button>
          </div>
        </div>

        {/* Empty state */}
        <div className="flex-1 flex flex-col items-center justify-center gap-6">
          <div className="w-20 h-20 rounded-full bg-[#f4f4f5] border-4 border-white shadow-[0px_0px_0px_1px_rgba(231,226,219,0.55)] flex items-center justify-center overflow-hidden">
            <div className="w-[76px] h-[76px] rounded-full bg-[#e8e8e8] blur-[3px]" />
          </div>
          <div className="flex flex-col items-center gap-3">
            <p className="text-lg font-semibold text-[#1c1c1c] tracking-[0.07px] text-center">
              We Found{" "}
              <span className="font-bold text-[#7a5cfa]">1 creators</span> who
              are a great fit
            </p>
            <p className="text-base text-[#6f6f6f] text-center max-w-[370px] leading-[1.28]">
              Review each profile and add the ones you&apos;d like to invite to
              your campaign.
            </p>
          </div>
          <button className="h-12 px-8 bg-[#7a5cfa] rounded-[44px] text-white text-lg font-semibold">
            Review Creators
          </button>
        </div>
      </div>
    </div>
  );
}
