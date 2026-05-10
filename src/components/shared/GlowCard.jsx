export default function GlowCard({ as: Tag = "div", className = "", children, ...rest }) {
  return (
    <Tag
      className={`bg-surface border border-bordercol rounded-xl glow ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
