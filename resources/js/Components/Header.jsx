import Navigation from './Navigation';
import { Link, usePage, useForm } from '@inertiajs/react';

export default function Header() {
  const user = usePage().props.auth?.user;
  const { post, processing } = useForm({});

  function logout(event) {
    event.preventDefault();
    post('/logout');
  }

  return (
    <header className="header-light">
      <div className="container"><div className="row"><div className="col-md-12">
        <div className="de-flex">
          <div className="de-flex-col"><div id="logo">
            <a href="/"><img className="logo-main" src="/rivora/images/logo-black.webp" alt="Rivora" /><img className="logo-mobile" src="/rivora/images/logo-black.webp" alt="Rivora" /></a>
          </div></div>
          <div className="de-flex-col"><div className="de-flex-col header-col-mid"><div className="de-flex-col header-col-mid"><Navigation /></div></div></div>
          <div className="de-flex-col"><div className="menu_side_area">
            {user
              ? <button type="button" onClick={logout} disabled={processing} className="btn-main fx-slide hover-white"><span>{processing ? 'Logging out...' : 'Logout'}</span></button>
              : <Link href="/login" className="btn-main fx-slide hover-white"><span>Login</span></Link>
            }
            <span id="menu-btn"></span>
          </div></div>
        </div>
      </div></div></div>
    </header>
  );
}
