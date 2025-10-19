import React from 'react'
import Header from '../Header/Header'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'
import './Root.css'
import Sidebar from '../Sidebar/Sidebar'

const Root = () => {
  return (
    <div>
        <Header>
            <h1>Welcome to Our Store</h1>
        </Header>
        <div className='root-main'>
            <Sidebar></Sidebar>
            <Outlet></Outlet>
        </div>
        <Footer>

        </Footer>
    </div>
  )
}

export default Root

