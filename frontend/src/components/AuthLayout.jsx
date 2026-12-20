const AuthLayout = ({ children, title, onClose }) => (
  <div className="min-h-screen bg-midnight relative flex items-center justify-center px-4 py-10">
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute -top-20 left-10 w-72 h-72 bg-primary/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/15 blur-[200px]" />
    </div>
    <div className="relative bg-card-light/80 border border-white/10 backdrop-blur-xl text-white p-8 rounded-[32px] shadow-glow w-full max-w-lg">
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-6 text-white text-2xl hover:text-orange-400"
        >
          &times;
        </button>
      )}
      <h1 className="text-3xl font-display font-semibold text-center mb-6">{title}</h1>
      {children}
    </div>
  </div>
);

export default AuthLayout;
