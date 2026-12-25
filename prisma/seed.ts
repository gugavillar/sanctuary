import { prisma } from "#/db"
import { auth } from "#/lib/auth"
import { generateTemporaryPassword } from "#/lib/password"

const CATEGORIES = [
	'Secretaria',
	'Tesouraria',
]

const TYPES = [
	'Ata',
	'Contrato',
	'Estatuto',
	'Regimento',
	'Ofício',
	'Carta',
	'Relatório',
	'Nota fiscal',
	'Recibo',
	'Comprovante',
	'Certidão',
	'Declaração',
	'Outros',
]

async function main() {
  try {
    await prisma.document_Categories.createMany({
      data: CATEGORIES.map((name) => ({ category: name })),
      skipDuplicates: true,
    })
    await prisma.document_Types.createMany({
      data: TYPES.map((name) => ({ type: name })),
      skipDuplicates: true,
    })
    const existingAdmin = await prisma.user.findUnique({ where: { email: 'admin@admin.com.br' } })

    if (!existingAdmin) {
      const password = generateTemporaryPassword()
      const { user } = await auth.api.createUser({
        body: { email: 'admin@admin.com.br', name: 'Administrador', password },
      })

      console.log(`Senha temporária do admin: ${password}`)

      if (!user?.id) throw new Error('Sign up failed')

      await prisma.user.update({
        data: { mustChangePassword: true, role: 'ADMIN' },
        where: { id: user.id },
      })
    }
	} catch (error) {
		console.error('Erro no seed:', error)
		process.exit(1)
	} finally {
		await prisma.$disconnect()
	}
}

main()
