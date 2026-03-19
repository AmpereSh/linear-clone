import { User } from "@/lib/types";

export const Avatar = ({ user, size = 24 }: { user?: User | null; size?: number }) => {
  if (!user) {
    return (
      <div 
        className="flex items-center justify-center rounded-full bg-[var(--bg-surface-2)] shrink-0 border border-dashed border-[var(--border-strong)]"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <div 
      className="flex items-center justify-center rounded-full text-white font-medium shrink-0"
      style={{ 
        width: size, 
        height: size, 
        background: user.avatarColor,
        fontSize: Math.max(10, size * 0.4)
      }}
      title={user.name}
    >
      {user.name.charAt(0).toUpperCase()}
    </div>
  );
};
