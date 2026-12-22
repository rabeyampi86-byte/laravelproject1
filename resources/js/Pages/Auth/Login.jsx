import Checkbox from '@/Components/Checkbox';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function submit(event) {
        event.preventDefault();
        post(route('login'), { onFinish: () => reset('password') });
    }

    return (
        <GuestLayout>
            <Head title="Member Login" />

            <div className="text-center mb-4">
                <div className="subtitle id-color mb-2">Guest Access</div>
                <h1 className="fs-40 mb-2">Welcome Back</h1>
                <p className="text-muted mb-0">Sign in to continue your Rivora experience.</p>
            </div>

            {status && <div className="alert alert-success mb-4">{status}</div>}

            <form onSubmit={submit}>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-bold">Email address</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="form-control form-control-lg"
                        placeholder="you@example.com"
                        autoComplete="username"
                        autoFocus
                        onChange={(event) => setData('email', event.target.value)}
                        required
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label fw-bold">Password</label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="form-control form-control-lg mt-2"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        onChange={(event) => setData('password', event.target.value)}
                        required
                    />
                    {canResetPassword && (
                        <div className="mt-2 text-end">
                            <Link href={route('password.request')} className="text-decoration-underline fs-14">
                                Forgot password?
                            </Link>
                        </div>
                    )}
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <label className="d-flex align-items-center mb-4">
                    <Checkbox
                        name="remember"
                        checked={data.remember}
                        onChange={(event) => setData('remember', event.target.checked)}
                    />
                    <span className="ms-2 text-muted">Remember me</span>
                </label>

                <button type="submit" className="btn-main w-100" disabled={processing}>
                    <span>{processing ? 'Signing in...' : 'Sign In'}</span>
                </button>
            </form>

            <div className="text-center mt-4 pt-3 border-top">
                <span className="text-muted">New to Rivora?</span>{' '}
                <Link href={route('register')} className="fw-bold text-decoration-underline">
                    Create an account
                </Link>
            </div>

            <div className="text-center mt-3">
                <Link href="/reservation" className="text-muted fs-14 text-decoration-underline">
                    Continue booking without an account
                </Link>
            </div>
        </GuestLayout>
    );
}
