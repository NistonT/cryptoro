import { PropsWithChildren } from "react";

export const Container = ({ children }: PropsWithChildren) => {
	return <div className='max-w-[1920px] w-full mx-auto'>{children}</div>;
};
