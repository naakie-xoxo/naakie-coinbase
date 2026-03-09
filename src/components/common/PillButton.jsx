import { Link } from 'react-router-dom';

const PillButton = ({ label, onClick, variant = 'black', to }) => {
  const base = "inline-flex items-center justify-center px-9 py-4 text-lg rounded-full font-semibold transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]";
  const styles = {
    black: 'bg-black text-white',
    blue:  'bg-[#0052FF] text-white',
    white: 'bg-white text-black',
  };
  if (to) {
    return (
      <Link to={to} className={`${base} ${styles[variant]}`}>
        {label}
      </Link>
    );
  }
  return (
    <button className={`${base} ${styles[variant]}`} onClick={onClick}>
      {label}
    </button>
  );
};
export default PillButton;