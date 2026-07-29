type CardProps = React.HTMLAttributes<HTMLDivElement>;

export const Card = ({ className = '', children, ...props }: CardProps) => {
  return (
    <div
      className={`rounded-lg border border-gray-200 bg-white p-6 shadow-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
