import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import Header from '@/Components/Header';
import Footer from '@/Components/Footer';

export default function GuestLayout({ children }) {
    return (
        <>
            <Header />
            <main className="pt-100 pb-5 bg-light">
                <section className="container py-5">
                    <div className="row justify-content-center">
                        <div className="col-md-6 col-lg-5">
                            <div className="rounded-1 bg-white p-4 p-md-5 shadow-sm">
                                {children}
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
