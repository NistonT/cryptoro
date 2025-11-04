type Props = {
	src: string;
	alt: string;
	text: string;
};

export const ButtonIconText = ({ src, alt, text }: Props) => {
	return (
		<button className='bg-[#17BE79] flex gap-2.5 p-3.5 rounded-4xl'>
			<img src={src} alt={alt} width={17} height={17} />
			<span className='text-white font-normal not-italic text-[21px] leading-[100%] tracking-[-2%] align-middle'>
				{text}
			</span>
		</button>
	);
};
