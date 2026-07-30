import { useAuthStore } from '@/store/useAuthStore';

export function TopBar({ title, subtitle }) {
  const user = useAuthStore((s) => s.user);

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'CS';

  return (
    <header
      className="sticky top-0 z-30 px-8 py-4 flex items-center justify-between"
      style={{
        background: 'rgba(15,30,28,0.8)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(251,249,246,0.05)',
      }}
    >
      <div>
        {title && (
          <h1
            className="text-xl text-[#FBF9F6] leading-tight"
            style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
          >
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="text-xs text-[#8B8680] mt-0.5">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, #3E8E7E 0%, #2D6B5E 100%)',
            color: '#FBF9F6',
          }}
          aria-label={`${user?.name || 'User'}'s avatar`}
        >
          {initials}
        </div>
      </div>
    </header>
  );
}
