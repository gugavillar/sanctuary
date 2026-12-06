import { useNavigate, useRouter } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

import { Button, Input } from '#/components/forms'
import { authClient } from '#/lib/auth-client'

import { type LoginSchema, loginResolver } from './login.schema'

export const Login = () => {
	const navigate = useNavigate()
	const router = useRouter()
	const {
		register,
		handleSubmit,
		formState: { errors, isDirty, isSubmitting, isValid },
	} = useForm<LoginSchema>({
		defaultValues: {
			email: '',
			password: '',
		},
		mode: 'onChange',
		resolver: loginResolver,
	})

	const onSubmit = async (data: LoginSchema) => {
		const { error } = await authClient.signIn.email({
			email: data.email,
			password: data.password,
		})

		if (error) {
			toast.error('Email ou senha inválidos')
			return
		}

		await router.invalidate()
		navigate({ to: '/dashboard' })
	}

	return (
		<form
			className="mx-auto flex w-full max-w-120 flex-col items-center justify-center gap-6"
			name="login"
			onSubmit={handleSubmit(onSubmit)}
		>
			<h1 className="text-2xl font-bold lg:text-3xl">Acesse sua conta</h1>
			<Input
				label="Email"
				placeholder="email@example.com"
				type="email"
				{...register('email')}
				error={errors.email?.message}
			/>
			<Input
				label="Senha"
				placeholder="********"
				type="password"
				{...register('password')}
				error={errors.password?.message}
			/>
			<Button
				className="w-full bg-emerald-600 text-white hover:bg-emerald-500"
				disabled={!isDirty || !isValid}
				isLoading={isSubmitting}
				type="submit"
			>
				Entrar
			</Button>
		</form>
	)
}
