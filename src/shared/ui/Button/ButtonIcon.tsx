type Props = {
	src: string;
	alt: string;
	className?: string;
};

export const ButtonIcon = ({ src, alt, className }: Props) => {
	return (
		<button
			className={`bg-[#17BE79] w-[54px] h-[54px] flex rounded-full justify-center items-center ${className}`}
		>
			<img src={src} alt={alt} width={25} height={25} />
		</button>
	);
};
