import { ButtonIcon } from "@/shared/ui/Button/ButtonIcon";
import { ButtonIconText } from "@/shared/ui/Button/ButtonTextIcon";
import { MiniProduct } from "@/shared/ui/Product/MiniProduct";
import { TextMainScreen } from "@/shared/ui/Text/TextMainScreen";

export const MainScreen = () => {
	return (
		<div className='bg-[#E9EDF3] p-10 rounded-4xl mt-2.5 mx-5'>
			<div className='flex gap-2.5 w-full h-[463px]'>
				<div className='bg-[#FFFFFF] p-[30px] w-1/2 rounded-4xl relative'>
					<h1 className='font-normal not-italic text-[51px] leading-[100%] tracking-normal text-[#272B37]'>
						Интернет-магазин оборудования для защиты криптоактивов
					</h1>
					<p className='font-normal not-italic text-[31px] leading-[100%] tracking-normal mt-4 flex flex-col text-[#272B37]'>
						<span>Сryptoro - официальный реселлер,</span>
						<span>самый большой выбор в России</span>
					</p>
					<div className='absolute right-[4%] top-[18%]'>
						<ButtonIconText
							src={"./Arrow.svg"}
							alt={"Arrow"}
							text={"В каталог"}
						/>
					</div>

					<div className='absolute right-[35px] bottom-[30px]'>
						<img src='./icons.svg' alt='icons' />
					</div>
					<div className='absolute bottom-[30px] flex gap-[60px]'>
						<TextMainScreen title={"10+"} text={"лет на рынке"} />
						<TextMainScreen title={"50+"} text={"брендов"} />
					</div>
				</div>
				<div className='w-1/2 overflow-hidden rounded-4xl relative'>
					<div className='absolute z-10 right-[30px] top-[30px]'>
						<img src='./LogoIcon.svg' alt='logoIcon' />
					</div>

					<div className='relative z-10 font-normal not-italic text-[21px] leading-[100%] tracking-[-2%] left-[30px] top-[30px]'>
						<span className='bg-white px-3.5 py-3 rounded-full'>
							Выгодные предложения
						</span>
					</div>

					<div className='absolute w-full bottom-[30px] z-10 flex flex-col items-center'>
						<div className='flex items-center gap-2.5'>
							<MiniProduct
								src={"/secux.png"}
								title={"Аппаратный кошелёк SecuX Nifty NFT"}
								price={"24 490 ₽"}
							/>
							<MiniProduct
								src={"/seed.png"}
								title={"Устройство для записи seed фразы Cryptotag Thor"}
								price={"14 490 ₽"}
							/>
						</div>
						<div className='flex items-center gap-2.5 mt-2.5'>
							<MiniProduct
								src={"/key.png"}
								title={"Аппаратный ключ Yubikey 5C Nano"}
								price={"2 490 ₽"}
							/>
							<MiniProduct
								src={"/trezor.png"}
								title={"Аппаратный кошелёк Trezor T Black"}
								price={"8 490 ₽"}
							/>
						</div>
					</div>

					<img
						src='./rodion.jpg'
						alt='rodion'
						className='w-full h-auto block absolute top-0 left-0 z-0'
					/>
				</div>
			</div>
			<div className='flex'>
				<div className='relative max-w-[443px] w-full bg-white'>
					<div className='h-[463px] overflow-hidden'>
						<h2 className='relative z-10 font-normal not-italic text-[31px] leading-[100%] tracking-normal text-white p-[30px]'>
							Защита учётных <br /> записей
						</h2>
						<img
							src='./image1.png'
							alt='image1'
							className='max-w-[375px] h-[406.06966615501636px] relative z-10 transform rotate-[-15deg]'
						/>
						<img
							src='./bg.jpg'
							alt='bg'
							className='w-full h-full block absolute top-0 left-0 z-0 transform rotate-180'
						/>
					</div>

					<div className='absolute bottom-0 right-0 z-10 bg-white pt-2.5 pl-2.5 rounded-t-4xl rounded-l-4xl'>
						<ButtonIcon src={"/Arrow.svg"} alt={"arrow"} />
					</div>
				</div>
				<div className='relative'>
					<h2>Защита учётных записей</h2>
					<img src='./image1.png' alt='image1' className='max-w-[375px]' />

					<img
						src='./bg.jpg'
						alt='bg'
						className='w-full h-auto block absolute top-0 left-0 z-0'
					/>
				</div>
				<div className='relative'>
					<h2>Защита учётных записей</h2>
					<img
						src='./image1.png'
						alt='image1'
						className='max-w-[375px] relative'
					/>

					<img
						src='./bg.jpg'
						alt='bg'
						className='w-full h-auto block absolute top-0 left-0 z-0'
					/>
				</div>
				<div className='relative'>
					<h2>Защита учётных записей</h2>
					<img src='./image1.png' alt='image1' className='max-w-[375px]' />

					<img
						src='./bg.jpg'
						alt='bg'
						className='w-full h-auto block absolute top-0 left-0 z-0'
					/>
				</div>
			</div>
		</div>
	);
};
