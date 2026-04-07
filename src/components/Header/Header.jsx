import React from 'react';
import styles from './Header.module.css';

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.logoContainer}>
                <img src="/img/toss_logo.png" alt="Toss" className={styles.logo} />
            </div>
            <div className={styles.iconContainer}>
                {/* 나중에 종 모양 아이콘 같은 걸 넣을 자리예요 */}
                <span className={styles.alarmIcon}>🔔</span>
            </div>
        </header>
    );
};

export default Header;