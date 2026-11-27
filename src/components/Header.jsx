export default function Header({
  currentPage,
  onNavigate,
  cartCount,
  user,
  onLogout,
}) {
  return (
    <header className="header">
      <div className="logo" onClick={() => onNavigate("catalog")}>
        DummyShop
      </div>

      <nav className="nav">
        <button
          className={currentPage === "catalog" ? "nav-btn active" : "nav-btn"}
          onClick={() => onNavigate("catalog")}
        >
          Каталог
        </button>

        <button
          className={currentPage === "cart" ? "nav-btn active" : "nav-btn"}
          onClick={() => onNavigate("cart")}
        >
          Кошик ({cartCount})
        </button>

        {user ? (
          <div className="user-box">
            <span>{user.firstName}</span>
            <button className="nav-btn" onClick={onLogout}>
              Вийти
            </button>
          </div>
        ) : (
          <button
            className={currentPage === "login" ? "nav-btn active" : "nav-btn"}
            onClick={() => onNavigate("login")}
          >
            Увійти
          </button>
        )}
      </nav>
    </header>
  );
}
