import { createFileRoute } from '@tanstack/react-router'
import { getRequestHeaders } from '@tanstack/react-start/server'
import { APIError } from 'better-auth/api'

import { prisma } from '#/db'
import { auth } from '#/lib/auth'
import { generateTemporaryPassword } from '#/lib/password'
import { requireSession } from '#/lib/require-session'

export const Route = createFileRoute('/api/users/reset-password')({
	server: {
		handlers: {
			POST: async ({ request }) => {
				const headers = getRequestHeaders()
				const session = await requireSession()

				if (session?.user.role !== 'ADMIN') {
					return Response.json({ error: 'Forbidden' }, { status: 403 })
				}

				const body = await request.json()

				try {
					const password = generateTemporaryPassword()
					await auth.api.setUserPassword({
						body: {
							newPassword: password,
							userId: body.userId,
						},
						headers,
					})

					await prisma.user.update({
						data: {
							mustChangePassword: true,
						},
						where: {
							id: body.userId,
						},
					})

					await auth.api.revokeUserSessions({ body: { userId: body.userId }, headers })

					return Response.json({ data: { password } }, { status: 200 })
				} catch (error) {
					if (error instanceof APIError && error.body?.code === 'YOU_ARE_NOT_ALLOWED_TO_SET_USERS_PASSWORD') {
						return Response.json({ error: 'NOT_ALLOWED' }, { status: 403 })
					}
					return Response.json({ error: 'Internal Server Error' }, { status: 500 })
				}
			},
		},
	},
})
