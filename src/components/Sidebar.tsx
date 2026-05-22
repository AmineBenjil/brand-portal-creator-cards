export default function Sidebar() {
  return (
    <div className="w-[220px] h-full shrink-0 border-r border-[#ebebeb] bg-gradient-to-b from-white to-[#fdfcfb]">
      <div className="relative h-full">
        {/* Logo */}
        <div className="flex items-center h-[56px] pl-5 mt-3">
          <img
            src="/assets/benable-logo.png"
            alt="Benable"
            className="h-8 w-[120px] object-cover"
          />
        </div>

        {/* Navigation */}
        <div className="flex flex-col gap-2 pl-3 pt-1 mt-2">
          <p className="pl-3 text-[10px] font-semibold uppercase tracking-[0.8px] text-[#6b7280]/60 leading-4">
            Platform
          </p>

          {/* Campaigns - Active */}
          <div className="flex items-center gap-3 px-3 h-[37px] bg-[#f5f3ff] rounded-[10px] w-[195px] shadow-[0px_1px_1px_rgba(0,0,0,0.04)]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M2.5 4.5C2.5 3.39543 3.39543 2.5 4.5 2.5H11.5C12.6046 2.5 13.5 3.39543 13.5 4.5V11.5C13.5 12.6046 12.6046 13.5 11.5 13.5H4.5C3.39543 13.5 2.5 12.6046 2.5 11.5V4.5Z"
                stroke="#7a5cfa"
                strokeWidth="1.2"
              />
              <path d="M2.5 6H13.5" stroke="#7a5cfa" strokeWidth="1.2" />
              <path d="M6 2.5V6" stroke="#7a5cfa" strokeWidth="1.2" />
            </svg>
            <span className="text-[13px] font-medium text-[#7a5cfa] leading-[21px]">
              Campaigns
            </span>
          </div>

          {/* Push Alerts */}
          <div className="flex items-center gap-3 px-3 h-[37px] rounded-[10px] w-[195px] overflow-hidden">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 5.33C4 3.12 5.79 1.33 8 1.33C10.21 1.33 12 3.12 12 5.33V8L13.33 10.67H2.67L4 8V5.33Z"
                stroke="#6b7280"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6 12.67C6.33 13.4 7.1 14 8 14C8.9 14 9.67 13.4 10 12.67"
                stroke="#6b7280"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[13px] font-medium text-[#6b7280] leading-[21px]">
              Push Alerts
            </span>
            <span className="ml-auto bg-[#f5f5f3] rounded-full px-1.5 py-0.5 text-[10px] font-medium text-[#6b7280]/60 tracking-[0.1px] leading-[10px]">
              Soon
            </span>
          </div>

          {/* Brand Intelligence */}
          <div className="flex items-center gap-3 px-3 h-[37px] rounded-[10px] w-[195px] overflow-hidden">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle
                cx="8"
                cy="8"
                r="6.5"
                stroke="#6b7280"
                strokeWidth="1.2"
              />
              <path
                d="M8 4.5V8L10.5 10.5"
                stroke="#6b7280"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[13px] font-medium text-[#6b7280] leading-[21px] whitespace-nowrap overflow-hidden">
              Brand Intelligence
            </span>
            <span className="ml-auto bg-[#f5f5f3] rounded-full px-1.5 py-0.5 text-[10px] font-medium text-[#6b7280]/60 tracking-[0.1px] leading-[10px]">
              Soon
            </span>
          </div>

          {/* UGC Studio */}
          <div className="flex items-center gap-3 px-3 h-[37px] rounded-[10px] w-[195px] overflow-hidden">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect
                x="1.33"
                y="1.33"
                width="13.33"
                height="13.33"
                rx="2"
                stroke="#6b7280"
                strokeWidth="1.2"
              />
              <path
                d="M1.33 10.67L4.67 7.33L8 10.67L10.67 8L14.67 12"
                stroke="#6b7280"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[13px] font-medium text-[#6b7280] leading-[21px]">
              UGC Studio
            </span>
            <span className="ml-auto bg-[#f5f5f3] rounded-full px-1.5 py-0.5 text-[10px] font-medium text-[#6b7280]/60 tracking-[0.1px] leading-[10px]">
              Soon
            </span>
          </div>
        </div>

        {/* Bottom user section */}
        <div className="absolute bottom-0 left-0 w-full">
          <div className="mx-5 border-t border-[#ebebeb]" />
          <div className="flex items-center gap-2.5 pl-6 h-[44px] mt-3 mb-5">
            <div className="w-7 h-7 rounded-full overflow-hidden bg-[#7a5cfa]">
              <img
                src="/assets/pikora-logo.png"
                alt="Pikora"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-[13px] font-medium text-[#1a1a1a] leading-[21px]">
              Pikora
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
