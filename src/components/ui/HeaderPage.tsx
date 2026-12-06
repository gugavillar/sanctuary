import { ChevronLeft } from 'lucide-react'

import { Button } from '../forms'

export const HeaderPage = ({ handleBack, title }: { handleBack: VoidFunction; title: string }) => {
	return (
		<div className="flex items-center gap-3">
			<Button className="text-gray-500 shadow-none" onClick={handleBack}>
				<ChevronLeft />
				<span className="hidden md:inline-flex">Voltar</span>
			</Button>
			<h1 className="text-xl lg:text-3xl">{title}</h1>
		</div>
	)
}
