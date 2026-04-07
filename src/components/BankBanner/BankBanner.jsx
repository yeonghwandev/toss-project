import React from 'react';
import styles from './BankBanner.module.css';

const BankBanner = () => {
    return (
        <div className={styles.container}>
            <span className={styles.title}>토스뱅크</span>
            <span className={styles.arrow}>〉</span>
        </div>
    );
};

export default BankBanner;