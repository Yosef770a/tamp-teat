function Card({ children, className = '' }) {
  return (
    <div className={`border border-white/20 rounded-lg p-4 mb-4 bg-white/5 text-left ${className}`.trim()}>
      {children}
    </div>
  );
}

export default Card;
