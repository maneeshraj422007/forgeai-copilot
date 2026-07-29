import { motion } from "framer-motion";
import {
  Mail,
  Building2,
  Briefcase,
  Edit3,
  Circle,
} from "lucide-react";

export default function ProfileCard({ profile }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl"
    >
      {/* Header */}
      <div className="flex flex-col items-center">

        <div className="relative">

          <img
            src={profile.avatar}
            alt={profile.name}
            className="h-28 w-28 rounded-full border-4 border-cyan-500 object-cover"
          />

          {/* Online Status */}
          <div className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-slate-900">
            <Circle
              size={14}
              fill="#22c55e"
              className="text-green-500"
            />
          </div>

        </div>

        <h2 className="mt-5 text-2xl font-bold text-white">
          {profile.name}
        </h2>

        <p className="mt-1 text-cyan-400">
          {profile.role}
        </p>

      </div>

      {/* Information */}
      <div className="mt-8 space-y-4">

        <InfoRow
          icon={Mail}
          label="Email"
          value={profile.email}
        />

        <InfoRow
          icon={Briefcase}
          label="Department"
          value={profile.department}
        />

        <InfoRow
          icon={Building2}
          label="Factory"
          value={profile.factory}
        />

      </div>

      {/* Button */}
      <button className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-600 px-4 py-3 font-medium text-white transition hover:bg-cyan-500">
        <Edit3 size={18} />
        Edit Profile
      </button>
    </motion.div>
  );
}

/* ----------------------------- */

function InfoRow({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-slate-950 p-4">
      <div className="rounded-xl bg-cyan-500/10 p-3">
        <Icon
          size={18}
          className="text-cyan-400"
        />
      </div>

      <div>
        <p className="text-xs uppercase tracking-wide text-slate-500">
          {label}
        </p>

        <p className="text-sm font-medium text-white">
          {value}
        </p>
      </div>
    </div>
  );
}