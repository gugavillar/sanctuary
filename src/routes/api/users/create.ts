import { createFileRoute } from '@tanstack/react-router'
import { getRequestHeaders } from '@tanstack/react-start/server'
import { APIError } from 'better-auth/api'

import { prisma } from '#/db'
import { auth } from '#/lib/auth'
import { generateTemporaryPassword } from '#/lib/password'
import { requireSession } from '#/lib/require-session'

export const Route = createFileRoute('/api/users/create')({
	server: {
		handlers: {
			POST: async ({ request }) => {
				const headers = getRequestHeaders()
				const session = await requireSession()

				if (session?.user?.role !== 'ADMIN') {
					return Response.json({ error: 'Forbidden' }, { status: 403 })
				}

				const body = await request.json()

				try {
					const password = generateTemporaryPassword()
					const created = await auth.api.createUser({
						body: { email: body.email, name: body.name, password },
						headers,
					})

					const permissions: Array<{ categoryId: string; level: 'VIEW' | 'VIEW_AND_ADD' }> = body.permissions ?? []

					await prisma.$transaction([
						prisma.user.update({
							data: { mustChangePassword: true, role: body.role },
							where: { id: created.user.id },
						}),
						...(permissions.length
							? [
									prisma.categoryPermission.createMany({
										data: permissions.map((permission) => ({
											categoryId: permission.categoryId,
											level: permission.level,
											userId: created.user.id,
										})),
									}),
								]
							: []),
					])

					return Response.json({ data: { id: created.user.id, password } }, { status: 201 })
				} catch (error) {
					if (error instanceof APIError && error.body?.code === 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL') {
						return Response.json({ error: 'EMAIL_ALREADY_EXISTS' }, { status: 409 })
					}
					return Response.json({ error: 'Internal Server Error' }, { status: 500 })
				}
			},
		},
	},
})
