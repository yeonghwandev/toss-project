import React from 'react';
import AccountItem from '../AccountItem'; // 기존 벽돌 부품
import styles from './AssetSection.module.css';

const AssetSection = () => {
    const accounts = [
        { id: 1, icon: '/img/toss_logo.png', title: '토스뱅크 통장', amount: '150,009원', buttonText: '송금' },
        { id: 2, icon: '/img/kb_logo.png', title: '달려라2030통장', amount: '73,820원', buttonText: '송금' },
        { id: 3, icon: '/img/stock_icon.png', title: '투자 모아보기 · 8개', amount: '90,000,000원', subAmount: '+12.5%' }
    ];

    return (
        <div className={styles.container}>
            

            {/* 여기서 반복문 돌리기! 메인은 이제 깔끔해집니다. */}
            {accounts.map((acc) => (
                <AccountItem key={acc.id} {...acc} />
            ))}

            <div className={styles.divider}></div>
            
            <div className={styles.footerLink}>
                내 계좌 · 대출 · 증권 · 포인트 보기 〉
            </div>
        </div>
    );
};

export default AssetSection;