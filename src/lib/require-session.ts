import { getRequestHeaders } from '@tanstack/react-start/server'

import { auth } from './auth'

// Sessão válida para usar a API: quem ainda precisa trocar a senha é barrado
export const requireSession = async () => {
	const session = await auth.api.getSession({ headers: getRequestHeaders() })

	return session?.user.mustChangePassword ? null : session
}
