import { createFileRoute } from '@tanstack/react-router'

import { prisma } from '#/db'
import { requireSession } from '#/lib/require-session'

export const Route = createFileRoute('/api/documents/categories')({
	server: {
		handlers: {
			GET: async () => {
				if (!(await requireSession())) {
					return Response.json({ error: 'Unauthorized' }, { status: 401 })
				}

				try {
					const categories = await prisma.document_Categories.findMany({
						orderBy: {
							category: 'asc',
						},
					})
					return Response.json({ data: categories }, { status: 200 })
				} catch {
					return Response.json({ error: 'Internal Server Error' }, { status: 500 })
				}
			},
		},
	},
})
