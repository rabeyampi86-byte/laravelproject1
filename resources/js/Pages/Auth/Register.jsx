import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    function submit(event) {
        event.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    }

    return (
        <GuestLayout>
            <Head title="Create Account" />

            <div className="text-center mb-4">
                <div className="subtitle id-color mb-2">Join Rivora</div>
                <h1 className="fs-40 mb-2">Create Your Account</h1>
                <p className="text-muted mb-0">
                    Set up your guest profile for a smoother stay.
                </p>
            </div>

            <form onSubmit={submit}>
                <div className="mb-3">
                    <label
                        htmlFor="name"
                        className="form-label fw-bold"
                    >
                        Full name
                    </label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        value={data.name}
                        className="form-control form-control-lg"
                        placeholder="Your full name"
                        autoComplete="name"
                        autoFocus
                        onChange={(event) => setData('name', event.target.value)}
                        required
                    />
                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div className="mb-3">
                    <label
                        htmlFor="email"
                        className="form-label fw-bold"
                    >
                        Email address
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="form-control form-control-lg"
                        placeholder="you@example.com"
                        autoComplete="email"
                        onChange={(event) => setData('email', event.target.value)}
                        required
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div>
                    <div className="mb-3">
                        <label
                            htmlFor="password"
                            className="form-label fw-bold"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="form-control form-control-lg"
                            placeholder="Create password"
                            autoComplete="new-password"
                            onChange={(event) => setData('password', event.target.value)}
                            required
                        />
                        <InputError message={errors.password} className="mt-2" />
                    </div>
                    <div className="mb-3">
                        <label
                            htmlFor="password_confirmation"
                            className="form-label fw-bold"
                        >
                            Confirm password
                        </label>
                        <input
                            id="password_confirmation"
                            type="password"
                            name="password_confirmation"
                            value={data.password_confirmation}
                            className="form-control form-control-lg"
                            placeholder="Repeat password"
                            autoComplete="new-password"
                            onChange={(event) => setData('password_confirmation', event.target.value)}
                            required
                        />
                        <InputError message={errors.password_confirmation} className="mt-2" />
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn-main w-100 mt-4"
                    disabled={processing}
                >
                    <span>{processing ? 'Creating account...' : 'Create Account'}</span>
                </button>
            </form>

            <div className="text-center mt-4 pt-3 border-top">
                <span className="text-muted">Already have an account?</span>{' '}
                <Link
                    href={route('login')}
                    className="fw-bold text-decoration-underline"
                >
                    Sign in
                </Link>
            </div>
        </GuestLayout>
    );
}
