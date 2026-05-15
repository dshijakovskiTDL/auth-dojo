import { Link } from 'react-router';

const AuthDojoLogo = () => {
  return (
    <Link to="/" className="group flex items-center gap-2">
      <img
        src="/auth-dojo.webp"
        alt="Auth Dojo's logo - a ninja shield"
        className="size-10 object-contain"
      />
      <h1 className="text-foreground group-hover:text-primary text-xl font-extrabold tracking-tight">
        Auth Dojo
      </h1>
    </Link>
  );
};

export default AuthDojoLogo;
