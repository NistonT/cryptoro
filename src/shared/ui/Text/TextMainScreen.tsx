type Props = {
	title: string;
	text: string;
};

export const TextMainScreen = ({ title, text }: Props) => {
	return (
		<div className='text-[#272B37] flex flex-col'>
			<span className='font-normal not-italic text-[51px] leading-[100%] tracking-normal'>
				{title}
			</span>
			<span className='font-normal not-italic text-[25px] leading-[100%] tracking-normal'>
				{text}
			</span>
		</div>
	);
};
