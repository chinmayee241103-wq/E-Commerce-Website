import React from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {Package,LogOut,UserRound} from 'lucide-react';
import {useShop} from '../context/ShopContext';

export default function Account() {
    const {user,setUser} = useShop();
    const navigate=useNavigate();
    if(!user)
        return <div className="empty">
            <h2>Please sign in first.</h2>
            <Link to="/login">Sign in</Link></div>;
            
            function logout() {
                localStorage.removeItem('cartnest-token');
                localStorage.removeItem('cartnest-user');
                setUser(null);navigate('/')
            }
            
            return <section className="account-page">
                <div className="account-icon">
                    <UserRound size={30}/>
                    </div><span className="eyebrow">YOUR ACCOUNT</span>
                    <h1>Hello, {user.name}.</h1><p>{user.email}</p>
                    <div className="account-links">
                        <Link to="/orders"> <Package/> View your orders </Link>
                        <Link to="/products">Continue shopping</Link>
                    </div>
                    
                    <button className="outline-btn" onClick={logout}><LogOut size={17}/> Sign out</button>
                    </section>
                    
                }
