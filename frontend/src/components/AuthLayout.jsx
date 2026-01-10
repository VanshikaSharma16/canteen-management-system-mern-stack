const AuthLayout = ({ children, title }) => {
  return (
    <div className="min-h-screen bg-midnight relative flex items-center justify-center px-4">
      <div className="absolute inset-0">
        <div className="absolute -top-20 left-10 w-72 h-72 bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/15 blur-[200px]" />
      </div>
      <div className="relative bg-card-light/80 border border-white/10 backdrop-blur-xl text-white p-8 rounded-[32px] shadow-glow w-full max-w-lg">
        <h2 className="text-3xl font-display font-semibold text-center mb-6">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
