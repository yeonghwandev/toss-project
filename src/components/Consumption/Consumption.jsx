import React from 'react';
import styles from './Consumption.module.css';

const Consumption = () => {
    return (
        <div className={styles.container}>
            <div className={styles.item}>
                <div className={styles.left}>
                    <span className={styles.icon}>💳</span>
                    <div className={styles.info}>
                        <p className={styles.title}>이번 달 소비</p>
                        <p className={styles.amount}>125,000원</p>
                    </div>
                </div>
                <button className={styles.badge}>새 내역 1건</button>
            </div>
            
            <div className={styles.item}>
                <div className={styles.left}>
                    <div className={styles.dDayBadge}>D-3</div>
                    <div className={styles.info}>
                        <p className={styles.title}>3월 25일 낼 카드값</p>
                        <p className={styles.amount}>921,000원</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Consumption;