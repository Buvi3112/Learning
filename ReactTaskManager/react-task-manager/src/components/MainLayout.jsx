import { Outlet } from 'react-router-dom';
import Header from './Header'
import Navbar from './Navbar';

export default function MainLayout(){
    return (
        <>
            <Header header="header"/>
            <Navbar/>
            <Outlet/>
        </>
    );
}