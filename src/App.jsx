import React from 'react'
import './App.css'
import Home from './pages/home/Home'
import Profile from './pages/Profile/Profile'
import Auth from './pages/Auth/Auth'
import './index.css'
import { MantineProvider } from '@mantine/core'

const App = () => {
  return (
    <MantineProvider theme={{}}>
      <div className="App">
        <div className="blur" style={{ top: '-18%', right: '0' }}></div>
        <div className="blur" style={{ top: '36%', left: '-8rem' }}></div>

         <Home />
        {/* <Profile/> */}
        {/* <Auth /> */}
      </div>
    </MantineProvider>
  )
}

export default App
