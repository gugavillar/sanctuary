import { Link, useNavigate } from '@tanstack/react-router'
import { FileBox, MenuIcon, X } from 'lucide-react'
import { useState } from 'react'
import { twMerge } from 'tailwind-merge'

import { MENU_ITEMS } from '#/constants'
import { authClient } from '#/lib/auth-client'
import { useQueryClient } from '#/lib/query-client'

import { Button } from '../../forms'
import { useIsLargeScreen } from './useIsLargeScreen'

const SidebarItem = ({
	icon,
	label,
	to,
	onClick,
}: {
	icon: React.ReactNode
	label: string
	to: string
	onClick?: VoidFunction
}) => {
	return (
		<Link
			activeProps={{ className: 'font-semibold bg-gray-300' }}
			className="flex gap-2.5 rounded-lg border border-gray-400 p-2.5 shadow hover:bg-gray-300"
			onClick={onClick}
			to={to}
		>
			{icon}
			{label}
		</Link>
	)
}

export const Sidebar = ({ isAdmin }: { isAdmin: boolean }) => {
	const isLargeScreen = useIsLargeScreen()
	const [isOpen, setIsOpen] = useState(false)

	const navigate = useNavigate()
	const queryClient = useQueryClient()

	const handleLogout = async () => {
		await authClient.signOut()
		queryClient.clear()
		navigate({ to: '/' })
	}

	const handleOpen = () => setIsOpen((prev) => !prev)
	const handleClose = () => setIsOpen(false)

	const menuVisible = isLargeScreen || isOpen

	return (
		<div className="flex h-fit flex-col border-r border-r-gray-400 bg-gray-200 p-6 lg:h-auto">
			<div className={twMerge('flex items-center justify-between gap-2.5', menuVisible && 'pb-6')}>
				<div className="flex items-center">
					<FileBox size={32} />
					<h1 className="text-2xl font-semibold">Sanctuary</h1>
				</div>

				<button
					aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
					className="lg:hidden"
					onClick={handleOpen}
					type="button"
				>
					{isOpen ? <X size={24} /> : <MenuIcon size={24} />}
				</button>
			</div>

			<div
				className={twMerge(
					'overflow-hidden transition-all duration-300 ease-in-out',
					menuVisible ? 'max-h-250 opacity-100' : 'max-h-0 opacity-0',
					'lg:max-h-none lg:opacity-100'
				)}
			>
				<div className="mt-6 flex flex-col gap-2.5">
					{MENU_ITEMS.filter((item) => !item.adminOnly || isAdmin).map((item) => (
						<SidebarItem
							icon={item.icon}
							key={item.label}
							label={item.label}
							onClick={!isLargeScreen ? handleClose : undefined}
							to={item.to}
						/>
					))}
				</div>

				<div className="mt-auto pt-6">
					<Button className="w-full bg-emerald-600 p-2.5 text-white hover:bg-emerald-500" onClick={handleLogout}>
						Sair
					</Button>
				</div>
			</div>
		</div>
	)
}
