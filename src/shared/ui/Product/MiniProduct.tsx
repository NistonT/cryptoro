type Props = {
	src: string;
	title: string;
	price: string;
};

export const MiniProduct = ({ src, title, price }: Props) => {
	return (
		<div className='bg-white max-w-[413px] h-[107px] flex p-4 rounded-4xl relative'>
			<div className='max-w-[90px] w-full overflow-hidden'>
				<img src={src} alt={title} className='w-9/10 object-cover' />
			</div>
			<div className='flex flex-col gap-2'>
				<div className='font-normal not-italic text-[21px] leading-[100%] tracking-[-2%] align-middle'>
					{title}
				</div>
				<div className='font-bold not-italic text-[25px] leading-[100%] tracking-[-2%] align-middle'>
					{price}
				</div>
			</div>

			<div className='absolute bottom-5 right-5'>
				<img src='/Arrow2.svg' alt='arrow2' width={17} height={17} />
			</div>
		</div>
	);
};
