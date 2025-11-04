type Props = {
	className?: string;
};

export const Logo = ({ className }: Props) => {
	return (
		<div className={`flex gap-3 ${className}`}>
			<img src='./Logo.svg' alt='logo' />
			<img src='./Logo_text.svg' alt='logo_text' />
		</div>
	);
};
