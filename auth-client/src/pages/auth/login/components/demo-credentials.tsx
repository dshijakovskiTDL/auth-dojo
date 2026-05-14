const DemoCredentials = () => {
  // TODO: Get demo credentials from API
  return (
    <div className="border-border-col bg-card shadow-card rounded-2xl border p-4 text-center">
      <p>
        Demo credentials:{' '}
        <span className="font-semibold select-all">demo@auth-dojo.dev</span> /{' '}
        <span className="font-semibold select-all">Dojo@2026!</span>
      </p>
    </div>
  );
};

export default DemoCredentials;
