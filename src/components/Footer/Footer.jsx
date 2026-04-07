import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. useNavigate 불러오기
import styles from './Footer.module.css';

const Footer = () => {
    const navigate = useNavigate(); // 2. 이동을 도와줄 '함수' 생성

    const menuItems = [
        { id: 1, icon: '🏠', label: '홈', path: '/' },
        { id: 2, icon: '🎁', label: '혜택', path: '/benefit' },
        { id: 3, icon: '🔵', label: '토스페이', path: '/pay' },
        { id: 4, icon: '📈', label: '주식', path: '/stock' },
        { id: 5, icon: '🍔', label: '전체', path: '/all' },
    ];

    return (
        <footer className={styles.footer}>
            {menuItems.map((item) => (
                // 3. 클릭했을 때 navigate 함수 실행
                <div 
                    key={item.id} 
                    className={styles.menuItem}
                    onClick={() => navigate(item.path)} 
                >
                    <span className={styles.icon}>{item.icon}</span>
                    <span className={styles.label}>{item.label}</span>
                </div>
            ))}
        </footer>
    );
};

export default Footer;