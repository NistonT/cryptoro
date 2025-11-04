import { navigation } from "@/shared/consts/navigation";
import { ButtonIcon } from "@/shared/ui/Button/ButtonIcon";
import { Logo } from "@/shared/ui/Logo/Logo";

export const Header = () => {
	return (
		<div className='flex justify-between relative w-full items-center py-5 px-5'>
			<Logo className='pt-4' />
			<div className='max-w-[772px] px-[18px] py-[15px] w-full flex mx-auto justify-between absolute left-1/2 transform -translate-x-1/2 bg-[#E9EDF3] rounded-full mt-5'>
				{navigation.map(item => (
					<button
						className={`font-normal not-italic text-lg tracking-[0] text-[#272B37] ${
							item.isActive &&
							"bg-[#17BE79] px-[23px] text-white py-[10px] rounded-full"
						}`}
						key={item.href}
					>
						{item.label}
					</button>
				))}
			</div>
			<div className='flex gap-2.5 mt-3.5'>
				<ButtonIcon src={"./search.svg"} alt={"search"} />
				<ButtonIcon src={"./heart.svg"} alt={"heart"} />
				<ButtonIcon src={"./cart.svg"} alt={"cart"} />
			</div>
		</div>
	);
};

// font-weight: 400;
// font-style: ☞;
// font-size: 18px;
// leading-trim: NONE;
// line-height: 100%;
// letter-spacing: 0%;
