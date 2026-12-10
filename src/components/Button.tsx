interface ButtonProps {
  className?: string;
  type?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
  children: string;
}

const Button = (props: ButtonProps) => {
  const { className = '', type = 'button', children } = props;

  return (
    <button className={`${className} button`} type={type}>
      {children}
    </button>
  );
};

export default Button;
