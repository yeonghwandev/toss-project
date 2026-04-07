import React from 'react';
import styles from './AccountItem.module.css';

const AccountItem = ({ icon, title, amount, buttonText }) => {
    return (
        <div className={styles.itemContainer}>
            <div className={styles.leftSection}>
                {/* 1. 아이콘 이미지 */}
                <img src={icon} alt="아이콘" className={styles.icon} />
                
                {/* 2. 계좌 이름과 잔액 */}
                <div className={styles.textGroup}>
                    <p className={styles.title}>{title}</p>
                    <p className={styles.amount}>{amount}</p>
                </div>
            </div>
            
            {/* 3. 버튼 텍스트가 있을 때만 송금 버튼 렌더링 */}
            {buttonText && (
                <button className={styles.actionBtn}>{buttonText}</button>
            )}
        </div>
    );
};

export default AccountItem;