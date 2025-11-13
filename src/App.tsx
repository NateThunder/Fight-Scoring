import { useState } from 'react'
import Welcome from './Welcome'
import './App.css'

const menuItems = ['Home', 'Games', 'Training', 'Shop', 'Profile']

function App() {
  const [activePage, setActivePage] = useState('Home')

  const renderContent = () => {
    if (activePage === 'Home') {
      return <Welcome />
    }

    const sectionId = activePage.toLowerCase()

    return (
      <section
        id={sectionId}
        className="placeholder-section"
        aria-label={`${activePage} section coming soon`}
      />
    )
  }

  return (
    <>
      <header className="app-header">
        <nav className="nav-links">
          {menuItems.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              onClick={(event) => {
                event.preventDefault()
                setActivePage(label)
              }}
              aria-current={activePage === label ? 'page' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="login">Log in</div>
      </header>

      <main className="app-main">{renderContent()}</main>
    </>
  )
}

export default App
