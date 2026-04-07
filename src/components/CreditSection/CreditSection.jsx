import React from 'react';
import styles from './CreditSection.module.css';

const CreditSection = () => {
    return (
        <div className={styles.container}>
            <div className={styles.top}>
                <div className={styles.left}>
                    <span className={styles.checkIcon}>✔️</span>
                    <span className={styles.title}>내 신용 점수</span>
                </div>
                <span className={styles.arrow}>〉</span>
            </div>
            
            <div className={styles.bottom}>
                <div className={styles.menuItem}>계좌개설</div>
                <div className={styles.divider}></div>
                <div className={styles.menuItem}>카드발급</div>
                <div className={styles.divider}></div>
                <div className={styles.menuItem}>대출받기</div>
            </div>
        </div>
    );
};

export default CreditSection;