const menuItems = ['Dashboard', 'Students', 'Settings']

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Menu</h2>
      <nav aria-label="Dashboard menu">
        {menuItems.map((item) => (
          <div className="menu-item" key={item}>
            {item}
          </div>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
