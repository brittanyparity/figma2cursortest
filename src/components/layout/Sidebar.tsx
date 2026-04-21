import { NavLink } from "react-router-dom";
import {
  IconBriefcase,
  IconCard,
  IconDashboard,
  IconGear,
  IconUsers,
} from "@/components/icons";

const linkBase =
  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors";
const linkActive = "bg-[#EDE9FE] text-[#7C3AED]";
const linkInactive = "hover:bg-gray-100";

export function Sidebar() {
  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-gray-100 bg-[#F9FAFB] px-4 py-6">
      <div className="mb-8 flex items-center gap-3 px-1">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-sm font-bold text-white">
          CO
        </div>
        <span className="text-lg font-bold tracking-tight text-gray-900">
          CreatorOS
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkInactive}`
          }
        >
          {({ isActive }) => (
            <>
              <IconDashboard className={isActive ? "text-[#7C3AED]" : "text-gray-500"} />
              Dashboard
            </>
          )}
        </NavLink>
        <NavLink
          to="/deals"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkInactive}`
          }
        >
          {({ isActive }) => (
            <>
              <IconBriefcase className={isActive ? "text-[#7C3AED]" : "text-gray-500"} />
              Deals
            </>
          )}
        </NavLink>
        <NavLink
          to="/collaborators"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkInactive}`
          }
        >
          {({ isActive }) => (
            <>
              <IconUsers className={isActive ? "text-[#7C3AED]" : "text-gray-500"} />
              Collaborators
            </>
          )}
        </NavLink>
        <NavLink
          to="/payments"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkInactive}`
          }
        >
          {({ isActive }) => (
            <>
              <IconCard className={isActive ? "text-[#7C3AED]" : "text-gray-500"} />
              Payments
            </>
          )}
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkInactive}`
          }
        >
          {({ isActive }) => (
            <>
              <IconGear className={isActive ? "text-[#7C3AED]" : "text-gray-500"} />
              Settings
            </>
          )}
        </NavLink>
      </nav>

      <div className="mt-auto border-t border-gray-200 pt-4">
        <div className="flex items-center gap-3 rounded-xl px-1 py-2">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] text-xs font-semibold text-[#5B21B6]">
            JD
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-gray-900">John Doe</p>
            <p className="truncate text-xs text-gray-500">john@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
