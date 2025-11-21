import React from "react";

interface WatchlistButtonProps {
  isActive: boolean;
  onToggle?: () => void;
  small?: boolean;
}

export const WatchlistButton: React.FC<WatchlistButtonProps> = ({
  isActive,
  onToggle,
  small
}) => {
  const base =
    "flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold shadow-sm transition";
  const activeClasses =
    "border-yellow-400 bg-yellow-400/20 text-yellow-200 hover:bg-yellow-400/30";
  const inactiveClasses =
    "border-slate-500 bg-black/60 text-slate-200 hover:bg-slate-800";

  const sizeClasses = small ? "px-2 py-0.5 text-[10px]" : "";

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle?.();
      }}
      className={`${base} ${isActive ? activeClasses : inactiveClasses} ${sizeClasses}`}
    >
      <span>{isActive ? "★" : "☆"}</span>
      <span>{isActive ? "In Watchlist" : "Watchlist"}</span>
    </button>
  );
};
