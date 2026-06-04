import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: '홈' },
  { to: '/restaurants', label: '음식점' },
  { to: '/write-review', label: '리뷰 작성' },
  { to: '/my-reviews', label: '내 리뷰' },
  { to: '/report', label: '구현 설명' }
];

export default function Header() {
  return (
    <header className="site-header">
      <NavLink to="/" className="brand">
        Delivery Review
      </NavLink>
      <nav className="nav-menu" aria-label="주요 메뉴">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
